const express = require("express");
const router = express.Router();

const { getUsers } = require("../controllers/userController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// 🔥 only admin can see users
router.get("/", protect, adminOnly, getUsers);

module.exports = router;