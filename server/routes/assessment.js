const express = require('express');
const auth = require('../middleware/auth');
const Assessment = require('../models/Assessment');
const Remedy = require('../models/Remedy');

const router = express.Router();

// POST /api/assessment/analyze
router.post('/analyze', auth, async (req, res) => {
  try {
    const { voiceMetrics, cameraResult } = req.body;

    const voiceScore = Math.min(100, Math.max(0, Number(voiceMetrics?.voiceScore || 0)));
    const cameraScore = Math.min(100, Math.max(0, Number(cameraResult?.cameraScore || 0)));

    // Weighted composite severity score: 60% Voice + 40% Camera
    const totalSeverityScore = Math.round(voiceScore * 0.6 + cameraScore * 0.4);

    let severityLevel = 'Mild';
    if (totalSeverityScore > 70 || cameraResult?.swellingDetected) {
      severityLevel = 'Severe';
    } else if (totalSeverityScore > 35) {
      severityLevel = 'Moderate';
    }

    const matchingRemedies = await Remedy.find({ severityLevel });

    const assessment = await Assessment.create({
      userId: req.userId,
      voiceMetrics: { ...voiceMetrics, voiceScore },
      cameraResult: { ...cameraResult, cameraScore },
      totalSeverityScore,
      severityLevel,
      suggestedRemedies: matchingRemedies.map((r) => r._id),
    });

    const populated = await assessment.populate('suggestedRemedies');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: 'Analysis failed', error: err.message });
  }
});

// GET /api/assessment/history
router.get('/history', auth, async (req, res) => {
  try {
    const history = await Assessment.find({ userId: req.userId })
      .populate('suggestedRemedies')
      .sort({ createdAt: -1 })
      .limit(20);
    res.json(history);
  } catch (err) {
    res.status(500).json({ message: 'Failed to load history', error: err.message });
  }
});

module.exports = router;