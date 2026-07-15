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

  const filtered = nodes.filter((n) => {
    const nodeName = n.name || "";
    const nodeIp = n.ip || "";
    const q = search.toLowerCase();
    return (
      nodeName.toLowerCase().includes(q) || nodeIp.toLowerCase().includes(q)
    );
  });

  // ✅ MULTI SELECT
  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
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

  // ✅ DELETE SINGLE with confirmation
  const deleteNode = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this node?",
    );
    if (!confirmDelete) return;
    await fetch(`${API}/api/nodes/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchNodes();
  };

  // 🔥 MULTI DELETE (BACK) with confirmation
  const deleteSelected = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete all selected nodes?",
    );
    if (!confirmDelete) return;
    await Promise.all(
      selected.map((id) =>
        fetch(`${API}/api/nodes/${id}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }),
      ),
    );
    setSelected([]);
    fetchNodes();
  };

  // ADD NODE
  const addNode = async (nodePayload) => {
    try {
      const res = await fetch(`${API}/api/nodes/add-node`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(nodePayload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert(err.error || "Failed to add node");
        return;
      }

      setShowAdd(false);
      fetchNodes();
    } catch (error) {
      console.error("Add node failed:", error);
      alert("Failed to add node");
    }
  };

  return (
    <div className={styles.container}>
      {/* 🔥 FIXED TOP BAR */}
      <div className={styles.topBar}>
        <div className={styles.title}>Node Manager</div>
        <div className={styles.controls}>
          <button
            onClick={deleteSelected}
            disabled={selected.length === 0}
            className={styles.deleteBtn}
          >
            🗑 Delete Selected ({selected.length})
          </button>
          <button
            onClick={() => setShowGroupModal(true)}
            className={styles.groupBtn}
          >
            ⚡ Run Group
          </button>
          <button onClick={() => setShowAdd(true)}>+ Add Node</button>
          <input
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
          />
        </div>
      </div>

      {/* 🔥 SCROLL AREA */}
      <div className={styles.gridWrapper}>
        <div className={styles.grid}>
          {filtered.map((node) => (
            <div key={node._id} className={styles.wrapper}>
              <AdminNodeCard
                node={node}
                onRun={(n) => {
                  setActiveNode(n);
                  setShowModal(true);
                }}
                onDelete={deleteNode}
                checkbox={
                  <input
                    type="checkbox"
                    checked={selected.includes(node._id)}
                    onChange={() => toggleSelect(node._id)}
                    className={styles.nodeCheckbox}
                  />
                }
              />
            </div>
          ))}
        </div>
      </div>

      {/* MODALS */}
      {showModal && (
        <CommandModal onClose={() => setShowModal(false)} onRun={runCommand} />
      )}

      {showAdd && (
        <AddNodeModal onClose={() => setShowAdd(false)} onAdd={addNode} />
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
