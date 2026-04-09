const express = require("express");
const router = express.Router();

const {
  addNode,
  getMetrics,
  runCommand,
  runCommandByGroup,
  getNodesByGroup,
  getCommandHistory,
  getAlerts,
  deleteNode,
  restartNode,
  clearHistory

} = require("../controllers/nodeController");

const { protect } = require("../middleware/authMiddleware");

// 🔥 ONLY METRICS (NO /nodes old API)

router.get("/history", protect, getCommandHistory);
router.delete("/history", protect, clearHistory);

router.get("/metrics", protect, getMetrics);

router.post("/add-node", protect, addNode);
router.post("/run-command", protect, runCommand);
router.post("/run-group", protect, runCommandByGroup);

router.get("/history", protect, getCommandHistory);
router.get("/alerts", protect, getAlerts);

router.delete("/:id", protect, deleteNode);
router.post("/:id/restart", protect, restartNode);

router.get("/group/:group", protect, getNodesByGroup);
router.post("/run-group", protect, runCommandByGroup);

const { getProcessData } = require("../controllers/cController");

router.get("/c-process", getProcessData)


module.exports = router;