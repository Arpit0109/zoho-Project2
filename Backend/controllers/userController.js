const User = require("../models/userModel");

// 🔥 GET ALL USERS (ADMIN)
const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.json(users);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getUsers };