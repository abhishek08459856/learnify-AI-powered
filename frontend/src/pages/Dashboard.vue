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

            <div class="flex items-center gap-3 px-4 py-3 bg-[#02735E] text-white rounded-lg font-medium">
              <span class="text-lg">📊</span>
              <span>Dashboard</span>
            </div>

            <div @click="$router.push('/today')" class="flex items-center gap-3 px-4 py-3 text-[#BFBFBF] hover:bg-[#02735E]/20 hover:text-white rounded-lg transition-colors cursor-pointer">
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
            <h2 class="text-xl font-semibold text-white">Dashboard</h2>
          </div>

          <div class="flex items-center gap-4">
            <button @click="handleLogout" class="px-4 py-2 border border-[#035951]/20 text-[#BFBFBF] hover:bg-[#034040] rounded-lg font-medium transition-colors">
              Logout
            </button>
            <!-- Profile Menu -->
            <div class="flex items-center gap-3 cursor-pointer hover:bg-[#034040] px-3 py-2 rounded-lg transition-colors">
              <div class="w-8 h-8 bg-[#02735E] rounded-full flex items-center justify-center text-white text-sm font-medium">
                {{ user?.name?.charAt(0)?.toUpperCase() || 'U' }}
              </div>
              <span class="text-sm text-white font-medium">{{ user?.name || 'User' }}</span>
            </div>
          </div>
        </header>

        <!-- Main Dashboard Content -->
        <main class="flex-1 p-8 overflow-y-auto">
          <div class="max-w-6xl mx-auto space-y-6">
            <!-- Page Title -->
            <div>
              <h1 class="text-2xl font-bold text-white mb-1">Welcome back, {{ user?.name || 'Learner' }}</h1>
              <p class="text-sm text-[#BFBFBF]">Continue your learning journey</p>
            </div>

            <!-- Stats Overview -->
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div class="bg-[#034040] rounded-lg p-4 border border-[#035951]/20">
                <div class="text-sm text-[#BFBFBF] mb-1">Total Roadmaps</div>
                <div class="text-2xl font-bold text-white">{{ roadmaps.length }}</div>
              </div>

              <div class="bg-[#034040] rounded-lg p-4 border border-[#035951]/20">
                <div class="text-sm text-[#BFBFBF] mb-1">Avg Progress</div>
                <div class="text-2xl font-bold text-white">{{ totalProgress }}%</div>
              </div>

              <div class="bg-[#034040] rounded-lg p-4 border border-[#035951]/20">
                <div class="text-sm text-[#BFBFBF] mb-1">Active Days</div>
                <div class="text-2xl font-bold text-white">{{ totalDays }}</div>
              </div>

              <div class="bg-[#034040] rounded-lg p-4 border border-[#035951]/20">
                <div class="text-sm text-[#BFBFBF] mb-1">Study Hours</div>
                <div class="text-2xl font-bold text-white">{{ totalHours }}h</div>
              </div>
            </div>

            <!-- Roadmaps List -->
            <div>
              <div class="flex items-center justify-between mb-4">
                <h2 class="text-lg font-semibold text-white">Your Roadmaps</h2>
                <button 
                  v-if="roadmaps.length > 3" 
                  @click="$router.push('/roadmaps')" 
                  class="text-sm text-[#02735E] hover:text-[#035951] font-medium transition-colors"
                >
                  See All →
                </button>
              </div>
              
              <!-- Loading State -->
              <div v-if="loading" class="text-center py-8">
                <div class="text-[#BFBFBF]">Loading roadmaps...</div>
              </div>

              <!-- Error State -->
              <div v-else-if="error" class="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                <p class="text-red-400 text-sm">{{ error }}</p>
              </div>

              <!-- Empty State -->
              <div v-else-if="roadmaps.length === 0" class="bg-[#034040] rounded-lg p-8 border border-[#035951]/20 text-center">
                <div class="text-4xl mb-3">🗺️</div>
                <h3 class="text-white font-semibold mb-2">No roadmaps yet</h3>
                <p class="text-sm text-[#BFBFBF] mb-4">Create your first roadmap to start learning</p>
                <button @click="$router.push('/roadmap/create')" class="px-4 py-2 bg-[#02735E] text-white rounded-lg text-sm font-medium hover:bg-[#035951] transition-colors">
                  Create Roadmap
                </button>
              </div>

              <!-- Roadmaps List -->
              <div v-else class="space-y-3">
                <div v-for="roadmap in displayedRoadmaps" :key="roadmap._id" class="bg-[#034040] rounded-lg p-4 border border-[#035951]/20 hover:border-[#02735E]/40 transition-colors">
                  <div class="flex items-center justify-between">
                    <div class="flex-1 min-w-0">
                      <h3 class="text-white font-semibold mb-1 truncate capitalize">{{ roadmap.title }}</h3>
                      <p class="text-sm text-[#BFBFBF] mb-2 truncate">{{ roadmap.description || 'No description' }}</p>
                      <div class="flex items-center gap-4 text-xs text-[#BFBFBF]">
                        <span>📅 {{ roadmap.totalDays }} days</span>
                        <span>⏱️ {{ roadmap.dailyHours }}h/day</span>
                        <span>📊 {{ roadmap.progress || 0 }}% complete</span>
                      </div>
                    </div>
                    <button @click="viewRoadmap(roadmap._id)" class="ml-4 px-4 py-2 bg-[#02735E] text-white rounded-lg text-sm font-medium hover:bg-[#035951] transition-colors whitespace-nowrap">
                      See Details
                    </button>
                  </div>
                  
                  <!-- Progress Bar -->
                  <div class="mt-3 w-full bg-[#022326] rounded-full h-1.5">
                    <div class="bg-[#02735E] h-full rounded-full transition-all" :style="{ width: (roadmap.progress || 0) + '%' }"></div>
                  </div>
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
import { ref, onMounted, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { user, logout, isLoggedIn } from '../store/auth.js'
import axios from 'axios'
import LearnifyLogo from '../components/LearnifyLogo.vue'

const router = useRouter()

const roadmaps = ref([])
const loading = ref(true)
const error = ref('')

// Watch for logout and redirect
watch(isLoggedIn, (newValue) => {
  if (!newValue) {
    router.push('/')
  }
})

const totalProgress = computed(() => {
  if (roadmaps.value.length === 0) return 0
  const total = roadmaps.value.reduce((sum, roadmap) => sum + (roadmap.progress || 0), 0)
  return Math.round(total / roadmaps.value.length)
})

const totalDays = computed(() => {
  return roadmaps.value.reduce((sum, roadmap) => sum + roadmap.totalDays, 0)
})

const totalHours = computed(() => {
  return roadmaps.value.reduce((sum, roadmap) => sum + (roadmap.totalDays * roadmap.dailyHours), 0)
})

const completedTasks = computed(() => {
  return roadmaps.value.reduce((sum, roadmap) => sum + (roadmap.completedTasks || 0), 0)
})

// Show only first 3 roadmaps on dashboard
const displayedRoadmaps = computed(() => {
  return roadmaps.value.slice(0, 3)
})

const fetchRoadmaps = async () => {
  if (!isLoggedIn.value) {
    router.push('/')
    return
  }
  
  try {
    loading.value = true
    error.value = ''
    const token = JSON.parse(localStorage.getItem('learnify_auth') || '{}').token
    if (!token) {
      router.push('/')
      return
    }
    
    const response = await axios.get('http://localhost:5000/api/roadmap/user', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    roadmaps.value = response.data
  } catch (err) {
    error.value = 'Failed to load roadmaps. Please try again.'
    console.error('Error fetching roadmaps:', err)
    if (err.response?.status === 401) {
      logout(router)
    }
  } finally {
    loading.value = false
  }
}

const handleLogout = () => {
  // Clear all data
  roadmaps.value = []
  error.value = ''
  loading.value = false
  
  // Logout and redirect
  logout(router)
}

const createRoadmap = () => {
  router.push('/create-roadmap')
}

const goToToday = () => {
  router.push('/today')
}

const viewRoadmap = (roadmapId) => {
  router.push(`/roadmap/${roadmapId}`)
}

onMounted(() => {
  fetchRoadmaps()
})
</script>

<style scoped>
/* Additional custom styles if needed */
</style>