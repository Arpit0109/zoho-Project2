// models/nodeModel.js

const mongoose = require("mongoose");

const nodeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    ip: {
      type: String,
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    group: {
      type: String,
      default: "default",
    },

    status: {
      type: String,
      default: "unknown",
    },
  },
  {
    timestamps: true,
  },
);

const Node = mongoose.model("Node", nodeSchema);

module.exports = Node;
