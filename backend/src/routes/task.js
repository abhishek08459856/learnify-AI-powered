const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const Roadmap = require('../models/Roadmap');
const auth = require('../middleware/auth');

router.post('/:taskId/toggle', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);
    
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    
    task.completed = !task.completed;
    await task.save();
    
    const allTasks = await Task.find({ roadmapId: task.roadmapId });
    const totalTasks = allTasks.length;
    const completedTasks = allTasks.filter(t => t.completed).length;
    const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    
    await Roadmap.findByIdAndUpdate(task.roadmapId, { progress: progressPercent });
    
    res.json({ task, progress: progressPercent });
  } catch (error) {
    res.status(500).json({ message: 'Failed to toggle task', error: error.message });
  }
});

router.get('/today', auth, async (req, res) => {
  try {
    const roadmaps = await Roadmap.find({ userId: req.user.id });
    
    const todayTasks = [];
    
    for (const roadmap of roadmaps) {
      const allTasks = await Task.find({ roadmapId: roadmap._id });
      const completedCount = allTasks.filter(t => t.completed).length;
      const currentDay = Math.floor(completedCount) + 1;
      
      if (currentDay > roadmap.totalDays) {
        continue;
      }
      
      const dayTasks = await Task.find({ roadmapId: roadmap._id, dayNumber: currentDay });
      
      dayTasks.forEach(task => {
        todayTasks.push({
          roadmapTitle: roadmap.title,
          roadmapId: roadmap._id,
          dayNumber: currentDay,
          task: {
            _id: task._id,
            title: task.title,
            description: task.description,
            howTo: task.howTo,
            learningOutcomes: task.learningOutcomes,
            duration: task.duration,
            completed: task.completed
          }
        });
      });
    }
    
    res.json(todayTasks);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch today tasks', error: error.message });
  }
});

module.exports = router;
