import { useEffect, useState } from "react";
import styles from "./Dashboard.module.css";

import NodeCard from "../../components/Dashboard/NodeCard";

import { PiNetworkBold } from "react-icons/pi";

function Nodes() {
  const [nodes, setNodes] = useState([]);
  const [search, setSearch] = useState("");

  const API = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  const fetchNodes = async () => {
    try {
      const res = await fetch(`${API}/api/nodes/metrics`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        console.error("Failed to load nodes:", await res.text());
        return;
      }

      const data = await res.json();

      setNodes(data);
    } catch (error) {
      console.error("Failed to fetch nodes:", error);
    }
  };

  useEffect(() => {
    fetchNodes();

    const interval = setInterval(fetchNodes, 5000);

    return () => clearInterval(interval);
  }, []);

  const filteredNodes = nodes.filter((node) => {
    const q = search.toLowerCase();

    return (
      node.name?.toLowerCase().includes(q) || node.ip?.toLowerCase().includes(q)
    );
  });

  return (
    <div className={styles.container}>
      {/* 🔥 TOP */}
      <div className={styles.topBar}>
        <div>
          <div className={styles.pageTitleWrap}>
            <PiNetworkBold className={styles.pageIcon} />

            <h1 className={styles.title}>Nodes</h1>
          </div>

          <p className={styles.subtitle}>All nodes and their current status.</p>
        </div>

        {/* 🔥 SEARCH */}
        <div className={styles.searchBox}>
          <input
            type="text"
            placeholder="Search nodes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
          />
        </div>
      </div>

      {/* 🔥 GRID */}
      <div className={styles.nodeGridFull}>
        {filteredNodes.length === 0 ? (
          <p className={styles.empty}>No nodes configured yet.</p>
        ) : (
          filteredNodes.map((node) => (
            <NodeCard key={node._id || node.ip} node={node} />
          ))
        )}
      </div>
    </div>
  );
}

export default Nodes;
