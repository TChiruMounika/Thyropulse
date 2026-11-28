const mongoose = require('mongoose');

const assessmentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    voiceMetrics: {
      avgPitch: Number,
      pitchVariance: Number,
      noiseRatio: Number,
      voiceScore: { type: Number, default: 0 }, // 0-100
    },
    cameraResult: {
      swellingDetected: { type: Boolean, default: false },
      cameraScore: { type: Number, default: 0 }, // 0-100
      notes: { type: String, default: '' },
    },
    totalSeverityScore: { type: Number, required: true }, // 0-100
    severityLevel: {
      type: String,
      enum: ['Mild', 'Moderate', 'Severe'],
      required: true,
    },
    suggestedRemedies: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Remedy' }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Assessment', assessmentSchema);