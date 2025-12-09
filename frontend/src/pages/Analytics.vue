<template>
  <div class="min-h-screen bg-[#022326]">
    <!-- Main Layout -->
    <div class="flex min-h-screen">
      <!-- Sidebar -->
      <aside class="w-64 bg-[#034040] border-r border-[#035951]/20 flex flex-col h-screen">
        <!-- Logo Section -->
        <div class="p-6 border-b border-[#035951]/20">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-[#02735E] rounded-lg flex items-center justify-center text-white text-lg">
              🎯
            </div>
            <div>
              <h1 class="text-xl font-bold text-white">Learnify</h1>
              <p class="text-sm text-[#BFBFBF]">AI-Powered Learning</p>
            </div>
          </div>
        </div>

        <!-- Navigation Menu -->
        <nav class="flex-1 p-4">
          <div class="space-y-2">
            <div @click="$router.push('/dashboard')" class="flex items-center gap-3 px-4 py-3 text-[#BFBFBF] hover:bg-[#02735E]/20 hover:text-white rounded-lg transition-colors cursor-pointer">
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

            <div @click="$router.push('/roadmap/create')" class="flex items-center gap-3 px-4 py-3 text-[#BFBFBF] hover:bg-[#02735E]/20 hover:text-white rounded-lg transition-colors cursor-pointer">
              <span class="text-lg">➕</span>
              <span>Create Roadmap</span>
            </div>

            <div class="flex items-center gap-3 px-4 py-3 bg-[#02735E] text-white rounded-lg font-medium">
              <span class="text-lg">📈</span>
              <span>Analytics</span>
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
              <p class="text-xs text-[#BFBFBF]">Premium</p>
            </div>
          </div>
        </div>
      </aside>

      <!-- Main Content Area -->
      <div class="flex-1 flex flex-col">
        <!-- Top Navbar -->
        <header class="h-16 bg-[#022326] border-b border-[#035951]/20 flex items-center justify-between px-8">
          <div class="flex items-center gap-4">
            <h2 class="text-xl font-semibold text-white">Analytics</h2>
          </div>

          <div class="flex items-center gap-4">
            <!-- Profile Menu -->
            <div class="flex items-center gap-3 cursor-pointer hover:bg-[#034040] px-3 py-2 rounded-lg transition-colors">
              <div class="w-8 h-8 bg-[#02735E] rounded-full flex items-center justify-center text-white text-sm font-medium">
                {{ user?.name?.charAt(0)?.toUpperCase() || 'U' }}
              </div>
              <span class="text-sm text-white font-medium">{{ user?.name || 'User' }}</span>
            </div>
          </div>
        </header>

        <!-- Main Analytics Content -->
        <main class="flex-1 p-8 overflow-y-auto">
          <div class="max-w-7xl mx-auto space-y-8">
            <!-- Analytics Header -->
            <div class="bg-[#034040] rounded-lg p-6 border border-[#035951]/20">
              <h1 class="text-2xl font-bold text-white mb-2">Your Learning Analytics</h1>
              <p class="text-sm text-[#BFBFBF]">Track your learning progress, performance insights, and achievements.</p>
            </div>

            <!-- Loading State -->
            <div v-if="loading" class="flex items-center justify-center py-20">
              <div class="w-12 h-12 border-4 border-[#02735E] border-t-transparent rounded-full animate-spin"></div>
            </div>

            <!-- Analytics Content -->
            <template v-else>
              <!-- Summary Cards -->
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <!-- Total Roadmaps -->
                <div class="bg-[#034040] rounded-lg p-5 border border-[#035951]/20 hover:border-[#02735E]/40 transition-colors">
                  <div class="flex items-center gap-3 mb-3">
                    <div class="w-10 h-10 bg-[#02735E] rounded-lg flex items-center justify-center">
                      <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                      </svg>
                    </div>
                    <div class="text-sm text-[#BFBFBF]">Total Roadmaps</div>
                  </div>
                  <div class="text-2xl font-bold text-white">{{ totalRoadmaps }}</div>
                </div>

                <!-- Total Tasks Completed -->
                <div class="bg-[#034040] rounded-lg p-5 border border-[#035951]/20 hover:border-[#02735E]/40 transition-colors">
                  <div class="flex items-center gap-3 mb-3">
                    <div class="w-10 h-10 bg-[#02735E] rounded-lg flex items-center justify-center">
                      <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                    </div>
                    <div class="text-sm text-[#BFBFBF]">Tasks Completed</div>
                  </div>
                  <div class="text-2xl font-bold text-white">{{ completedTasks }}<span class="text-base text-[#BFBFBF] font-normal ml-1">/ {{ totalTasks }}</span></div>
                </div>

                <!-- Average Progress -->
                <div class="bg-[#034040] rounded-lg p-5 border border-[#035951]/20 hover:border-[#02735E]/40 transition-colors">
                  <div class="flex items-center gap-3 mb-3">
                    <div class="w-10 h-10 bg-[#02735E] rounded-lg flex items-center justify-center">
                      <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                      </svg>
                    </div>
                    <div class="text-sm text-[#BFBFBF]">Average Progress</div>
                  </div>
                  <div class="text-2xl font-bold text-white">{{ averageProgress }}%</div>
                </div>
              </div>

              <!-- Weekly Learning Chart -->
              <div class="bg-[#034040] rounded-lg p-6 border border-[#035951]/20">
                <h3 class="text-lg font-bold text-white mb-4">Weekly Task Completions</h3>
                <div class="space-y-6">
                  <div 
                    v-for="(stat, index) in weeklyStats" 
                    :key="index"
                    class="flex items-center gap-3"
                  >
                    <div class="w-16 text-xs font-medium text-[#BFBFBF]">{{ stat.day }}</div>
                    <div class="flex-1 relative">
                      <div class="w-full bg-[#022326] rounded-full h-6 overflow-hidden border border-[#035951]/40">
                        <div 
                          class="bg-[#02735E] h-full rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                          :style="{ width: stat.percentage + '%' }"
                        >
                          <span v-if="stat.count > 0" class="text-white text-xs font-semibold">{{ stat.count }}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Roadmap Performance List -->
              <div class="bg-[#034040] rounded-lg p-6 border border-[#035951]/20">
                <h3 class="text-lg font-bold text-white mb-4">Roadmap Performance</h3>
                <div v-if="roadmaps.length === 0" class="text-center py-8">
                  <p class="text-[#BFBFBF] text-sm">No roadmaps yet. Create your first learning path!</p>
                  <button 
                    @click="$router.push('/roadmap/create')"
                    class="mt-3 px-5 py-2 bg-[#02735E] text-white text-sm rounded-lg font-medium hover:bg-[#035951] transition-colors"
                  >
                    Create Roadmap
                  </button>
                </div>
                <div v-else class="space-y-4">
                  <div
                    v-for="roadmap in roadmapPerformance"
                    :key="roadmap.id"
                    class="bg-[#022326] rounded-lg p-4 border border-[#035951]/40 hover:border-[#02735E]/60 transition-all cursor-pointer"
                    @click="$router.push(`/roadmap/${roadmap.id}`)"
                  >
                    <div class="flex items-start justify-between mb-3">
                      <div class="flex-1">
                        <h4 class="text-base font-semibold text-white mb-2">{{ roadmap.title }}</h4>
                        <div class="flex items-center gap-4 text-sm text-[#BFBFBF]">
                          <span class="flex items-center gap-1">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                            </svg>
                            {{ roadmap.totalDays }} days
                          </span>
                          <span class="flex items-center gap-1">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                            {{ roadmap.dailyHours }}h/day
                          </span>
                        </div>
                      </div>
                      <div class="text-right">
                        <div class="text-xl font-bold text-[#02735E]">{{ roadmap.progress }}%</div>
                        <div class="text-xs text-[#BFBFBF]">{{ roadmap.completedTasks }}/{{ roadmap.totalTasksCount }}</div>
                      </div>
                    </div>
                    <div class="w-full bg-[#022326] rounded-full h-2 overflow-hidden border border-[#035951]/40">
                      <div 
                        class="bg-[#02735E] h-full rounded-full transition-all duration-500"
                        :style="{ width: roadmap.progress + '%' }"
                      ></div>
                    </div>
                    <div class="mt-3 flex items-center justify-end text-[#02735E] text-xs font-medium hover:text-[#035951]">
                      <span>View Details</span>
                      <svg class="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <!-- AI Learning Insights -->
              <div class="bg-[#034040] rounded-lg p-6 border border-[#035951]/20">
                <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 bg-[#02735E] rounded-lg flex items-center justify-center">
                    <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                    </svg>
                  </div>
                  <h3 class="text-lg font-bold text-white">AI Learning Insights</h3>
                </div>
                <div class="space-y-3">
                  <div 
                    v-for="(insight, index) in aiInsights" 
                    :key="index"
                    class="flex items-start gap-2 bg-[#022326]/50 rounded-lg p-3 border border-[#035951]/20"
                  >
                    <div class="w-1.5 h-1.5 bg-[#02735E] rounded-full mt-1.5 flex-shrink-0"></div>
                    <p class="text-sm text-[#BFBFBF] leading-relaxed">{{ insight }}</p>
                  </div>
                </div>
                <div class="mt-4 text-xs text-[#BFBFBF]/70">
                  💡 Insights generated from your learning patterns
                </div>
              </div>
            </template>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth.js'
import axios from 'axios'

const router = useRouter()
const authStore = useAuthStore()
const user = authStore.user

// Reactive data
const loading = ref(true)
const roadmaps = ref([])
const allTasks = ref([])

// Computed analytics
const totalRoadmaps = computed(() => roadmaps.value.length)

const totalTasks = computed(() => allTasks.value.length)

const completedTasks = computed(() => 
  allTasks.value.filter(task => task.completed).length
)

const averageProgress = computed(() => {
  if (totalTasks.value === 0) return 0
  return Math.round((completedTasks.value / totalTasks.value) * 100)
})

// Weekly statistics (last 7 days)
const weeklyStats = computed(() => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const today = new Date()
  const stats = []
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const dayName = days[date.getDay()]
    
    // Count tasks completed on this day
    const completedOnDay = allTasks.value.filter(task => {
      if (!task.completed || !task.updatedAt) return false
      const taskDate = new Date(task.updatedAt)
      return taskDate.toDateString() === date.toDateString()
    }).length
    
    stats.push({
      day: dayName,
      count: completedOnDay,
      percentage: totalTasks.value > 0 ? (completedOnDay / Math.max(...allTasks.value.map(() => 1))) * 100 : 0
    })
  }
  
  // Normalize percentages based on max count
  const maxCount = Math.max(...stats.map(s => s.count), 1)
  stats.forEach(stat => {
    stat.percentage = (stat.count / maxCount) * 100
  })
  
  return stats
})

// Roadmap performance
const roadmapPerformance = computed(() => {
  return roadmaps.value.map(roadmap => {
    const roadmapTasks = allTasks.value.filter(task => task.roadmapId === roadmap._id)
    const completed = roadmapTasks.filter(task => task.completed).length
    const progress = roadmapTasks.length > 0 ? Math.round((completed / roadmapTasks.length) * 100) : 0
    
    return {
      id: roadmap._id,
      title: roadmap.title,
      totalDays: roadmap.totalDays,
      dailyHours: roadmap.dailyHours,
      progress,
      completedTasks: completed,
      totalTasksCount: roadmapTasks.length
    }
  }).sort((a, b) => b.progress - a.progress)
})

// AI-generated insights (placeholder)
const aiInsights = computed(() => {
  const insights = []
  
  if (completedTasks.value > 0 && totalTasks.value > 0) {
    const completionRate = (completedTasks.value / totalTasks.value) * 100
    
    if (completionRate >= 70) {
      insights.push("You have excellent consistency! Your completion rate is above 70%, showing strong commitment to your learning goals.")
    } else if (completionRate >= 40) {
      insights.push("You're making steady progress. Consider setting aside dedicated time each day to boost your completion rate.")
    } else {
      insights.push("Start small! Breaking tasks into smaller chunks can help build momentum and improve completion rates.")
    }
  }
  
  // Weekly pattern insight
  const weekdayCount = weeklyStats.value.slice(1, 6).reduce((sum, day) => sum + day.count, 0)
  const weekendCount = weeklyStats.value[0].count + weeklyStats.value[6].count
  
  if (weekdayCount > weekendCount * 2) {
    insights.push("You show strong consistency on weekdays. Great work maintaining your learning routine during the work week!")
  } else if (weekendCount > weekdayCount) {
    insights.push("You're most productive on weekends. Consider leveraging this pattern by scheduling challenging tasks for Saturday and Sunday.")
  } else {
    insights.push("Your learning is well-balanced across the week. This consistency is key to long-term success!")
  }
  
  // Roadmap diversity
  if (totalRoadmaps.value > 3) {
    insights.push("You're exploring multiple learning paths simultaneously. This diverse approach helps build a well-rounded skill set!")
  } else if (totalRoadmaps.value > 0) {
    insights.push("Focused learning approach detected. Completing your current roadmaps before adding new ones will maximize retention.")
  }
  
  // Default insight if none generated
  if (insights.length === 0) {
    insights.push("Start your learning journey by creating your first roadmap. Consistent daily practice is the key to mastery!")
  }
  
  return insights.slice(0, 3) // Max 3 insights
})

// Helper function to get auth token
const getToken = () => {
  const authData = localStorage.getItem('learnify_auth')
  if (authData) {
    return JSON.parse(authData).token
  }
  return null
}

// Fetch all roadmaps and tasks
const fetchAnalyticsData = async () => {
  loading.value = true
  try {
    const token = getToken()
    
    // Fetch all roadmaps
    const roadmapsResponse = await axios.get('http://localhost:5000/api/roadmap/user', {
      headers: { Authorization: `Bearer ${token}` }
    })
    roadmaps.value = roadmapsResponse.data
    
    // Fetch tasks for each roadmap
    const tasksPromises = roadmaps.value.map(roadmap =>
      axios.get(`http://localhost:5000/api/roadmap/${roadmap._id}/tasks`, {
        headers: { Authorization: `Bearer ${token}` }
      })
    )
    
    const tasksResponses = await Promise.all(tasksPromises)
    allTasks.value = tasksResponses.flatMap((response, index) => 
      response.data.map(task => ({
        ...task,
        roadmapId: roadmaps.value[index]._id
      }))
    )
  } catch (error) {
    console.error('Error fetching analytics data:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchAnalyticsData()
})
</script>

<style scoped>
</style>