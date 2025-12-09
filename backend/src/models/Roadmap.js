const mongoose = require('mongoose');

const roadmapSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  goal: { type: String },
  description: { type: String },
  totalDays: { type: Number, required: true },
  dailyHours: { type: Number, required: true },
  
  // Structured learning metadata (v2.0)
  skillLevel: { type: String },
  goalType: { type: String },
  learningStyle: { type: String },
  biggestChallenge: { type: String },
  additionalNotes: { type: String },
  
  // Timeline fields
  startDate: { type: Date },
  endDate: { type: Date },
  
  // Phase structure (optional)
  phases: [
    {
      phaseNumber: { type: Number },
      title: { type: String },
      purpose: { type: String },
      startDay: { type: Number },
      endDay: { type: Number }
    }
  ],
  
  progress: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Roadmap', roadmapSchema);