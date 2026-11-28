const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    baselinePitch: { type: Number, default: null },
    baselineNoise: { type: Number, default: null },
    avgCycleLength: { type: Number, default: 28 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);