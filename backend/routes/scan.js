const express = require("express");
const fs = require("fs");
const upload = require("../middleware/upload");
const extractText = require("../utils/textExtractor");
const { analyzeResume } = require("../utils/scorer");
const Scan = require("../models/Scan");

const router = express.Router();

// POST /api/scan  (multipart/form-data: resume=<file>, jobDescription=<text>, jobTitle=<text>)
router.post("/scan", upload.single("resume"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "Please attach a resume file (PDF, DOCX, or TXT)." });
  }

  try {
    const resumeText = await extractText(req.file.path);

    if (!resumeText || resumeText.trim().length < 30) {
      return res.status(422).json({
        error: "Couldn't read readable text from this file. If it's a scanned image, try a text-based PDF or DOCX instead.",
      });
    }

    const { jobDescription = "", jobTitle = "" } = req.body;
    const analysis = analyzeResume(resumeText, jobDescription);

    let saved = null;
    try {
      saved = await Scan.create({
        fileName: req.file.originalname,
        jobTitle,
        overallScore: analysis.overallScore,
        matchedKeywords: analysis.matchedKeywords,
        missingKeywords: analysis.missingKeywords,
        sectionScores: analysis.sectionScores,
        atsWarnings: analysis.atsWarnings,
        resumeTextPreview: resumeText.slice(0, 500),
      });
    } catch (dbErr) {
      console.warn("[scan] could not save to MongoDB:", dbErr.message);
    }

    res.json({
      id: saved ? saved._id : null,
      fileName: req.file.originalname,
      jobTitle,
      ...analysis,
    });
  } catch (err) {
    console.error("[scan] error:", err);
    res.status(500).json({ error: "Something went wrong while analyzing the resume." });
  } finally {
    // clean up the uploaded file from disk after reading it
    fs.unlink(req.file.path, () => {});
  }
});

// GET /api/history — most recent scans
router.get("/history", async (req, res) => {
  try {
    const scans = await Scan.find().sort({ createdAt: -1 }).limit(20);
    res.json(scans);
  } catch (err) {
    res.status(200).json([]); // DB may be unavailable; degrade gracefully
  }
});

module.exports = router;
