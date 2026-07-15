// app.js

const express = require("express");
const cors = require("cors");
require("dotenv").config();

// import routes
const nodeRoutes = require("./routes/nodeRoutes");
const authRoutes = require("./routes/authRoutes");
const scheduleRoutes = require("./routes/scheduleRoutes");
const userRoutes = require("./routes/userRoutes");

const grafanaRoutes = require("./routes/grafanaRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Basic route (test)
app.get("/", (req, res) => {
  res.send("Fleet Manager API Running 🚀");
});

// Route linking
app.use("/api/nodes", nodeRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/schedule", scheduleRoutes);
app.use("/api/users", userRoutes);

// app.use("/api", require("./routes/nodeRoutes"));

app.use("/api/grafana", grafanaRoutes);

module.exports = app;
