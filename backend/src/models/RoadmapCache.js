const mongoose = require('mongoose');

const roadmapCacheSchema = new mongoose.Schema({
  goal: { type: String, required: true },
  totalDays: { type: Number, required: true },
  dailyHours: { type: Number, required: true },
  roadmap: { type: Array, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('RoadmapCache', roadmapCacheSchema);