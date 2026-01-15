const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs').promises;
const path = require('path');
require('dotenv').config();

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Helper function to load skill templates (RAG Layer)
const loadSkillTemplate = async (goal) => {
  try {
    const goalLower = goal.toLowerCase();
    const templatesDir = path.join(__dirname, '../../templates');
    
    // Define keyword-to-file mapping
    const templateMap = [
      { keywords: ['python', 'py'], file: 'python.json' },
      { keywords: ['react', 'reactjs', 'react.js'], file: 'react.json' },
      { keywords: ['ui', 'ux', 'design', 'figma'], file: 'uiux.json' }
    ];
    
    // Find matching template
    for (const template of templateMap) {
      if (template.keywords.some(keyword => goalLower.includes(keyword))) {
        const filePath = path.join(templatesDir, template.file);
        const content = await fs.readFile(filePath, 'utf-8');
        const data = JSON.parse(content);
        return `SKILL KNOWLEDGE BASE:
Skill: ${data.skill}
Context: ${data.context}
Recommended Learning Phases: ${JSON.stringify(data.recommendedPhases, null, 2)}`;
      }
    }
    
    return ''; // No template found, return empty string
  } catch (error) {
    console.error('Error loading skill template:', error);
    return ''; // Fail silently to maintain backward compatibility
  }
};

// Helper function to generate user memory context (RAG Layer)
const generateUserMemoryContext = async (userId) => {
  try {
    const Roadmap = require('../models/Roadmap');
    const Task = require('../models/Task');
    
    // Fetch user's roadmap history
    const roadmaps = await Roadmap.find({ userId }).sort({ createdAt: -1 }).limit(5);
    
    if (roadmaps.length === 0) {
      return ''; // New user, no history
    }
    
    // Calculate statistics
    let totalTasks = 0;
    let completedTasks = 0;
    let roadmapSummaries = [];
    
    for (const roadmap of roadmaps) {
      const tasks = await Task.find({ roadmapId: roadmap._id });
      const completed = tasks.filter(t => t.completed).length;
      totalTasks += tasks.length;
      completedTasks += completed;
      
      roadmapSummaries.push({
        title: roadmap.title,
        completionRate: tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0,
        totalDays: roadmap.totalDays
      });
    }
    
    const overallCompletionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    
    return `USER LEARNING HISTORY:
Total Past Roadmaps: ${roadmaps.length}
Overall Completion Rate: ${overallCompletionRate}%
Recent Roadmaps: ${roadmapSummaries.map(r => `"${r.title}" (${r.completionRate}% completed)`).join(', ')}
Learning Pace: ${overallCompletionRate > 70 ? 'Consistent and strong' : overallCompletionRate > 40 ? 'Moderate, may need motivation support' : 'Struggling, needs easier tasks and more encouragement'}`;
  } catch (error) {
    console.error('Error generating user memory context:', error);
    return ''; // Fail silently
  }
};

// Main roadmap generation function (Version 2.0)
const generateRoadmap = async (params) => {
  // Extract parameters (backward compatible)
  const {
    goal,
    totalDays: inputTotalDays,
    dailyHours,
    description = '',
    skillLevel = '',
    goalType = '',
    learningStyle = '',
    biggestChallenge = '',
    startDate = '',
    endDate = '',
    additionalNotes = '',
    userId = null
  } = params;
  
  // Calculate totalDays from dates if provided, otherwise use input
  let totalDays = inputTotalDays;
  if (startDate && endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  }
  
  // Load RAG context
  const templateContext = await loadSkillTemplate(goal);
  const userMemoryContext = userId ? await generateUserMemoryContext(userId) : '';
  
  // Build the enhanced multi-stage prompt
  const prompt = `You are LearnifyAI — an expert learning architect with 15+ years of experience designing personalized learning paths at Google, Coursera, Duolingo, and Reforge.

Use the following information, templates, and user history to generate a structured daily learning roadmap.

USER INPUT:
Goal: ${goal}
${skillLevel ? `Skill Level: ${skillLevel}` : ''}
${goalType ? `Goal Type: ${goalType}` : ''}
${learningStyle ? `Learning Style: ${learningStyle}` : ''}
${biggestChallenge ? `Biggest Challenge: ${biggestChallenge}` : ''}
Daily Hours: ${dailyHours}
${startDate ? `Start Date: ${startDate}` : ''}
${endDate ? `End Date: ${endDate}` : ''}
Total Days: ${totalDays}
${description ? `Description: ${description}` : ''}
${additionalNotes ? `Additional Notes: ${additionalNotes}` : ''}

${templateContext}

${userMemoryContext}

INSTRUCTIONS:
1. Analyze user profile (skill level, learning style, challenges)
2. Create multi-phase learning blueprint (Foundation, Core, Applied, etc.)
3. Generate structured DAILY TASKS with these requirements:
   - Each day should have 1–3 tasks maximum
   - Fit task duration to ${dailyHours} daily hours (total: ${dailyHours * 60} minutes per day)
   - Respect ${learningStyle || 'balanced'} learning style
   - Address ${biggestChallenge || 'general learning'} challenges
   - Difficulty should gradually increase
   - Include weekly reviews
   - Final phase should have a capstone project
   - MUST generate exactly ${totalDays} days of tasks

OUTPUT ONLY THIS JSON ARRAY (no markdown, no extra text):
[
  {
    "day": 1,
    "title": "Task title",
    "description": "Short explanation of what this task involves",
    "howTo": "Step-by-step guidance on how to complete this task",
    "learningOutcome": "What the learner gains from this task",
    "duration": 120
  }
]

Requirements:
- "duration" is in minutes
- Total tasks per day should fit within ${dailyHours * 60} minutes
- Tasks should be practical, actionable, and progressively challenging
- Return ONLY the JSON array, nothing else`;

  try {
    // Initialize Gemini 2.5 Flash model (free tier)
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    // Generate content using Gemini
    const result = await model.generateContent(prompt);
    const response = result.response;
    const content = response.text();
    
    // Extract JSON from response
    const jsonMatch = content.match(/\[\s*\{[\s\S]*?\}\s*\]/);
    if (!jsonMatch) {
      // Retry once if invalid JSON
      console.warn('Invalid JSON on first attempt, retrying...');
      return await generateRoadmap(params);
    }
    
    const jsonString = jsonMatch[0].replace(/```json|```/g, '').trim();
    const tasks = JSON.parse(jsonString);
    
    // Validate and return
    if (!Array.isArray(tasks) || tasks.length === 0) {
      throw new Error('Generated roadmap is empty or invalid');
    }
    
    return tasks;
  } catch (error) {
    console.error('Error generating roadmap:', error.message);
    
    // Handle specific error cases
    if (error.message?.includes('API_KEY')) {
      throw new Error('Invalid API key. Please check your Gemini API key configuration.');
    } else if (error.message?.includes('quota')) {
      throw new Error('API quota exceeded. Please check your Gemini API usage limits.');
    } else if (error.message?.includes('timeout')) {
      throw new Error('Request timeout. The AI service is taking too long to respond.');
    }
    
    throw error;
  }
};

// Roadmap Evaluation 2.0 — Full Context AI Analysis
const evaluateProgress = async (roadmapData) => {
  try {
    // Accept full roadmap context or backward compatible summary object
    const roadmap = roadmapData || {};
    
    // Extract roadmap metadata with defaults
    const title = roadmap.title || 'Untitled Roadmap';
    const goal = roadmap.goal || '';
    const skillLevel = roadmap.skillLevel || 'Not specified';
    const goalType = roadmap.goalType || 'General';
    const learningStyle = roadmap.learningStyle || 'Balanced';
    const biggestChallenge = roadmap.biggestChallenge || 'None specified';
    const startDate = roadmap.startDate || '';
    const endDate = roadmap.endDate || '';
    const totalDays = roadmap.totalDays || 0;
    const dailyHours = roadmap.dailyHours || 0;
    const progressPercent = roadmap.progressPercent || 0;
    
    // Extract tasks array
    const tasks = roadmap.tasks || [];
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completed).length;
    const remainingTasks = totalTasks - completedTasks;
    
    // Calculate phase breakdown
    const phases = roadmap.phases || [];
    const phaseBreakdown = phases.map(phase => {
      const phaseTasks = tasks.filter(t => t.phaseNumber === phase.number);
      const phaseCompleted = phaseTasks.filter(t => t.completed).length;
      return {
        name: phase.name,
        tasks: phaseTasks.length,
        completed: phaseCompleted,
        progress: phaseTasks.length > 0 ? Math.round((phaseCompleted / phaseTasks.length) * 100) : 0
      };
    });
    
    // Calculate daily patterns (simulate based on completion rate)
    const daysElapsed = startDate ? Math.max(1, Math.ceil((new Date() - new Date(startDate)) / (1000 * 60 * 60 * 24))) : totalDays;
    const learningDays = Math.round(daysElapsed * (progressPercent / 100));
    const learningFrequency = daysElapsed > 0 ? Math.round((learningDays / daysElapsed) * 100) : 0;
    
    // Calculate estimated remaining time
    const completedMinutes = tasks.filter(t => t.completed).reduce((sum, t) => sum + (t.duration || 0), 0);
    const remainingMinutes = tasks.filter(t => !t.completed).reduce((sum, t) => sum + (t.duration || 0), 0);
    const estimatedRemainingHours = Math.round(remainingMinutes / 60);
    
    // Build comprehensive context string
    const roadmapContext = `
ROADMAP METADATA:
- Title: ${title}
- Goal: ${goal}
- Skill Level: ${skillLevel}
- Goal Type: ${goalType}
- Learning Style: ${learningStyle}
- Biggest Challenge: ${biggestChallenge}
- Start Date: ${startDate || 'Not set'}
- End Date: ${endDate || 'Not set'}
- Total Duration: ${totalDays} days
- Daily Hours: ${dailyHours} hours/day

PROGRESS OVERVIEW:
- Overall Completion: ${progressPercent}%
- Tasks Completed: ${completedTasks} / ${totalTasks}
- Remaining Tasks: ${remainingTasks}
- Estimated Remaining Hours: ${estimatedRemainingHours}h

PHASE BREAKDOWN:
${phaseBreakdown.map(p => `- ${p.name}: ${p.completed}/${p.tasks} tasks (${p.progress}%)`).join('\n')}

COMPLETION PATTERNS:
- Days Elapsed: ${daysElapsed}
- Active Learning Days: ${learningDays}
- Learning Frequency: ${learningFrequency}% of days
- Completed Hours: ${Math.round(completedMinutes / 60)}h
- Average Daily Progress: ${daysElapsed > 0 ? Math.round(completedTasks / daysElapsed * 10) / 10 : 0} tasks/day

TASK DETAILS (Sample):
${tasks.slice(0, 5).map((t, i) => `${i + 1}. ${t.title} [${t.completed ? 'DONE' : 'PENDING'}] - ${t.duration}min`).join('\n')}
${totalTasks > 5 ? `... and ${totalTasks - 5} more tasks` : ''}
`;

    const prompt = `You are LearnifyAI — a senior learning coach with 15+ years experience in personalized education, cognitive science, and habit formation.

Evaluate the learner's progress based on the roadmap below.

ROADMAP CONTEXT:
${roadmapContext}

ANALYSIS REQUIREMENTS:
1. Overall Progress: Completion percentage, consistency, pace (fast/moderate/slow)
2. Strengths: What learner does well, fastest completed tasks, strongest phases
3. Weaknesses: Struggles, difficulty patterns, motivation signals
4. Learning Diagnosis: Cognitive bottlenecks, resource gaps, motivation barriers
5. 7-Day Improvement Plan: Specific actions, practical adjustments, motivation strategies
6. Scores: Motivational Score (0-10), Consistency Score (0-10)
7. Predicted Completion Date

OUTPUT ONLY THIS JSON (no markdown, no extra text):
{
  "summary": "Short 2-3 sentence overview",
  "strengths": ["strength 1", "strength 2", "strength 3"],
  "weaknesses": ["weakness 1", "weakness 2", "weakness 3"],
  "recommendations": ["recommendation 1", "recommendation 2", "recommendation 3"],
  "next7days": ["Day 1: action", "Day 2: action", "Day 3: action", "Day 4: action", "Day 5: action", "Day 6: action", "Day 7: action"],
  "motivationalScore": 7,
  "consistencyScore": 7,
  "predictedCompletionDate": "YYYY-MM-DD"
}`;

    // Initialize Gemini 2.5 Flash model (free tier)
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    // Generate content using Gemini
    const result = await model.generateContent(prompt);
    const response = result.response;
    const content = response.text();
    
    // Extract JSON from response
    const jsonMatch = content.match(/\{\s*"summary"[\s\S]*?\}/);
    if (!jsonMatch) {
      console.warn('Invalid JSON on first attempt, retrying evaluation...');
      // Retry once with simplified prompt
      return await evaluateProgress(roadmapData);
    }
    
    const jsonString = jsonMatch[0].replace(/```json|```/g, '').trim();
    const evaluation = JSON.parse(jsonString);
    
    // Validate required fields
    if (!evaluation.summary || !evaluation.strengths || !evaluation.weaknesses) {
      throw new Error('Evaluation missing required fields');
    }
    
    return { evaluation };
  } catch (error) {
    console.error('Error evaluating progress:', error);
    // Return fallback evaluation
    return {
      evaluation: {
        summary: 'Progress evaluation temporarily unavailable. Continue with your learning plan.',
        strengths: ['You are actively working on your learning goals'],
        weaknesses: ['Unable to analyze at this time'],
        recommendations: ['Keep completing tasks consistently', 'Review previous lessons regularly'],
        next7days: ['Day 1: Continue with next task', 'Day 2: Review completed material', 'Day 3-7: Maintain momentum'],
        motivationalScore: 7,
        consistencyScore: 7,
        predictedCompletionDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      }
    };
  }
};

module.exports = { generateRoadmap, evaluateProgress };