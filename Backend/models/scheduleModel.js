const mongoose = require("mongoose");

const scheduleSchema = new mongoose.Schema({
  nodeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Node",
    required: true,
  },
  command: {
    type: String,
    required: true,
  },
  cronTime: {
    type: String,
    required: true,
  },
  status: {
  type: String,
  enum: ["running", "stopped"],
  default: "running",
}
});

module.exports = mongoose.model("Schedule", scheduleSchema);