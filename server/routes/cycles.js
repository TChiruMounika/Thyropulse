const express = require('express');
const auth = require('../middleware/auth');
const CycleLog = require('../models/CycleLog');

const router = express.Router();

// POST /api/cycles
router.post('/', auth, async (req, res) => {
  try {
    const { startDate, endDate, flowIntensity, symptoms } = req.body;
    const newStart = new Date(startDate);

    // Find most recent previous cycle to calculate cycle length
    const lastCycle = await CycleLog.findOne({ userId: req.userId }).sort({ startDate: -1 });
    let cycleLengthDays = null;
    let isIrregular = false;

    if (lastCycle) {
      const diffMs = newStart - new Date(lastCycle.startDate);
      cycleLengthDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
      if (cycleLengthDays < 21 || cycleLengthDays > 35) {
        isIrregular = true;
      }
    }

    const log = await CycleLog.create({
      userId: req.userId,
      startDate: newStart,
      endDate: endDate ? new Date(endDate) : null,
      flowIntensity,
      symptoms: symptoms || [],
      cycleLengthDays,
      isIrregular,
    });

    res.status(201).json(log);
  } catch (err) {
    res.status(500).json({ message: 'Failed to log cycle', error: err.message });
  }
});

// GET /api/cycles/summary
router.get('/summary', auth, async (req, res) => {
  try {
    const logs = await CycleLog.find({ userId: req.userId }).sort({ startDate: -1 });

    const validLengths = logs.map((l) => l.cycleLengthDays).filter((d) => d && d > 0);
    const avgCycleLength = validLengths.length
      ? Math.round(validLengths.reduce((a, b) => a + b, 0) / validLengths.length)
      : 28;

    let predictedNextDate = null;
    if (logs.length > 0) {
      const next = new Date(logs[0].startDate);
      next.setDate(next.getDate() + avgCycleLength);
      predictedNextDate = next;
    }

    const irregularCount = logs.filter((l) => l.isIrregular).length;

    res.json({ logs, avgCycleLength, predictedNextDate, irregularCount });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch cycle summary', error: err.message });
  }
});

module.exports = router;
