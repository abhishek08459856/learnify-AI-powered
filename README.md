# 🎯 Learnify - AI-Powered Learning Roadmap Platform

Ever wanted to learn something new but got overwhelmed with where to start? **Learnify** is here to help. Just tell us what you want to learn, and our AI will create a personalized, day-by-day learning plan tailored specifically for you.

No more guessing. No more confusion. Just clear steps to reach your goals.

---

## 🤔 What Does This App Actually Do?

Think of Learnify as your personal learning coach that never sleeps. Here's what happens:

1. **You tell us your goal** - Want to learn Python? Build a React app? Master UI/UX design? Just type it in.
2. **Answer a few quick questions** - Your skill level, how much time you have daily, learning style, etc.
3. **AI creates your roadmap** - We generate a complete day-by-day plan with specific tasks, how-to guides, and learning outcomes.
4. **You follow along** - Each day, you see exactly what to do. Mark tasks complete as you go.
5. **Track your progress** - Watch your progress grow with analytics and completion percentages.

Simple as that. No fluff, no overwhelm.

---

## ✨ Key Features

### 🤖 Smart AI Generation
- Uses advanced AI (Meta-Llama 3.2) to create personalized learning paths
- Adapts to your skill level (beginner, intermediate, advanced)
- Considers your learning style (visual, hands-on, reading-based)
- Uses knowledge templates for popular skills (Python, React, UI/UX)

### 📅 Day-by-Day Structure
- Get 1-3 focused tasks per day
- Each task fits your available time
- Clear instructions on HOW to complete each task
- Understand WHAT you'll learn from each task

### 📊 Progress Tracking
- Mark tasks complete as you finish them
- See your overall progress percentage
- View analytics and completion rates
- Track multiple learning paths at once

### 🎨 Beautiful & Simple Interface
- Clean, modern design that's easy on the eyes
- Dark theme for comfortable learning sessions
- Mobile-responsive (learn anywhere)
- No distractions, just focus

### 🧠 Memory & Personalization
- App remembers your past roadmaps
- Learns from your completion patterns
- Adjusts difficulty based on your history
- Gets smarter the more you use it

---

## 🛠️ Tech Stack

**Frontend:**
- Vue 3 (JavaScript framework)
- Vite (super fast build tool)
- Tailwind CSS (styling)
- Vue Router (navigation)

**Backend:**
- Node.js + Express (server)
- MongoDB (database)
- Mongoose (database modeling)
- JWT (secure authentication)

**AI:**
- OpenRouter API
- Meta-Llama 3.2 (language model)(we might use the best version but this is free so it gives low quality roadmapa)
- Custom RAG (Retrieval-Augmented Generation) system

---

## 🚀 Getting Started

### Prerequisites
Make sure you have these installed:
- Node.js (v16 or higher)
- MongoDB (running locally or cloud like MongoDB Atlas)
- OpenRouter API key (get one at [openrouter.ai](https://openrouter.ai))

### Installation Steps

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd learnify
```

2. **Set up the Backend**
```bash
cd backend
npm install
```

3. **Create your `.env` file in the backend folder**
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
OPENROUTER_API_KEY=your_openrouter_api_key
PORT=5000
```

4. **Set up the Frontend**
```bash
cd ../frontend
npm install
```

5. **Run the Application**

Open two terminal windows:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

6. **Open your browser**
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`

---

## 📁 Project Structure

```
learnify/
├── backend/
│   ├── src/
│   │   ├── ai/
│   │   │   └── aiService.js          # AI roadmap generation logic
│   │   ├── middleware/
│   │   │   └── auth.js                # JWT authentication
│   │   ├── models/
│   │   │   ├── User.js                # User schema
│   │   │   ├── Roadmap.js             # Roadmap schema
│   │   │   ├── Task.js                # Task schema
│   │   │   └── RoadmapCache.js        # Caching for performance
│   │   ├── routes/
│   │   │   ├── auth.js                # Login/signup endpoints
│   │   │   ├── roadmap.js             # Roadmap CRUD operations
│   │   │   └── task.js                # Task management
│   │   └── server.js                  # Main server file
│   ├── templates/
│   │   ├── python.json                # Python learning template
│   │   ├── react.json                 # React learning template
│   │   └── uiux.json                  # UI/UX learning template
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── LearnifyLogo.vue       # App logo component
│   │   │   └── TaskCard.vue           # Task display card
│   │   ├── pages/
│   │   │   ├── HomePage.vue           # Landing page
│   │   │   ├── Login.vue              # Login page
│   │   │   ├── Signup.vue             # Registration page
│   │   │   ├── Dashboard.vue          # Main dashboard
│   │   │   ├── CreateRoadmap.vue      # AI roadmap creation
│   │   │   ├── RoadmapDetail.vue      # View roadmap tasks
│   │   │   ├── TodayTasks.vue         # Today's tasks
│   │   │   ├── Roadmaps.vue           # All roadmaps list
│   │   │   ├── Analytics.vue          # Progress analytics
│   │   │   └── Profile.vue            # User profile
│   │   ├── router/
│   │   │   └── index.js               # Route definitions
│   │   ├── store/
│   │   │   └── auth.js                # Auth state management
│   │   └── main.js                    # App entry point
│   └── package.json
│
└── README.md
```

---

## 🎯 How It Works (The Flow)

### 1. Sign Up / Login
- Create an account with your name, email, and password
- Passwords are hashed (bcrypt) for security
- Get a JWT token for authenticated sessions

### 2. Create a Roadmap
- Click "Create Roadmap"
- Enter your learning goal
- Fill in preferences:
  - Skill level (Beginner/Intermediate/Advanced)
  - Goal type (Learn new skill, Build project, Exam prep, etc.)
  - Learning style (Visual, Hands-on, Reading, Mixed)
  - Daily hours available
  - Total days or date range
  - Your biggest challenge

### 3. AI Does Its Magic
The AI goes through multiple stages:

**Stage 1:** Analyzes your profile and preferences

**Stage 2:** Loads relevant templates if available (Python, React, UI/UX)

**Stage 3:** Checks your learning history to personalize further

**Stage 4:** Creates a multi-phase learning blueprint

**Stage 5:** Generates specific daily tasks with:
- Task title
- Description (what it is)
- How-to guide (step-by-step)
- Learning outcome (what you'll gain)
- Duration (in minutes)

### 4. Follow Your Roadmap
- View all your tasks day by day
- Each day shows 1-3 focused tasks
- Click a task to see detailed instructions
- Mark complete when done
- Progress bar updates automatically

### 5. Track Progress
- Dashboard shows all your roadmaps
- See completion percentages
- View analytics and statistics
- Access today's tasks quickly

---

## 🔐 API Endpoints

### Authentication
```
POST /api/auth/register    # Create new account
POST /api/auth/login       # Login to existing account
```

### Roadmaps
```
POST /api/roadmap/generate # Generate AI roadmap (requires auth)
POST /api/roadmap/save     # Save roadmap to database (requires auth)
GET  /api/roadmap/user     # Get all user's roadmaps (requires auth)
GET  /api/roadmap/:id      # Get specific roadmap (requires auth)
POST /api/roadmap/:id/evaluate # AI evaluation of progress (requires auth)
```

### Tasks
```
GET  /api/tasks/:roadmapId      # Get all tasks for a roadmap (requires auth)
POST /api/tasks/:taskId/toggle  # Mark task complete/incomplete (requires auth)
GET  /api/tasks/today           # Get today's tasks (requires auth)
```

---

## 🧠 The AI System Explained

### RAG (Retrieval-Augmented Generation)
We don't just throw your request at the AI. We make it smarter:

1. **Knowledge Templates** - Pre-built guides for Python, React, UI/UX
2. **User Memory** - Analyzes your past roadmaps and completion rates
3. **Multi-Stage Prompting** - Breaks down AI thinking into clear stages
4. **Structured Output** - Always returns clean, usable JSON

### Caching
To save on API costs and speed things up:
- Basic roadmaps are cached
- Advanced personalized ones are generated fresh
- Cache expires to keep content relevant

---

## 💡 Example Use Cases

**Case 1: Complete Beginner**
> "I want to learn Python programming"
> - Skill Level: Beginner
> - Daily Hours: 2 hours
> - Duration: 30 days

→ AI creates a gentle 30-day plan starting from basics

**Case 2: Career Switcher**
> "Transition to UX Design"
> - Skill Level: Intermediate (design basics)
> - Goal: Career transition
> - Daily Hours: 3 hours
> - Duration: 60 days

→ AI builds a comprehensive path with portfolio projects

**Case 3: Project-Based Learning**
> "Build a full-stack React app"
> - Skill Level: Advanced
> - Learning Style: Hands-on
> - Daily Hours: 4 hours
> - Duration: 21 days

→ AI creates project milestones with practical tasks

---

## 🎨 Screenshots & Features

- **Beautiful Dashboard** - See all your learning paths at a glance
- **Smart Task Cards** - Each task card shows duration, completion status, and learning outcomes
- **Progress Analytics** - Visualize your learning journey
- **Today's Focus** - Never wonder what to do next
- **Mobile Responsive** - Learn on any device

---

## 🤝 Contributing

Want to make Learnify better? Here's how:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 Future Improvements

- [ ] Mobile app (React Native or Flutter)
- [ ] Social features (share roadmaps, study groups)
- [ ] More templates (JavaScript, Machine Learning, etc.)
- [ ] Streak tracking and gamification
- [ ] Email reminders for daily tasks
- [ ] Export roadmap as PDF
- [ ] Integration with learning platforms (YouTube, Coursera, etc.)
- [ ] Voice input for creating roadmaps

---

## ⚠️ Known Issues

- Roadmap generation can take 10-15 seconds (AI processing)
- Very long roadmaps (90+ days) might need pagination
- Progress evaluation feature is experimental

---

## 📄 License

This project is open source. Feel free to use it, modify it, and learn from it.

---

## 💬 Questions or Feedback?

Run into issues? Have ideas? Want to say hi?

- Open an issue on GitHub
- Or reach out directly

---

## 🙏 Acknowledgments

- **OpenRouter** for AI API access
- **Meta** for the Llama model
- **MongoDB** for the awesome database
- **Vue.js** team for the fantastic framework
- **You** for checking out this project!

---

**Built with ❤️ for learners everywhere.**

Start your learning journey today. No excuses, just progress.
