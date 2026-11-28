const mongoose = require('mongoose');

const remedySchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: {
    type: String,
    enum: ['Mudra', 'Home Remedy', 'Breathing', 'Medical Alert'],
    required: true,
  },
  severityLevel: {
    type: String,
    enum: ['Mild', 'Moderate', 'Severe'],
    required: true,
  },
  steps: [{ type: String, required: true }],
  durationMins: { type: Number, default: 5 },
});

module.exports = mongoose.model('Remedy', remedySchema);