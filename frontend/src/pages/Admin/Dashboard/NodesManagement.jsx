import { useEffect, useState } from "react";
import styles from "./NodesManagement.module.css";

import AdminNodeCard from "./AdminNodeCard";
import AddNodeModal from "./AddNodeModal";
import CommandModal from "./CommandModal";
import GroupCommandModal from "./GroupCommandModal";

function NodesManagement() {
  const [nodes, setNodes] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]); // ✅ MULTI SELECT BACK

  const [showModal, setShowModal] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [showGroupModal, setShowGroupModal] = useState(false);

  const [activeNode, setActiveNode] = useState(null);

  const API = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  // FETCH
  const fetchNodes = async () => {
    const res = await fetch(`${API}/api/nodes/metrics`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    setNodes(data);
  };

  useEffect(() => {
    fetchNodes();
    const interval = setInterval(fetchNodes, 5000);
    return () => clearInterval(interval);
  }, []);

  const filtered = nodes.filter(n =>
    n.ip.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ MULTI SELECT
  const toggleSelect = (id) => {
    setSelected(prev =>
      prev.includes(id)
        ? prev.filter(x => x !== id)
        : [...prev, id]
    );
  };

  // SINGLE COMMAND
  const runCommand = async (command) => {
    await fetch(`${API}/api/nodes/run-command`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        nodeId: activeNode._id,
        command,
      }),
    });

    setShowModal(false);
  };

  // 🔥 GROUP COMMAND
  const runGroupCommand = async (group, commandList) => {
    try {
      const combinedCommand = commandList.join(" && ");

      await fetch(`${API}/api/nodes/run-group`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          group,
          command: combinedCommand,
        }),
      });

      alert("Group command executed 🚀");

    } catch (err) {
      console.log(err);
    }
  };

  // ✅ DELETE SINGLE
  const deleteNode = async (id) => {
    await fetch(`${API}/api/nodes/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchNodes();
  };

  // 🔥 MULTI DELETE (BACK)
  const deleteSelected = async () => {
    await Promise.all(
      selected.map(id =>
        fetch(`${API}/api/nodes/${id}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        })
      )
    );

    setSelected([]);
    fetchNodes();
  };

  return (
    <div className={styles.container}>

      {/* TOP BAR */}
      <div className={styles.topBar}>
        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className={styles.actions}>

          {/* 🔥 MULTI DELETE BUTTON */}
          <button
            onClick={deleteSelected}
            disabled={selected.length === 0}
            className={styles.deleteBtn}
          >
            🗑 Delete Selected ({selected.length})
          </button>

          {/* GROUP COMMAND */}
          <button
            onClick={() => setShowGroupModal(true)}
            className={styles.groupBtn}
          >
            ⚡ Run Group
          </button>

          <button onClick={() => setShowAdd(true)}>
            + Add Node
          </button>
        </div>
      </div>

      {/* GRID */}
      <div className={styles.grid}>
        {filtered.map((node) => (
          <div key={node._id} className={styles.wrapper}>

            {/* 🔥 CHECKBOX BACK */}
            <input
              type="checkbox"
              checked={selected.includes(node._id)}
              onChange={() => toggleSelect(node._id)}
            />

            <AdminNodeCard
              node={node}
              onRun={(n) => {
                setActiveNode(n);
                setShowModal(true);
              }}
              onDelete={deleteNode}
            />

          </div>
        ))}
      </div>

      {/* MODALS */}
      {showModal && (
        <CommandModal
          onClose={() => setShowModal(false)}
          onRun={runCommand}
        />
      )}

      {showAdd && (
        <AddNodeModal
          onClose={() => setShowAdd(false)}
        />
      )}

      {showGroupModal && (
        <GroupCommandModal
          onClose={() => setShowGroupModal(false)}
          onRun={runGroupCommand}
        />
      )}

    </div>
  );
}

export default NodesManagement;