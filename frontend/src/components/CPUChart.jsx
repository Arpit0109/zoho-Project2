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

import styles from "./CPUChart.module.css";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip,
  Filler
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
        borderColor: "#22c55e",
        backgroundColor: "rgba(34,197,94,0.15)",
        fill: true,
        tension: 0.4,
      });

      datasets.push({
        label: `${ip} RAM`,
        data: n.ram,
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59,130,246,0.15)",
        fill: true,
        tension: 0.4,
      });

      datasets.push({
        label: `${ip} DISK`,
        data: n.disk,
        borderColor: "#f59e0b",
        backgroundColor: "rgba(245,158,11,0.15)",
        fill: true,
        tension: 0.4,
      });
    });

    setData({ labels: timestamps, datasets, nodes });
  };

  useEffect(() => {
    fetchData();
    const i = setInterval(fetchData, 5000);
    return () => clearInterval(i);
  }, [selectedNodes]);

  if (!data) return <div className={styles.loading}>Loading...</div>;

  const { nodes } = data;

  let alerts = 0;
  Object.values(nodes).forEach((n) => {
    if (n.cpu.at(-1) > 80) alerts++;
    if (n.ram.at(-1) > 80) alerts++;
    if (n.status !== "online") alerts++;
  });

  const toggleNode = (ip) => {
    setSelectedNodes((prev) =>
      prev.includes(ip)
        ? prev.filter((n) => n !== ip)
        : [...prev, ip]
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
    plugins: {
      legend: {
        labels: {
          color: "#0f172a",
        },
      },
      tooltip: {
        backgroundColor: "#ffffff",
        titleColor: "#0f172a",
        bodyColor: "#0f172a",
        borderColor: "#cbd5e1",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        ticks: {
          color: "#475569",
        },
        grid: {
          color: "rgba(148,163,184,0.2)",
        },
      },
      y: {
        ticks: {
          color: "#475569",
        },
        grid: {
          color: "rgba(148,163,184,0.2)",
        },
      },
    },
  };

  return (
    <div className={styles.dashboard}>
      <h2 className={styles.title}>Dashboard</h2>

      <div className={styles.grid}>

        {/* CHART */}
        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h3>Composite Resource Usage</h3>

            {/* FILTER BUTTON */}
            <button
              className={styles.filterBtn}
              onClick={() => setShowFilter(!showFilter)}
            >
              Filter nodes...
            </button>

            {/* DROPDOWN */}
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

        {/* ALERT */}
        <div className={styles.alertCard}>
          <h4>Alert Tally</h4>
          <div className={styles.gauge}>
            <CircularProgressbar value={alerts} maxValue={10} text={`${alerts}`} />
          </div>
        </div>

        {/* HEATMAP */}
        <div className={styles.heatmap}>
          <h4>Top Talkers</h4>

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
                        style={{ background: getColor(v) }}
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
          <h4>Data Tables</h4>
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