const express = require('express');
const router = express.Router();
const Roadmap = require('../models/Roadmap');
const Task = require('../models/Task');
const RoadmapCache = require('../models/RoadmapCache');
const { generateRoadmap, evaluateProgress } = require('../ai/aiService');
const auth = require('../middleware/auth');

router.post('/generate', auth, async (req, res) => {
  try {
    const { 
      goal, 
      totalDays, 
      dailyHours, 
      description,
      skillLevel,
      goalType,
      learningStyle,
      biggestChallenge,
      startDate,
      endDate,
      additionalNotes
    } = req.body;
    
    // Check cache (only for basic params to avoid over-caching)
    const cached = await RoadmapCache.findOne({ goal, totalDays, dailyHours });
    
    if (cached && !skillLevel && !goalType && !learningStyle) {
      // Only use cache if no advanced params provided
      return res.json({ roadmap: cached.roadmap });
    }
    
    // Call updated generateRoadmap with all params
    const roadmap = await generateRoadmap({
      goal,
      totalDays,
      dailyHours,
      description,
      skillLevel,
      goalType,
      learningStyle,
      biggestChallenge,
      startDate,
      endDate,
      additionalNotes,
      userId: req.user.id
    });
    
    // Cache only basic roadmaps
    if (!skillLevel && !goalType && !learningStyle) {
      await RoadmapCache.create({ goal, totalDays, dailyHours, roadmap });
    }
    
    res.json({ roadmap });
  } catch (error) {
    console.error('Roadmap generation error:', error);
    
    // Better error messages for users
    let userMessage = 'Failed to generate roadmap';
    if (error.response?.status === 429) {
      userMessage = 'API rate limit reached. Please wait a moment and try again.';
    } else if (error.response?.status === 401) {
      userMessage = 'Invalid API key configuration.';
    } else if (error.message) {
      userMessage = error.message;
    }
    
    res.status(error.response?.status || 500).json({ 
      message: userMessage,
      error: error.message 
    });
  }
});

router.post('/save', auth, async (req, res) => {
  try {
    const { title, description, totalDays, dailyHours, tasks } = req.body;
    
    const roadmap = await Roadmap.create({
      userId: req.user.id,
      title,
      description,
      totalDays,
      dailyHours
    });
    
    const taskDocuments = tasks.map(task => ({
      roadmapId: roadmap._id,
      dayNumber: task.day,
      title: task.title,
      description: task.description || '',
      howTo: task.howTo || '',
      learningOutcomes: task.learningOutcomes || '',
      duration: task.duration
    }));
    
    await Task.insertMany(taskDocuments);
    
    res.status(201).json({ message: 'Roadmap saved successfully', roadmapId: roadmap._id });
  } catch (error) {
    res.status(500).json({ message: 'Failed to save roadmap', error: error.message });
  }
});

router.get('/user', auth, async (req, res) => {
  try {
    const roadmaps = await Roadmap.find({ userId: req.user.id });
    res.json(roadmaps);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch roadmaps', error: error.message });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const roadmap = await Roadmap.findById(req.params.id);
    if (!roadmap) {
      return res.status(404).json({ message: 'Roadmap not found' });
    }
    res.json(roadmap);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch roadmap', error: error.message });
  }
});

router.get('/:id/tasks', auth, async (req, res) => {
  try {
    const tasks = await Task.find({ roadmapId: req.params.id });
    const formattedTasks = tasks.map(task => ({
      _id: task._id,
      day: task.dayNumber,
      title: task.title,
      description: task.description || '',
      howTo: task.howTo || '',
      learningOutcomes: task.learningOutcomes || '',
      duration: task.duration,
      completed: task.completed
    }));
    res.json(formattedTasks);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch tasks', error: error.message });
  }
});

router.get('/:id/progress', auth, async (req, res) => {
  try {
    const allTasks = await Task.find({ roadmapId: req.params.id });
    const totalTasks = allTasks.length;
    const completedTasks = allTasks.filter(t => t.completed).length;
    const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    res.json({ progress });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch progress', error: error.message });
  }
});

router.post('/:id/evaluate', auth, async (req, res) => {
  try {
    const roadmap = await Roadmap.findById(req.params.id);
    
    if (!roadmap) {
      return res.status(404).json({ message: 'Roadmap not found' });
    }
    
    if (roadmap.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized' });
    }
    
    const allTasks = await Task.find({ roadmapId: req.params.id });
    const totalTasks = allTasks.length;
    const completedTasks = allTasks.filter(t => t.completed).length;
    const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    
    // Build full roadmap context for Evaluation 2.0
    const roadmapData = {
      title: roadmap.title,
      goal: roadmap.goal || roadmap.title,
      skillLevel: roadmap.skillLevel || '',
      goalType: roadmap.goalType || '',
      learningStyle: roadmap.learningStyle || '',
      biggestChallenge: roadmap.biggestChallenge || '',
      startDate: roadmap.startDate || '',
      endDate: roadmap.endDate || '',
      totalDays: roadmap.totalDays,
      dailyHours: roadmap.dailyHours,
      progressPercent,
      phases: roadmap.phases || [],
      tasks: allTasks.map(t => ({
        title: t.title,
        description: t.description,
        howTo: t.howTo,
        learningOutcome: t.learningOutcome,
        duration: t.duration,
        phaseNumber: t.phaseNumber,
        completed: t.completed,
        day: t.day
      })),
      totalTasks,
      completedTasks
    };
    
    const result = await evaluateProgress(roadmapData);
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'Failed to evaluate progress', error: error.message });
  }
});

module.exports = router;