const mongoose = require('mongoose');

const cycleLogSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    flowIntensity: {
      type: String,
      enum: ['Light', 'Medium', 'Heavy'],
      default: 'Medium',
    },
    symptoms: [{ type: String }], // e.g., "Neck Tightness", "Fatigue", "Mood Swings"
    cycleLengthDays: { type: Number, default: null },
    isIrregular: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CycleLog', cycleLogSchema);