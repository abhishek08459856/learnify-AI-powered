const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  roadmapId: { type: mongoose.Schema.Types.ObjectId, ref: 'Roadmap', required: true },
  dayNumber: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  howTo: { type: String, default: '' },
  learningOutcomes: { type: String, default: '' },
  learningOutcome: { type: String, default: '' },
  duration: { type: Number, required: true },
  phaseNumber: { type: Number, default: null },
  completed: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Task', taskSchema);