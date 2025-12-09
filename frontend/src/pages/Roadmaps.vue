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

            <div @click="$router.push('/today')" class="flex items-center gap-3 px-4 py-3 text-[#BFBFBF] hover:bg-[#02735E]/20 hover:text-white rounded-lg transition-colors cursor-pointer">
              <span class="text-lg">📅</span>
              <span>Today's Tasks</span>
            </div>

            <div class="flex items-center gap-3 px-4 py-3 bg-[#02735E] text-white rounded-lg font-medium">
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
            <h2 class="text-xl font-semibold text-white">Roadmap List</h2>
          </div>

          <div class="flex items-center gap-4">
            <button @click="$router.push('/roadmap/create')" class="px-4 py-2 bg-[#02735E] hover:bg-[#035951] text-white rounded-lg font-medium transition-colors">
              Create New
            </button>
          </div>
        </header>

        <!-- Main Roadmaps Content -->
        <main class="flex-1 p-8 overflow-y-auto">
          <div class="max-w-5xl mx-auto space-y-6">
            <!-- Page Title -->
            <div>
              <h1 class="text-2xl font-bold text-white mb-1">Your Learning Roadmaps</h1>
              <p class="text-sm text-[#BFBFBF]">Track progress on all your learning journeys</p>
            </div>

            <!-- Loading State -->
            <div v-if="loading" class="bg-[#034040] rounded-lg p-12 border border-[#035951]/20 text-center">
              <div class="w-12 h-12 border-4 border-[#02735E] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p class="text-sm text-[#BFBFBF]">Loading roadmaps...</p>
            </div>

            <!-- Error State -->
            <div v-else-if="error" class="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
              <p class="text-red-400 text-sm">{{ error }}</p>
            </div>

            <!-- Empty State -->
            <div v-else-if="roadmaps.length === 0" class="bg-[#034040] rounded-lg p-12 border border-[#035951]/20 text-center">
              <div class="text-5xl mb-4">🗺️</div>
              <h3 class="text-lg font-semibold text-white mb-2">No roadmaps yet</h3>
              <p class="text-sm text-[#BFBFBF] mb-6">Create your first roadmap to start learning</p>
              <button @click="$router.push('/roadmap/create')" class="px-4 py-2 bg-[#02735E] text-white rounded-lg text-sm font-medium hover:bg-[#035951] transition-colors">
                Create Roadmap
              </button>
            </div>

            <!-- Roadmaps Grid -->
            <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div 
                v-for="roadmap in roadmaps" 
                :key="roadmap._id" 
                class="bg-[#034040] rounded-lg p-5 border border-[#035951]/20 hover:border-[#02735E]/40 transition-colors cursor-pointer"
                @click="viewRoadmap(roadmap._id)"
              >
                <div class="mb-3">
                  <h3 class="text-white font-semibold mb-1 line-clamp-1 capitalize">{{ roadmap.title }}</h3>
                  <p class="text-xs text-[#BFBFBF] line-clamp-2 mb-3">{{ roadmap.description || 'No description' }}</p>
                  <div class="flex flex-col gap-1 text-xs text-[#BFBFBF]">
                    <span>📅 {{ roadmap.totalDays }} days</span>
                    <span>⏱️ {{ roadmap.dailyHours }}h/day</span>
                  </div>
                </div>
                
                <!-- Progress Bar -->
                <div class="mb-2">
                  <div class="flex justify-between items-center mb-1">
                    <span class="text-xs text-[#BFBFBF]">Progress</span>
                    <span class="text-xs font-medium text-white">{{ roadmap.progress || 0 }}%</span>
                  </div>
                  <div class="w-full bg-[#022326] rounded-full h-1.5">
                    <div class="bg-[#02735E] h-full rounded-full transition-all" :style="{ width: (roadmap.progress || 0) + '%' }"></div>
                  </div>
                </div>

                <button @click.stop="viewRoadmap(roadmap._id)" class="w-full mt-3 px-3 py-2 bg-[#02735E] text-white rounded-lg text-xs font-medium hover:bg-[#035951] transition-colors">
                  See Details
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { user } from '../store/auth'
import axios from 'axios'
import LearnifyLogo from '../components/LearnifyLogo.vue'

const router = useRouter()

const roadmaps = ref([])
const loading = ref(true)
const error = ref('')

const getToken = () => {
  const authData = localStorage.getItem('learnify_auth')
  if (authData) {
    return JSON.parse(authData).token
  }
  return null
}

const fetchRoadmaps = async () => {
  loading.value = true
  error.value = ''
  
  try {
    const token = getToken()
    if (!token) {
      error.value = 'Please log in to view roadmaps'
      loading.value = false
      return
    }

    const response = await axios.get('http://localhost:5000/api/roadmap/user', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    roadmaps.value = response.data
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to load roadmaps'
    console.error('Error fetching roadmaps:', err)
  } finally {
    loading.value = false
  }
}

const viewRoadmap = (roadmapId) => {
  router.push(`/roadmap/${roadmapId}`)
}

onMounted(() => {
  fetchRoadmaps()
})
</script>