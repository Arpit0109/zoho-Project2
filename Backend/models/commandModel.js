// models/commandModel.js

const mongoose = require("mongoose");

const commandSchema = new mongoose.Schema(
  {
    nodeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Node",
    },
    ip: String,
    command: String,
    output: String,
    status: String,
   
  }, 
 
  
  { timestamps: true },
  
);

module.exports = mongoose.model("Command", commandSchema);