const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: "Job" },
  resume: String,
  status: {
    type: String,
    default: "applied"
  }
});

module.exports = mongoose.model("Application", applicationSchema);