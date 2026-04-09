import { useEffect, useState } from "react";
import styles from "./Dashboard.module.css";

import NodeCard from "../../components/Dashboard/NodeCard";

function Nodes() {
  const [nodes, setNodes] = useState([]);
  const API = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  const fetchNodes = async () => {
    try {
      const res = await fetch(`${API}/api/nodes/metrics`, {
        headers: { Authorization: `Bearer ${token}` },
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

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Nodes</h1>
      <p className={styles.subtitle}>All nodes and their current status.</p>

      <div className={styles.nodeGrid}>
        {nodes.length === 0 ? (
          <p>No nodes configured yet.</p>
        ) : (
          nodes.map((node) => <NodeCard key={node._id || node.ip} node={node} />)
        )}
      </div>
    </div>
  );
}

export default Nodes;
