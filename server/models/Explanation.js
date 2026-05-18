const mongoose = require("mongoose");

// Schema for saving explanation history (optional feature)
const explanationSchema = new mongoose.Schema(
  {
    language: { type: String, required: true },
    code: { type: String, required: true },
    explanation: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Explanation", explanationSchema);
