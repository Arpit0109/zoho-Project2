const express = require("express");
const router = express.Router();

// 🔥 import middleware
const { protect, adminOnly } = require("../middleware/authMiddleware");

const {
  createSchedule,
  getSchedules,
  deleteSchedule,
  stopSchedule,
  updateSchedule,
  startSchedule,
} = require("../controllers/scheduleController");

// ================= ADMIN ROUTES =================

// 🔥 admin only
router.post("/create", protect, adminOnly, createSchedule);
router.delete("/:id", protect, adminOnly, deleteSchedule);
router.post("/stop/:id", protect, adminOnly, stopSchedule);
router.put("/:id", protect, adminOnly, updateSchedule);
router.post("/start/:id", protect, adminOnly, startSchedule);


// ================= USER ROUTES =================

// 👤 all logged-in users
router.get("/", protect, getSchedules);

module.exports = router;