import { useEffect, useState } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";

import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip,
  Filler,
} from "chart.js";

import { CircularProgressbar } from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";

import {
  LuCpu,
  LuTriangleAlert,
  LuTable,
  LuActivity,
  LuFilter,
} from "react-icons/lu";

import styles from "./CPUChart.module.css";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip,
  Filler,
);

function CPUChart() {
  const [data, setData] = useState(null);

  const [selectedNodes, setSelectedNodes] = useState([]);

  const [showFilter, setShowFilter] = useState(false);

  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/api/grafana/metrics");

    const { timestamps, nodes } = res.data;

    const nodeKeys = Object.keys(nodes);

    if (selectedNodes.length === 0) {
      setSelectedNodes(nodeKeys);
    }

    let datasets = [];

    nodeKeys.forEach((ip) => {
      if (!selectedNodes.includes(ip)) return;

      const n = nodes[ip];

      datasets.push({
        label: `${ip} CPU`,
        data: n.cpu,
        borderColor: "#2563eb",
        backgroundColor: "rgba(37,99,235,0.12)",
        fill: true,
        tension: 0.4,
      });

      datasets.push({
        label: `${ip} RAM`,
        data: n.ram,
        borderColor: "#22c55e",
        backgroundColor: "rgba(34,197,94,0.12)",
        fill: true,
        tension: 0.4,
      });
    });

    setData({
      labels: timestamps,
      datasets,
      nodes,
    });
  };

  useEffect(() => {
    fetchData();

    const i = setInterval(fetchData, 5000);

    return () => clearInterval(i);
  }, [selectedNodes]);

  if (!data) return <div className={styles.loading}>Loading analytics...</div>;

  const { nodes } = data;

  let alerts = 0;

  Object.values(nodes).forEach((n) => {
    if (n.cpu.at(-1) > 80) alerts++;
    if (n.ram.at(-1) > 80) alerts++;
    if (n.status !== "online") alerts++;
  });

  const toggleNode = (ip) => {
    setSelectedNodes((prev) =>
      prev.includes(ip) ? prev.filter((n) => n !== ip) : [...prev, ip],
    );
  };

  const getColor = (v) => {
    if (v < 5) return "#0f172a";
    if (v < 15) return "#22c55e";
    if (v < 40) return "#3b82f6";
    if (v < 70) return "#f59e0b";
    return "#ef4444";
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        labels: {
          color: "#334155",
          font: {
            size: 12,
            weight: 600,
          },
        },
      },

      tooltip: {
        backgroundColor: "#ffffff",
        titleColor: "#0f172a",
        bodyColor: "#0f172a",
        borderColor: "#e2e8f0",
        borderWidth: 1,
      },
    },

    scales: {
      x: {
        ticks: {
          color: "#64748b",
        },

        grid: {
          color: "rgba(148,163,184,0.15)",
        },
      },

      y: {
        ticks: {
          color: "#64748b",
        },

        grid: {
          color: "rgba(148,163,184,0.15)",
        },
      },
    },
  };

  return (
    <div className={styles.dashboard}>
      <h2 className={styles.title}>CPU Analytics</h2>

      <div className={styles.grid}>
        {/* CHART */}
        <div className={styles.chartCard}>
          <div className={styles.cardHeader}>
            <div className={styles.headerLeft}>
              <div className={styles.iconBlue}>
                <LuActivity />
              </div>

              <div>
                <h3>Composite Resource Usage</h3>
                <p>Live infrastructure monitoring</p>
              </div>
            </div>

            <button
              className={styles.filterBtn}
              onClick={() => setShowFilter(!showFilter)}
            >
              <LuFilter />
              Filter Nodes
            </button>

            {showFilter && (
              <div className={styles.dropdown}>
                {Object.keys(nodes).map((ip) => (
                  <label key={ip} className={styles.dropdownItem}>
                    <input
                      type="checkbox"
                      checked={selectedNodes.includes(ip)}
                      onChange={() => toggleNode(ip)}
                    />

                    {ip}
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className={styles.chartWrapper}>
            <Line data={data} options={chartOptions} />
          </div>
        </div>

        {/* ALERT CARD */}
        <div className={styles.alertCard}>
          <div className={styles.alertTop}>
            <div className={styles.iconOrange}>
              <LuTriangleAlert />
            </div>

            <div>
              <h3>Alert Tally</h3>
              <p>Infrastructure health issues</p>
            </div>
          </div>

          <div className={styles.gauge}>
            <CircularProgressbar
              value={alerts}
              maxValue={10}
              text={`${alerts}`}
            />
          </div>
        </div>

        {/* HEATMAP */}
        <div className={styles.heatmap}>
          <div className={styles.cardHeader}>
            <div className={styles.headerLeft}>
              <div className={styles.iconPurple}>
                <LuCpu />
              </div>

              <div>
                <h3>Top Talkers</h3>
                <p>Real-time node load activity</p>
              </div>
            </div>
          </div>

          <div className={styles.heatWrapper}>
            {Object.keys(nodes).map((ip) => {
              const n = nodes[ip];

              return (
                <div key={ip} className={styles.heatRow}>
                  <span className={styles.ipLabel}>{ip}</span>

                  <div className={styles.heatGrid}>
                    {n.cpu.map((v, i) => (
                      <div
                        key={i}
                        className={styles.cell}
                        style={{
                          background: getColor(v),
                        }}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* TABLE */}
        <div className={styles.tableCard}>
          <div className={styles.cardHeader}>
            <div className={styles.headerLeft}>
              <div className={styles.iconGreen}>
                <LuTable />
              </div>

              <div>
                <h3>Resource Table</h3>
                <p>Latest infrastructure metrics</p>
              </div>
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th>Node</th>
                <th>CPU</th>
                <th>RAM</th>
                <th>Disk</th>
              </tr>
            </thead>

            <tbody>
              {Object.keys(nodes).map((ip) => {
                const n = nodes[ip];

                return (
                  <tr key={ip}>
                    <td>{ip}</td>
                    <td>{n.cpu.at(-1)}%</td>
                    <td>{n.ram.at(-1)}%</td>
                    <td>{n.disk.at(-1)}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default CPUChart;
