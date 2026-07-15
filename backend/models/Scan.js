const mongoose = require("mongoose");

const ScanSchema = new mongoose.Schema(
  {
    fileName: { type: String, required: true },
    jobTitle: { type: String, default: "" },
    overallScore: { type: Number, required: true },
    matchedKeywords: { type: [String], default: [] },
    missingKeywords: { type: [String], default: [] },
    sectionScores: {
      skills: Number,
      experience: Number,
      education: Number,
      formatting: Number,
    },
    atsWarnings: { type: [String], default: [] },
    resumeTextPreview: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Scan", ScanSchema);
