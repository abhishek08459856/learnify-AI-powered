<template>
  <div class="min-h-screen bg-[#022326]">
    <!-- Main Layout -->
    <div class="flex min-h-screen">
      <!-- Sidebar -->
      <aside class="w-64 bg-[#034040] border-r border-[#035951]/20 flex flex-col h-screen fixed left-0 top-0 overflow-y-auto">
        <!-- Logo Section -->
        <div class="p-6 border-b border-[#035951]/20">
          <div class="flex items-center gap-3">
            <LearnifyLogo :size="32" />
            <div>
              <h1 class="text-2xl font-bold tracking-tight">
                <span style="background: linear-gradient(135deg, #02735E 0%, #035951 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; font-family: 'Outfit', sans-serif;">Learnify</span>
              </h1>
              <p class="text-xs text-[#BFBFBF] font-medium tracking-wide">AI Learning Platform</p>
            </div>
          </div>
        </div>

        <!-- Navigation Menu -->
        <nav class="flex-1 p-4">
          <div class="space-y-2">
            <div @click="$router.push('/roadmap/create')" class="flex items-center gap-3 px-4 py-3 text-[#BFBFBF] hover:bg-[#02735E]/20 hover:text-white rounded-lg transition-colors cursor-pointer">
              <span class="text-lg">➕</span>
              <span>Create Roadmap</span>
            </div>

            <div @click="$router.push('/dashboard')" class="flex items-center gap-3 px-4 py-3 text-[#BFBFBF] hover:bg-[#02735E]/20 hover:text-white rounded-lg transition-colors cursor-pointer">
              <span class="text-lg">📊</span>
              <span>Dashboard</span>
            </div>

            <div class="flex items-center gap-3 px-4 py-3 bg-[#02735E] text-white rounded-lg font-medium">
              <span class="text-lg">📅</span>
              <span>Today's Tasks</span>
            </div>

            <div @click="$router.push('/roadmaps')" class="flex items-center gap-3 px-4 py-3 text-[#BFBFBF] hover:bg-[#02735E]/20 hover:text-white rounded-lg transition-colors cursor-pointer">
              <span class="text-lg">🗺️</span>
              <span>Roadmap List</span>
            </div>
          </div>
        </nav>

        <!-- Profile Section -->
        <div class="p-4 border-t border-[#035951]/20">
          <div class="flex items-center gap-3 px-4 py-3 bg-[#022326] rounded-lg">
            <div class="w-8 h-8 bg-[#02735E] rounded-full flex items-center justify-center text-white text-sm font-medium">
              {{ user?.name?.charAt(0)?.toUpperCase() || 'U' }}
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-white truncate">{{ user?.name || 'User' }}</p>
            </div>
          </div>
        </div>
      </aside>

      <!-- Main Content Area -->
      <div class="flex-1 flex flex-col ml-64">
        <!-- Top Navbar -->
        <header class="h-16 bg-[#022326] border-b border-[#035951]/20 flex items-center justify-between px-8">
          <div class="flex items-center gap-4">
            <h2 class="text-xl font-semibold text-white">Today's Tasks</h2>
          </div>

          <div class="flex items-center gap-4">
            <button @click="goToDashboard" class="px-4 py-2 border border-[#035951]/20 text-[#BFBFBF] hover:bg-[#034040] rounded-lg font-medium transition-colors">
              Back to Dashboard
            </button>
          </div>
        </header>

        <!-- Main Content -->
        <main class="flex-1 p-8 overflow-y-auto">
          <div class="max-w-4xl mx-auto space-y-6">
            <!-- Page Title -->
            <div>
              <h1 class="text-2xl font-bold text-white mb-1">Today's Tasks</h1>
              <p class="text-sm text-[#BFBFBF]">You're one step closer to mastering your goals</p>
            </div>

            <!-- Stats Cards -->
            <div v-if="!loading && !error && tasksToday.length > 0" class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div class="bg-[#034040] rounded-lg p-4 border border-[#035951]/20">
                <div class="text-sm text-[#BFBFBF] mb-1">Total Tasks</div>
                <div class="text-2xl font-bold text-white">{{ totalTasksCount }}</div>
              </div>
              
              <div class="bg-[#034040] rounded-lg p-4 border border-[#035951]/20">
                <div class="text-sm text-[#BFBFBF] mb-1">Completed</div>
                <div class="text-2xl font-bold text-[#02735E]">{{ completedTasksCount }}</div>
              </div>

              <div class="bg-[#034040] rounded-lg p-4 border border-[#035951]/20">
                <div class="text-sm text-[#BFBFBF] mb-1">Remaining</div>
                <div class="text-2xl font-bold text-white">{{ remainingTasksCount }}</div>
              </div>
            </div>

            <!-- Loading State -->
            <div v-if="loading" class="bg-[#034040] rounded-lg p-12 border border-[#035951]/20 text-center">
              <div class="w-12 h-12 border-4 border-[#02735E] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p class="text-sm text-[#BFBFBF]">Loading today's tasks...</p>
            </div>

            <!-- Error State -->
            <div v-else-if="error" class="bg-[#034040] rounded-lg p-12 border border-[#035951]/20 text-center">
              <div class="w-12 h-12 bg-red-500/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span class="text-2xl">⚠️</span>
              </div>
              <h2 class="text-lg font-semibold text-white mb-2">Error</h2>
              <p class="text-red-400 text-sm mb-6">{{ error }}</p>
              <button
                @click="fetchTodayTasks"
                class="px-4 py-2 rounded-lg font-medium text-white bg-[#02735E] hover:bg-[#035951] transition-colors"
              >
                Retry
              </button>
            </div>

            <!-- Empty State -->
            <div v-else-if="tasksToday.length === 0" class="bg-[#034040] rounded-lg p-12 border border-[#035951]/20 text-center">
              <div class="text-5xl mb-4">🎉</div>
              <h2 class="text-lg font-semibold text-white mb-2">You're all caught up!</h2>
              <p class="text-sm text-[#BFBFBF] mb-6">Enjoy your day or explore new roadmaps</p>
              <button
                @click="goToDashboard"
                class="px-4 py-2 rounded-lg font-medium text-white bg-[#02735E] hover:bg-[#035951] transition-colors"
              >
                Go to Dashboard
              </button>
            </div>

            <!-- Tasks List -->
            <div v-else class="space-y-4">
              <div
                v-for="(group, roadmapTitle) in groupedTasks"
                :key="roadmapTitle"
                class="space-y-3"
              >
                <!-- Roadmap Header -->
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 bg-[#02735E] rounded-lg flex items-center justify-center">
                    <span class="text-white text-lg">📚</span>
                  </div>
                  <h3 class="text-base font-semibold text-white capitalize">{{ roadmapTitle }}</h3>
                  <div class="flex-1 h-px bg-[#035951]/20"></div>
                </div>
                
                <!-- Tasks for this Roadmap -->
                <div class="space-y-3">
                  <TaskCard
                    v-for="item in group"
                    :key="item.task._id"
                    :task="{ ...item.task, day: item.dayNumber }"
                    @complete="toggleTask(item)"
                  />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { user } from '../store/auth.js'
import axios from 'axios'
import LearnifyLogo from '../components/LearnifyLogo.vue'
import TaskCard from '../components/TaskCard.vue'

const router = useRouter()

const tasksToday = ref([])
const loading = ref(true)
const error = ref('')

// Computed properties for task statistics
const totalTasksCount = computed(() => tasksToday.value.length)
const completedTasksCount = computed(() => tasksToday.value.filter(item => item.task.completed).length)
const remainingTasksCount = computed(() => totalTasksCount.value - completedTasksCount.value)

// Group tasks by roadmap title
const groupedTasks = computed(() => {
  const groups = {}
  tasksToday.value.forEach(item => {
    const title = item.roadmapTitle
    if (!groups[title]) {
      groups[title] = []
    }
    groups[title].push(item)
  })
  return groups
})

const getToken = () => {
  const authData = localStorage.getItem('learnify_auth')
  if (authData) {
    const parsed = JSON.parse(authData)
    return parsed.token
  }
  return null
}

const fetchTodayTasks = async () => {
  loading.value = true
  error.value = ''
  
  try {
    const token = getToken()
    if (!token) {
      error.value = 'Please log in to view tasks'
      loading.value = false
      return
    }

    const headers = { Authorization: `Bearer ${token}` }
    const response = await axios.get('http://localhost:5000/api/tasks/today', { headers })
    
    tasksToday.value = response.data
    loading.value = false
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to load today\'s tasks'
    loading.value = false
  }
}

const toggleTask = async (item) => {
  try {
    const token = getToken()
    if (!token) return

    const headers = { Authorization: `Bearer ${token}` }
    const response = await axios.post(`http://localhost:5000/api/task/${item.task._id}/toggle`, {}, { headers })
    
    item.task.completed = response.data.task.completed
  } catch (err) {
    console.error('Failed to toggle task', err)
  }
}

const goToDashboard = () => {
  router.push('/dashboard')
}

onMounted(() => {
  fetchTodayTasks()
})
</script>
