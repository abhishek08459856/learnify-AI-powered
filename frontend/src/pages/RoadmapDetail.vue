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
            <h2 class="text-xl font-semibold text-white">Roadmap Details</h2>
          </div>

          <div class="flex items-center gap-4">
            <button @click="goBack" class="px-4 py-2 border border-[#035951]/20 text-[#BFBFBF] hover:bg-[#034040] rounded-lg font-medium transition-colors">
              Back to Dashboard
            </button>
          </div>
        </header>

        <!-- Main Content -->
        <main class="flex-1 p-8 overflow-y-auto">
          <div class="max-w-4xl mx-auto space-y-6">
            <!-- Loading State -->
            <div v-if="loading" class="bg-[#034040] rounded-lg p-12 border border-[#035951]/20 text-center">
              <div class="w-12 h-12 border-4 border-[#02735E] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p class="text-sm text-[#BFBFBF]">Loading roadmap...</p>
            </div>

            <!-- Error State -->
            <div v-else-if="error" class="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
              <p class="text-red-400 text-sm">{{ error }}</p>
            </div>

            <!-- Roadmap Content -->
            <template v-else>
              <!-- Header Card -->
              <div class="bg-[#034040] rounded-lg p-6 border border-[#035951]/20">
                <div class="flex items-start justify-between mb-4">
                  <div class="flex-1">
                    <h1 class="text-2xl font-bold text-white mb-2 capitalize">{{ roadmap.title }}</h1>
                    <p class="text-sm text-[#BFBFBF] mb-3">{{ roadmap.description }}</p>
                    <div class="flex items-center gap-4 text-xs text-[#BFBFBF]">
                      <span>📅 {{ roadmap.totalDays }} days</span>
                      <span>⏱️ {{ roadmap.dailyHours }}h/day</span>
                    </div>
                  </div>
                  <div class="w-20 h-20 rounded-full border-4 border-[#02735E] flex items-center justify-center ml-6 flex-shrink-0">
                    <div class="text-center">
                      <div class="text-xl font-bold text-white">{{ progressPercentage }}%</div>
                    </div>
                  </div>
                </div>
                <div class="bg-[#022326] rounded-full h-2 overflow-hidden">
                  <div 
                    class="bg-[#02735E] h-full rounded-full transition-all"
                    :style="{ width: progressPercentage + '%' }"
                  ></div>
                </div>
                <p class="text-xs text-[#BFBFBF] mt-2">
                  {{ completedTasks }} of {{ totalTasks }} tasks completed
                </p>
              </div>

              <!-- Tab Navigation -->
              <div class="bg-[#034040] rounded-lg border border-[#035951]/20 p-1 flex gap-1">
                <button
                  @click="activeTab = 'tasks'"
                  :class="[
                    'flex-1 px-6 py-3 rounded-lg font-semibold transition-all',
                    activeTab === 'tasks'
                      ? 'bg-[#02735E] text-white shadow-lg'
                      : 'text-[#BFBFBF] hover:text-white hover:bg-[#022326]'
                  ]"
                  :aria-label="'Switch to tasks view'"
                >
                  📋 Tasks
                </button>
                <button
                  @click="activeTab = 'analytics'"
                  :class="[
                    'flex-1 px-6 py-3 rounded-lg font-semibold transition-all',
                    activeTab === 'analytics'
                      ? 'bg-[#02735E] text-white shadow-lg'
                      : 'text-[#BFBFBF] hover:text-white hover:bg-[#022326]'
                  ]"
                  :aria-label="'Switch to analytics view'"
                >
                  📊 Analytics
                </button>
              </div>

              <!-- Tasks View -->
              <template v-if="activeTab === 'tasks'">
                <!-- Action Buttons -->
                <div class="flex gap-3">
                  <button
                    @click="evaluateProgress"
                    :disabled="evaluateLoading"
                    class="px-4 py-2 bg-[#02735E] text-white rounded-lg text-sm font-medium hover:bg-[#035951] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span v-if="evaluateLoading" class="flex items-center gap-2">
                      <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Evaluating...
                    </span>
                    <span v-else>Evaluate with AI</span>
                  </button>
                </div>

                <!-- AI Evaluation Card -->
                <div v-if="evaluation" class="bg-[#034040] rounded-lg p-6 border border-[#035951]/20">
                  <div class="flex items-center gap-3 mb-4">
                    <div class="w-10 h-10 bg-[#02735E] rounded-lg flex items-center justify-center">
                      <span class="text-xl">🤖</span>
                    </div>
                    <h2 class="text-lg font-semibold text-white">AI Learning Coach Evaluation</h2>
                  </div>

                  <!-- Summary -->
                  <div v-if="evaluation.summary" class="bg-[#022326] rounded-lg p-4 border border-[#035951]/40 mb-4">
                    <p class="text-white text-sm leading-relaxed">{{ evaluation.summary }}</p>
                  </div>

                  <!-- Scores -->
                  <div v-if="evaluation.motivationalScore || evaluation.consistencyScore" class="grid grid-cols-2 gap-3 mb-4">
                    <div class="bg-[#022326] rounded-lg p-3 border border-[#035951]/40">
                      <div class="text-xs text-[#BFBFBF] mb-1">Motivation</div>
                      <div class="flex items-center gap-2">
                        <div class="text-xl font-bold text-[#02735E]">{{ evaluation.motivationalScore }}</div>
                        <div class="text-xs text-[#BFBFBF]">/10</div>
                      </div>
                    </div>
                    <div class="bg-[#022326] rounded-lg p-3 border border-[#035951]/40">
                      <div class="text-xs text-[#BFBFBF] mb-1">Consistency</div>
                      <div class="flex items-center gap-2">
                        <div class="text-xl font-bold text-[#02735E]">{{ evaluation.consistencyScore }}</div>
                        <div class="text-xs text-[#BFBFBF]">/10</div>
                      </div>
                    </div>
                  </div>

                  <!-- Strengths -->
                  <div v-if="evaluation.strengths && evaluation.strengths.length > 0" class="mb-4">
                    <h3 class="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                      <span class="text-green-400">✓</span> Strengths
                    </h3>
                    <div class="bg-[#022326] rounded-lg p-3 border border-[#035951]/40">
                      <ul class="space-y-1.5">
                        <li v-for="(strength, idx) in evaluation.strengths" :key="idx" class="text-sm text-[#BFBFBF] flex items-start gap-2">
                          <span class="text-green-400 mt-0.5">•</span>
                          <span>{{ strength }}</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <!-- Weaknesses -->
                  <div v-if="evaluation.weaknesses && evaluation.weaknesses.length > 0" class="mb-4">
                    <h3 class="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                      <span class="text-orange-400">!</span> Areas for Improvement
                    </h3>
                    <div class="bg-[#022326] rounded-lg p-3 border border-[#035951]/40">
                      <ul class="space-y-1.5">
                        <li v-for="(weakness, idx) in evaluation.weaknesses" :key="idx" class="text-sm text-[#BFBFBF] flex items-start gap-2">
                          <span class="text-orange-400 mt-0.5">•</span>
                          <span>{{ weakness }}</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <!-- Recommendations -->
                  <div v-if="evaluation.recommendations && evaluation.recommendations.length > 0" class="mb-4">
                    <h3 class="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                      <span class="text-blue-400">💡</span> Recommendations
                    </h3>
                    <div class="bg-[#022326] rounded-lg p-3 border border-[#035951]/40">
                      <ul class="space-y-1.5">
                        <li v-for="(rec, idx) in evaluation.recommendations" :key="idx" class="text-sm text-[#BFBFBF] flex items-start gap-2">
                          <span class="text-blue-400 mt-0.5">•</span>
                          <span>{{ rec }}</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <!-- 7-Day Action Plan -->
                  <div v-if="evaluation.next7days && evaluation.next7days.length > 0" class="mb-4">
                    <h3 class="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                      <span class="text-[#02735E]">📅</span> Your 7-Day Action Plan
                    </h3>
                    <div class="bg-[#022326] rounded-lg p-3 border border-[#035951]/40">
                      <ul class="space-y-1.5">
                        <li v-for="(day, idx) in evaluation.next7days" :key="idx" class="text-sm text-[#BFBFBF] flex items-start gap-2">
                          <span class="text-[#02735E] font-semibold mt-0.5 w-12 flex-shrink-0">Day {{ idx + 1 }}:</span>
                          <span>{{ day.replace(/^Day \d+:\s*/i, '') }}</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <!-- Predicted Completion -->
                  <div v-if="evaluation.predictedCompletionDate" class="bg-[#022326] rounded-lg p-3 border border-[#035951]/40">
                    <div class="text-xs text-[#BFBFBF] mb-1">Predicted Completion</div>
                    <div class="text-sm font-semibold text-white">{{ new Date(evaluation.predictedCompletionDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) }}</div>
                  </div>
                </div>

                <!-- Evaluation Error -->
                <div v-if="evaluateError" class="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                  <p class="text-red-400 text-sm">{{ evaluateError }}</p>
                </div>

                <!-- Tasks by Day -->
                <div v-for="(dayTasks, day) in groupedTasks" :key="day" class="space-y-3">
                  <div class="flex items-center gap-3 mb-3">
                    <div class="w-10 h-10 bg-[#02735E] rounded-lg flex items-center justify-center">
                      <span class="text-white font-bold text-sm">{{ day }}</span>
                    </div>
                    <h2 class="text-lg font-semibold text-white">Day {{ day }}</h2>
                    <div class="flex-1 h-px bg-[#035951]/20"></div>
                  </div>

                  <div class="space-y-3">
                    <TaskCard
                      v-for="task in dayTasks"
                      :key="task._id"
                      :task="task"
                      @complete="toggleTask(task)"
                    />
                  </div>
                </div>

                <!-- No Tasks State -->
                <div v-if="totalTasks === 0" class="bg-[#034040] rounded-lg p-12 border border-[#035951]/20 text-center">
                  <div class="text-5xl mb-4">📋</div>
                  <h3 class="text-lg font-semibold text-white mb-2">No Tasks Yet</h3>
                  <p class="text-sm text-[#BFBFBF]">This roadmap doesn't have any tasks assigned yet.</p>
                </div>
              </template>

              <!-- Analytics View -->
              <template v-else-if="activeTab === 'analytics'">
                <!-- Top Metrics -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <!-- Progress Card -->
                  <div class="bg-[#034040] rounded-xl p-6 border border-[#02735E]/30 shadow-lg">
                    <div class="flex items-center justify-between mb-4">
                      <div class="w-12 h-12 bg-gradient-to-br from-[#02735E] to-[#035951] rounded-xl flex items-center justify-center">
                        <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                        </svg>
                      </div>
                    </div>
                    <div class="text-3xl font-bold text-white mb-1">{{ progressPercentage }}%</div>
                    <div class="text-sm text-[#BFBFBF] font-medium">Overall Progress</div>
                  </div>

                  <!-- Tasks Completed Card -->
                  <div class="bg-[#034040] rounded-xl p-6 border border-[#02735E]/30 shadow-lg">
                    <div class="flex items-center justify-between mb-4">
                      <div class="w-12 h-12 bg-gradient-to-br from-[#02735E] to-[#035951] rounded-xl flex items-center justify-center">
                        <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                      </div>
                    </div>
                    <div class="text-3xl font-bold text-white mb-1">{{ completedTasksCount }} / {{ totalTasksCount }}</div>
                    <div class="text-sm text-[#BFBFBF] font-medium">Tasks Completed</div>
                  </div>

                  <!-- Time Remaining Card -->
                  <div class="bg-[#034040] rounded-xl p-6 border border-[#02735E]/30 shadow-lg">
                    <div class="flex items-center justify-between mb-4">
                      <div class="w-12 h-12 bg-gradient-to-br from-[#02735E] to-[#035951] rounded-xl flex items-center justify-center">
                        <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                      </div>
                    </div>
                    <div class="text-3xl font-bold text-white mb-1">{{ estimatedRemainingHours }}</div>
                    <div class="text-sm text-[#BFBFBF] font-medium">Est. Hours Remaining</div>
                  </div>
                </div>

                <!-- Phase Progress -->
                <div v-if="phaseStats.length > 0" class="bg-[#034040] rounded-xl p-6 border border-[#035951]/20 shadow-lg">
                  <h3 class="text-xl font-bold text-white mb-6">Phase Progress</h3>
                  <div class="space-y-4">
                    <div
                      v-for="phase in phaseStats"
                      :key="phase.phaseNumber"
                      class="bg-[#022326] rounded-lg p-4 border border-[#035951]/40"
                    >
                      <div class="flex items-center justify-between mb-3">
                        <div class="flex-1">
                          <h4 class="text-white font-semibold mb-1">Phase {{ phase.phaseNumber }}: {{ phase.title }}</h4>
                          <p class="text-xs text-[#BFBFBF]">Days {{ phase.startDay }} - {{ phase.endDay }} ({{ phase.daysInPhase }} days)</p>
                        </div>
                        <div class="text-right ml-4">
                          <div class="text-xl font-bold text-[#02735E]">{{ phase.percent }}%</div>
                          <div class="text-xs text-[#BFBFBF]">{{ phase.completed }}/{{ phase.total }} tasks</div>
                        </div>
                      </div>
                      <div class="w-full bg-[#022326] rounded-full h-2 overflow-hidden border border-[#035951]/40">
                        <div 
                          class="bg-gradient-to-r from-[#02735E] to-[#035951] h-full rounded-full transition-all duration-500"
                          :style="{ width: phase.percent + '%' }"
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Weekly Completion Sparkline -->
                <div class="bg-[#034040] rounded-xl p-6 border border-[#035951]/20 shadow-lg">
                  <h3 class="text-xl font-bold text-white mb-6">Last 7 Days Activity</h3>
                  <div class="space-y-3">
                    <div 
                      v-for="(count, index) in weeklyCounts" 
                      :key="index"
                      class="flex items-center gap-4"
                    >
                      <div class="w-20 text-sm font-medium text-[#BFBFBF]">{{ getDayLabel(index) }}</div>
                      <div class="flex-1 relative">
                        <div class="w-full bg-[#022326] rounded-full h-8 overflow-hidden border border-[#035951]/40">
                          <div 
                            class="bg-gradient-to-r from-[#02735E] to-[#035951] h-full rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                            :style="{ width: getWeeklyBarWidth(count) + '%' }"
                          >
                            <span v-if="count > 0" class="text-white text-xs font-bold">{{ count }}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- AI Evaluation Preview -->
                <div class="bg-gradient-to-br from-[#034040] to-[#022326] rounded-xl p-6 border-2 border-[#02735E]/30 shadow-xl">
                  <div class="flex items-center gap-3 mb-4">
                    <div class="w-12 h-12 bg-gradient-to-br from-[#02735E] to-[#035951] rounded-xl flex items-center justify-center">
                      <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                      </svg>
                    </div>
                    <h3 class="text-xl font-bold text-white">AI Evaluation</h3>
                  </div>
                  
                  <div v-if="evaluation">
                    <!-- Summary -->
                    <div v-if="evaluation.summary" class="bg-[#022326]/50 rounded-lg p-4 border border-[#035951]/20 mb-3">
                      <p class="text-white text-sm leading-relaxed">{{ evaluation.summary }}</p>
                    </div>

                    <!-- Scores -->
                    <div v-if="evaluation.motivationalScore || evaluation.consistencyScore" class="grid grid-cols-2 gap-3 mb-3">
                      <div class="bg-[#022326]/50 rounded-lg p-3 border border-[#035951]/20">
                        <div class="text-xs text-[#BFBFBF] mb-1">Motivation</div>
                        <div class="text-2xl font-bold text-[#02735E]">{{ evaluation.motivationalScore }}/10</div>
                      </div>
                      <div class="bg-[#022326]/50 rounded-lg p-3 border border-[#035951]/20">
                        <div class="text-xs text-[#BFBFBF] mb-1">Consistency</div>
                        <div class="text-2xl font-bold text-[#02735E]">{{ evaluation.consistencyScore }}/10</div>
                      </div>
                    </div>

                    <!-- Top Recommendations -->
                    <div v-if="evaluation.recommendations && evaluation.recommendations.length > 0" class="bg-[#022326]/50 rounded-lg p-3 border border-[#035951]/20">
                      <div class="text-xs font-semibold text-white mb-2">💡 Top Recommendations</div>
                      <ul class="space-y-1.5">
                        <li v-for="(rec, idx) in evaluation.recommendations.slice(0, 3)" :key="idx" class="text-xs text-[#BFBFBF] flex items-start gap-1.5">
                          <span class="text-[#02735E] mt-0.5">•</span>
                          <span>{{ rec }}</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  
                  <div v-else class="text-center py-8">
                    <p class="text-[#BFBFBF] mb-4">Get personalized AI insights about your learning progress</p>
                    <button
                      @click="evaluateProgress"
                      :disabled="evaluateLoading"
                      class="px-6 py-3 bg-[#02735E] text-white rounded-lg font-semibold hover:bg-[#035951] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      :aria-label="'Run AI evaluation'"
                    >
                      <span v-if="evaluateLoading" class="flex items-center gap-2">
                        <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Evaluating...
                      </span>
                      <span v-else">Run AI Evaluation</span>
                    </button>
                  </div>

                  <div v-if="evaluateError" class="mt-4 bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                    <p class="text-red-400 text-sm">{{ evaluateError }}</p>
                  </div>
                </div>
              </template>
            </template>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { user } from '../store/auth.js'
import axios from 'axios'
import LearnifyLogo from '../components/LearnifyLogo.vue'
import TaskCard from '../components/TaskCard.vue'

const route = useRoute()
const router = useRouter()

const roadmap = ref({})
const tasks = ref([])
const progress = ref(0)
const loading = ref(true)
const error = ref('')
const evaluation = ref(null)
const evaluateLoading = ref(false)
const evaluateError = ref('')
const activeTab = ref('tasks')

const roadmapId = route.params.id

const totalTasks = computed(() => tasks.value.length)
const completedTasks = computed(() => tasks.value.filter(t => t.completed).length)
const progressPercentage = computed(() => progress.value)

// Analytics computed values
const totalTasksCount = computed(() => tasks.value.length)
const completedTasksCount = computed(() => tasks.value.filter(t => t.completed).length)

const estimatedRemainingHours = computed(() => {
  const incompleteTasks = tasks.value.filter(t => !t.completed)
  if (incompleteTasks.length === 0) return '0h'
  
  const totalMinutes = incompleteTasks.reduce((sum, task) => {
    return sum + (task.duration || 0)
  }, 0)
  
  if (totalMinutes === 0) return '—'
  
  const hours = Math.round(totalMinutes / 60 * 10) / 10
  return hours + 'h'
})

const phaseStats = computed(() => {
  if (!roadmap.value.phases || roadmap.value.phases.length === 0) return []
  
  return roadmap.value.phases.map(phase => {
    const phaseTasks = tasks.value.filter(t => t.phaseNumber === phase.phaseNumber)
    const completedInPhase = phaseTasks.filter(t => t.completed).length
    const totalInPhase = phaseTasks.length
    const percent = totalInPhase > 0 ? Math.round((completedInPhase / totalInPhase) * 100) : 0
    const daysInPhase = (phase.endDay || 0) - (phase.startDay || 0) + 1
    
    return {
      phaseNumber: phase.phaseNumber || 0,
      title: phase.title || 'Untitled Phase',
      startDay: phase.startDay || 0,
      endDay: phase.endDay || 0,
      daysInPhase: daysInPhase > 0 ? daysInPhase : 0,
      total: totalInPhase,
      completed: completedInPhase,
      percent
    }
  })
})

const weeklyCounts = computed(() => {
  const counts = [0, 0, 0, 0, 0, 0, 0]
  const today = new Date()
  
  tasks.value.forEach(task => {
    if (!task.completed) return
    
    const completedDate = task.updatedAt ? new Date(task.updatedAt) : null
    if (!completedDate) return
    
    const diffTime = today - completedDate
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays >= 0 && diffDays < 7) {
      counts[6 - diffDays]++
    }
  })
  
  return counts
})

const getDayLabel = (index) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const today = new Date()
  const targetDate = new Date(today)
  targetDate.setDate(today.getDate() - (6 - index))
  return days[targetDate.getDay()]
}

const getWeeklyBarWidth = (count) => {
  const maxCount = Math.max(...weeklyCounts.value, 1)
  return (count / maxCount) * 100
}

const groupedTasks = computed(() => {
  const groups = {}
  tasks.value.forEach(task => {
    if (!groups[task.day]) {
      groups[task.day] = []
    }
    groups[task.day].push(task)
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

const fetchRoadmap = async () => {
  try {
    const token = getToken()
    if (!token) {
      error.value = 'Please log in to view roadmaps'
      loading.value = false
      return
    }

    const headers = { Authorization: `Bearer ${token}` }
    
    const [roadmapRes, tasksRes, progressRes] = await Promise.all([
      axios.get(`http://localhost:5000/api/roadmap/${roadmapId}`, { headers }),
      axios.get(`http://localhost:5000/api/roadmap/${roadmapId}/tasks`, { headers }),
      axios.get(`http://localhost:5000/api/roadmap/${roadmapId}/progress`, { headers })
    ])

    roadmap.value = roadmapRes.data
    tasks.value = tasksRes.data
    progress.value = progressRes.data.progress
    loading.value = false
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to load roadmap'
    loading.value = false
  }
}

const toggleTask = async (task) => {
  try {
    const token = getToken()
    if (!token) return

    const headers = { Authorization: `Bearer ${token}` }
    const response = await axios.post(`http://localhost:5000/api/task/${task._id}/toggle`, {}, { headers })
    
    task.completed = response.data.task.completed
    progress.value = response.data.progress
  } catch (err) {
    console.error('Failed to toggle task', err)
  }
}

// Build comprehensive evaluation payload with full roadmap context
const buildEvaluationPayload = () => {
  return {
    roadmap: {
      title: roadmap.value.title || 'Untitled Roadmap',
      goal: roadmap.value.goal || roadmap.value.title || '',
      skillLevel: roadmap.value.skillLevel || 'Not specified',
      goalType: roadmap.value.goalType || 'General Learning',
      learningStyle: roadmap.value.learningStyle || 'Mixed',
      biggestChallenge: roadmap.value.biggestChallenge || 'Not specified',
      dailyHours: roadmap.value.dailyHours || 0,
      startDate: roadmap.value.startDate || '',
      endDate: roadmap.value.endDate || '',
      totalDays: roadmap.value.totalDays || 0,
      phases: roadmap.value.phases || [],
      progressPercent: progress.value,
      tasks: tasks.value.map(t => ({
        day: t.day,
        title: t.title,
        description: t.description,
        howTo: t.howTo,
        learningOutcome: t.learningOutcome,
        duration: t.duration,
        phaseNumber: t.phaseNumber,
        completed: t.completed
      }))
    },
    todayDate: new Date().toISOString().slice(0, 10)
  }
}

const evaluateProgress = async () => {
  evaluateLoading.value = true
  evaluateError.value = ''
  evaluation.value = null
  
  try {
    const token = getToken()
    if (!token) {
      evaluateError.value = 'Please log in to evaluate progress'
      evaluateLoading.value = false
      return
    }

    // Build full context payload for deep evaluation
    const payload = buildEvaluationPayload()

    const headers = { Authorization: `Bearer ${token}` }
    const response = await axios.post(`http://localhost:5000/api/roadmap/${roadmapId}/evaluate`, payload, { headers })
    
    evaluation.value = response.data.evaluation
    evaluateLoading.value = false
  } catch (err) {
    evaluateError.value = err.response?.data?.message || 'Failed to evaluate progress'
    evaluateLoading.value = false
  }
}

const goBack = () => {
  router.push('/dashboard')
}

onMounted(() => {
  fetchRoadmap()
})
</script>