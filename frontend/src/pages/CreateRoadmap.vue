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
            <div class="flex items-center gap-3 px-4 py-3 bg-[#02735E] text-white rounded-lg font-medium">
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
            <h2 class="text-xl font-semibold text-white">Create Roadmap</h2>
          </div>

          <div class="flex items-center gap-4">
            <button @click="$router.push('/dashboard')" class="px-4 py-2 border border-[#035951]/20 text-[#BFBFBF] hover:bg-[#034040] rounded-lg font-medium transition-colors">
              Back to Dashboard
            </button>
          </div>
        </header>

        <!-- Main Content -->
        <main class="flex-1 p-8 overflow-y-auto">
          <div class="max-w-3xl mx-auto space-y-6">
            <!-- Page Title -->
            <div>
              <h1 class="text-2xl font-bold text-white mb-1">Generate Your Personalized Roadmap</h1>
              <p class="text-sm text-[#BFBFBF]">Tell us your goal and let AI design your day-by-day journey</p>
            </div>

            <!-- Form Card -->
            <div class="bg-[#034040] rounded-lg p-6 border border-[#035951]/20">
              <form @submit.prevent="generateRoadmap" class="space-y-5">
                <div>
                  <label for="goal" class="block text-sm font-medium text-white mb-2">Learning Goal</label>
                  <input
                    id="goal"
                    v-model="goal"
                    type="text"
                    class="w-full h-11 px-4 rounded-lg bg-[#022326] border border-[#035951]/40 text-white placeholder-[#BFBFBF]/50 focus:border-[#02735E] focus:outline-none transition-colors"
                    placeholder="e.g., Learn Python Programming"
                  />
                  <p v-if="errors.goal" class="text-red-400 text-xs mt-1">{{ errors.goal }}</p>
                </div>

                <div>
                  <label for="description" class="block text-sm font-medium text-white mb-2">Description (Optional)</label>
                  <textarea
                    id="description"
                    v-model="description"
                    rows="3"
                    class="w-full px-4 py-3 rounded-lg bg-[#022326] border border-[#035951]/40 text-white placeholder-[#BFBFBF]/50 focus:border-[#02735E] focus:outline-none transition-colors resize-none"
                    placeholder="Add any specific requirements or focus areas..."
                  ></textarea>
                </div>

                <!-- Learning Preferences Section -->
                <div class="space-y-5 pt-4 border-t border-[#035951]/20">
                  <h3 class="text-base font-semibold text-white mb-3">Learning Preferences</h3>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <!-- Skill Level Dropdown -->
                    <div class="relative">
                      <label class="block text-sm font-medium text-white mb-2">Skill Level</label>
                      <div @click="toggleDropdown('skillLevel')" class="w-full h-11 px-4 rounded-lg bg-[#022326] border border-[#035951]/40 text-white focus:border-[#02735E] transition-colors cursor-pointer flex items-center justify-between">
                        <span :class="skillLevel ? 'text-white' : 'text-[#BFBFBF]/50'">{{ skillLevel || 'Select skill level' }}</span>
                        <svg class="w-5 h-5 text-[#BFBFBF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                      </div>
                      <div v-if="openDropdown === 'skillLevel'" class="absolute z-50 w-full mt-1 bg-[#022326] border border-[#035951]/40 rounded-lg shadow-lg max-h-60 overflow-auto">
                        <div
                          v-for="option in ['Beginner', 'Intermediate', 'Advanced', 'Not Sure']"
                          :key="option"
                          @click="selectOption('skillLevel', option)"
                          class="px-4 py-3 text-white hover:bg-[#02735E] cursor-pointer transition-colors"
                        >
                          {{ option }}
                        </div>
                      </div>
                    </div>

                    <!-- Goal Type Dropdown -->
                    <div class="relative">
                      <label class="block text-sm font-medium text-white mb-2">Goal Type</label>
                      <div @click="toggleDropdown('goalType')" class="w-full h-11 px-4 rounded-lg bg-[#022326] border border-[#035951]/40 text-white focus:border-[#02735E] transition-colors cursor-pointer flex items-center justify-between">
                        <span :class="goalType ? 'text-white' : 'text-[#BFBFBF]/50'">{{ goalType || 'Select goal type' }}</span>
                        <svg class="w-5 h-5 text-[#BFBFBF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                      </div>
                      <div v-if="openDropdown === 'goalType'" class="absolute z-50 w-full mt-1 bg-[#022326] border border-[#035951]/40 rounded-lg shadow-lg max-h-60 overflow-auto">
                        <div
                          v-for="option in ['Learn a new skill', 'Build a project', 'Prepare for exam', 'Improve existing skill', 'Career transition', 'Certification preparation']"
                          :key="option"
                          @click="selectOption('goalType', option)"
                          class="px-4 py-3 text-white hover:bg-[#02735E] cursor-pointer transition-colors"
                        >
                          {{ option }}
                        </div>
                      </div>
                    </div>

                    <!-- Learning Style Dropdown -->
                    <div class="relative">
                      <label class="block text-sm font-medium text-white mb-2">Learning Style</label>
                      <div @click="toggleDropdown('learningStyle')" class="w-full h-11 px-4 rounded-lg bg-[#022326] border border-[#035951]/40 text-white focus:border-[#02735E] transition-colors cursor-pointer flex items-center justify-between">
                        <span :class="learningStyle ? 'text-white' : 'text-[#BFBFBF]/50'">{{ learningStyle || 'Select learning style' }}</span>
                        <svg class="w-5 h-5 text-[#BFBFBF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                      </div>
                      <div v-if="openDropdown === 'learningStyle'" class="absolute z-50 w-full mt-1 bg-[#022326] border border-[#035951]/40 rounded-lg shadow-lg max-h-60 overflow-auto">
                        <div
                          v-for="option in ['Hands-on / Project-based', 'Theory-first', 'Mixed', 'Fast-paced', 'Slow & steady']"
                          :key="option"
                          @click="selectOption('learningStyle', option)"
                          class="px-4 py-3 text-white hover:bg-[#02735E] cursor-pointer transition-colors"
                        >
                          {{ option }}
                        </div>
                      </div>
                    </div>

                    <!-- Biggest Challenge Dropdown -->
                    <div class="relative">
                      <label class="block text-sm font-medium text-white mb-2">Biggest Challenge</label>
                      <div @click="toggleDropdown('biggestChallenge')" class="w-full h-11 px-4 rounded-lg bg-[#022326] border border-[#035951]/40 text-white focus:border-[#02735E] transition-colors cursor-pointer flex items-center justify-between">
                        <span :class="biggestChallenge ? 'text-white' : 'text-[#BFBFBF]/50'">{{ biggestChallenge || 'Select challenge' }}</span>
                        <svg class="w-5 h-5 text-[#BFBFBF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                      </div>
                      <div v-if="openDropdown === 'biggestChallenge'" class="absolute z-50 w-full mt-1 bg-[#022326] border border-[#035951]/40 rounded-lg shadow-lg max-h-60 overflow-auto">
                        <div
                          v-for="option in ['Staying consistent', 'Understanding concepts', 'Practice difficulty', 'Lack of time', 'Staying motivated']"
                          :key="option"
                          @click="selectOption('biggestChallenge', option)"
                          class="px-4 py-3 text-white hover:bg-[#02735E] cursor-pointer transition-colors"
                        >
                          {{ option }}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Time Planning Section -->
                <div class="space-y-5 pt-4 border-t border-[#035951]/20">
                  <h3 class="text-base font-semibold text-white mb-3">Time Planning</h3>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label for="startDate" class="block text-sm font-medium text-white mb-2">Start Date</label>
                      <input
                        id="startDate"
                        v-model="startDate"
                        type="date"
                        class="w-full h-11 px-4 rounded-lg bg-[#022326] border border-[#035951]/40 text-white focus:border-[#02735E] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label for="endDate" class="block text-sm font-medium text-white mb-2">End Date</label>
                      <input
                        id="endDate"
                        v-model="endDate"
                        type="date"
                        class="w-full h-11 px-4 rounded-lg bg-[#022326] border border-[#035951]/40 text-white focus:border-[#02735E] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label for="dailyHours" class="block text-sm font-medium text-white mb-2">Daily Hours</label>
                      <input
                        id="dailyHours"
                        v-model.number="dailyHours"
                        type="number"
                        min="1"
                        max="24"
                        class="w-full h-11 px-4 rounded-lg bg-[#022326] border border-[#035951]/40 text-white placeholder-[#BFBFBF]/50 focus:border-[#02735E] focus:outline-none transition-colors"
                        placeholder="e.g., 2"
                      />
                      <p v-if="errors.dailyHours" class="text-red-400 text-xs mt-1">{{ errors.dailyHours }}</p>
                    </div>

                    <div>
                      <label for="totalDays" class="block text-sm font-medium text-white mb-2">
                        Total Days
                        <span class="text-[#BFBFBF]/70 text-xs font-normal ml-1">(Auto-calculated from dates)</span>
                      </label>
                      <input
                        id="totalDays"
                        v-model.number="totalDays"
                        type="number"
                        min="1"
                        :disabled="startDate && endDate"
                        class="w-full h-11 px-4 rounded-lg bg-[#022326] border border-[#035951]/40 text-white placeholder-[#BFBFBF]/50 focus:border-[#02735E] focus:outline-none transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                        placeholder="e.g., 30"
                      />
                      <p v-if="errors.totalDays" class="text-red-400 text-xs mt-1">{{ errors.totalDays }}</p>
                    </div>
                  </div>
                </div>

                <!-- Additional Notes Section -->
                <div class="space-y-3 pt-4 border-t border-[#035951]/20">
                  <div>
                    <label for="additionalNotes" class="block text-sm font-medium text-white mb-2">Additional Notes (Optional)</label>
                    <textarea
                      id="additionalNotes"
                      v-model="additionalNotes"
                      rows="3"
                      class="w-full px-4 py-3 rounded-lg bg-[#022326] border border-[#035951]/40 text-white placeholder-[#BFBFBF]/50 focus:border-[#02735E] focus:outline-none transition-colors resize-none"
                      placeholder="Any other preferences, constraints, or specific requirements..."
                    ></textarea>
                  </div>
                </div>

                <button
                  type="submit"
                  :disabled="loading"
                  class="w-full px-6 py-3 rounded-lg font-medium text-white bg-[#02735E] hover:bg-[#035951] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span v-if="!loading">Generate Roadmap</span>
                  <span v-else class="flex items-center justify-center gap-2">
                    <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Generating...
                  </span>
                </button>
              </form>

              <p v-if="error" class="text-red-400 text-xs mt-4 bg-red-500/10 py-2 px-3 rounded-lg border border-red-500/20">{{ error }}</p>
            </div>

            <!-- Generated Roadmap Preview 2.0 -->
            <div v-if="roadmapData.length > 0" class="space-y-6">
              <!-- Summary Card -->
              <div class="bg-gradient-to-br from-[#034040] to-[#022326] rounded-xl p-8 border-2 border-[#02735E]/30 shadow-xl">
                <div class="flex items-start justify-between mb-6">
                  <div>
                    <h2 class="text-2xl font-bold text-white mb-2">{{ goal }} Roadmap</h2>
                    <p class="text-[#BFBFBF] text-sm">Your personalized learning journey</p>
                  </div>
                  <div class="bg-[#02735E] text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-lg">
                    {{ roadmapData.length }} Tasks
                  </div>
                </div>

                <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div class="bg-[#022326]/50 rounded-lg p-4 border border-[#035951]/20">
                    <div class="flex items-center gap-2 mb-2">
                      <svg class="w-5 h-5 text-[#02735E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                      </svg>
                      <span class="text-xs text-[#BFBFBF] font-medium">Duration</span>
                    </div>
                    <p class="text-white font-bold text-lg">{{ totalDays }} Days</p>
                  </div>

                  <div class="bg-[#022326]/50 rounded-lg p-4 border border-[#035951]/20">
                    <div class="flex items-center gap-2 mb-2">
                      <svg class="w-5 h-5 text-[#02735E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                      <span class="text-xs text-[#BFBFBF] font-medium">Daily Time</span>
                    </div>
                    <p class="text-white font-bold text-lg">{{ dailyHours }}h/day</p>
                  </div>

                  <div v-if="skillLevel" class="bg-[#022326]/50 rounded-lg p-4 border border-[#035951]/20">
                    <div class="flex items-center gap-2 mb-2">
                      <svg class="w-5 h-5 text-[#02735E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                      </svg>
                      <span class="text-xs text-[#BFBFBF] font-medium">Level</span>
                    </div>
                    <p class="text-white font-bold text-base">{{ skillLevel }}</p>
                  </div>

                  <div v-if="learningStyle" class="bg-[#022326]/50 rounded-lg p-4 border border-[#035951]/20">
                    <div class="flex items-center gap-2 mb-2">
                      <svg class="w-5 h-5 text-[#02735E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                      </svg>
                      <span class="text-xs text-[#BFBFBF] font-medium">Style</span>
                    </div>
                    <p class="text-white font-bold text-xs">{{ learningStyle }}</p>
                  </div>

                  <div v-if="goalType" class="bg-[#022326]/50 rounded-lg p-4 border border-[#035951]/20">
                    <div class="flex items-center gap-2 mb-2">
                      <svg class="w-5 h-5 text-[#02735E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                      </svg>
                      <span class="text-xs text-[#BFBFBF] font-medium">Goal</span>
                    </div>
                    <p class="text-white font-bold text-xs">{{ goalType }}</p>
                  </div>

                  <div v-if="startDate && endDate" class="bg-[#022326]/50 rounded-lg p-4 border border-[#035951]/20">
                    <div class="flex items-center gap-2 mb-2">
                      <svg class="w-5 h-5 text-[#02735E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                      </svg>
                      <span class="text-xs text-[#BFBFBF] font-medium">Timeline</span>
                    </div>
                    <p class="text-white font-bold text-xs">{{ new Date(startDate).toLocaleDateString() }} → {{ new Date(endDate).toLocaleDateString() }}</p>
                  </div>
                </div>
              </div>

              <!-- Daily Task Accordion -->
              <div class="bg-[#034040] rounded-xl p-6 border border-[#035951]/20">
                <div class="flex items-center justify-between mb-6">
                  <h3 class="text-xl font-bold text-white">Day-by-Day Learning Plan</h3>
                  <p class="text-sm text-[#BFBFBF]">Click any day to expand details</p>
                </div>

                <div class="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                  <div
                    v-for="task in roadmapData"
                    :key="task.day"
                    class="bg-[#022326] rounded-lg border border-[#035951]/40 overflow-hidden transition-all hover:border-[#02735E]/60"
                  >
                    <!-- Collapsed Header -->
                    <div
                      @click="toggleTaskAccordion(task.day)"
                      class="flex items-center justify-between p-4 cursor-pointer hover:bg-[#034040]/30 transition-colors"
                    >
                      <div class="flex items-center gap-4 flex-1">
                        <div class="flex items-center justify-center w-12 h-12 rounded-lg bg-[#02735E]/20 border border-[#02735E]/40">
                          <span class="text-[#02735E] font-bold text-sm">Day {{ task.day }}</span>
                        </div>
                        <div class="flex-1">
                          <h4 class="text-white font-semibold text-sm mb-1">{{ task.title }}</h4>
                          <div class="flex items-center gap-3 text-xs text-[#BFBFBF]">
                            <span class="flex items-center gap-1">
                              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                              </svg>
                              {{ task.duration }} min
                            </span>
                          </div>
                        </div>
                      </div>
                      <svg
                        class="w-5 h-5 text-[#BFBFBF] transition-transform duration-200"
                        :class="{ 'rotate-180': expandedTaskDay === task.day }"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                      </svg>
                    </div>

                    <!-- Expanded Content -->
                    <div
                      v-if="expandedTaskDay === task.day"
                      class="px-4 pb-4 space-y-4 border-t border-[#035951]/20 pt-4 animate-fadeIn"
                    >
                      <div v-if="task.description">
                        <h5 class="text-xs font-semibold text-[#02735E] uppercase tracking-wide mb-2">Description</h5>
                        <p class="text-sm text-[#BFBFBF] leading-relaxed">{{ task.description }}</p>
                      </div>

                      <div v-if="task.howTo">
                        <h5 class="text-xs font-semibold text-[#02735E] uppercase tracking-wide mb-2">How To Complete</h5>
                        <p class="text-sm text-[#BFBFBF] leading-relaxed">{{ task.howTo }}</p>
                      </div>

                      <div v-if="task.learningOutcome || task.learningOutcomes">
                        <h5 class="text-xs font-semibold text-[#02735E] uppercase tracking-wide mb-2">Learning Outcome</h5>
                        <p class="text-sm text-[#BFBFBF] leading-relaxed">{{ task.learningOutcome || task.learningOutcomes }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Sticky Save Button -->
              <div class="sticky bottom-0 left-0 right-0 bg-gradient-to-t from-[#022326] via-[#022326]/95 to-transparent pt-6 pb-4">
                <button
                  @click="saveRoadmap"
                  :disabled="saving"
                  class="w-full px-6 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-[#02735E] to-[#035951] hover:shadow-[0_0_20px_rgba(2,115,94,0.5)] transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span v-if="!saving" class="flex items-center justify-center gap-2">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    Save Roadmap
                  </span>
                  <span v-else class="flex items-center justify-center gap-2">
                    <div class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Saving...
                  </span>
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
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { user } from '../store/auth'
import axios from 'axios'
import LearnifyLogo from '../components/LearnifyLogo.vue'
import TaskCard from '../components/TaskCard.vue'

const router = useRouter()

const goal = ref('')
const description = ref('')
const dailyHours = ref(null)
const totalDays = ref(null)
const roadmapData = ref([])
const loading = ref(false)
const saving = ref(false)
const error = ref('')
const errors = ref({})

// New form fields
const skillLevel = ref('')
const goalType = ref('')
const learningStyle = ref('')
const biggestChallenge = ref('')
const startDate = ref('')
const endDate = ref('')
const additionalNotes = ref('')

// Dropdown state
const openDropdown = ref(null)

// Accordion state for preview
const expandedTaskDay = ref(null)

const toggleTaskAccordion = (day) => {
  expandedTaskDay.value = expandedTaskDay.value === day ? null : day
}

// Watch for changes in start and end dates to calculate total days
watch([startDate, endDate], ([start, end]) => {
  if (start && end) {
    const startDateTime = new Date(start)
    const endDateTime = new Date(end)
    
    if (endDateTime >= startDateTime) {
      const diffTime = Math.abs(endDateTime - startDateTime)
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1 // +1 to include both start and end days
      totalDays.value = diffDays
    }
  }
})

const toggleDropdown = (dropdownName) => {
  openDropdown.value = openDropdown.value === dropdownName ? null : dropdownName
}

const selectOption = (field, value) => {
  if (field === 'skillLevel') skillLevel.value = value
  else if (field === 'goalType') goalType.value = value
  else if (field === 'learningStyle') learningStyle.value = value
  else if (field === 'biggestChallenge') biggestChallenge.value = value
  openDropdown.value = null
}

const getToken = () => {
  const authData = localStorage.getItem('learnify_auth')
  if (authData) {
    return JSON.parse(authData).token
  }
  return null
}

const generateRoadmap = async () => {
  errors.value = {}
  error.value = ''
  
  if (!goal.value) {
    errors.value.goal = 'Goal is required'
    return
  }
  if (!dailyHours.value || dailyHours.value < 1) {
    errors.value.dailyHours = 'Daily hours must be at least 1'
    return
  }
  if (!totalDays.value || totalDays.value < 1) {
    errors.value.totalDays = 'Total days must be at least 1'
    return
  }

  loading.value = true

  try {
    const token = getToken()
    const response = await axios.post(
      'http://localhost:5000/api/roadmap/generate',
      {
        goal: goal.value,
        description: description.value,
        dailyHours: dailyHours.value,
        totalDays: totalDays.value,
        skillLevel: skillLevel.value,
        goalType: goalType.value,
        learningStyle: learningStyle.value,
        biggestChallenge: biggestChallenge.value,
        startDate: startDate.value,
        endDate: endDate.value,
        additionalNotes: additionalNotes.value
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )
    roadmapData.value = response.data.roadmap
  } catch (err) {
    console.error('Generate roadmap error:', err)
    console.error('Error response:', err.response)
    error.value = err.response?.data?.message || err.message || 'Failed to generate roadmap'
  } finally {
    loading.value = false
  }
}

const saveRoadmap = async () => {
  saving.value = true
  error.value = ''

  try {
    const token = getToken()
    const response = await axios.post(
      'http://localhost:5000/api/roadmap/save',
      {
        title: goal.value,
        description: description.value,
        totalDays: totalDays.value,
        dailyHours: dailyHours.value,
        tasks: roadmapData.value
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )
    router.push(`/roadmap/${response.data.roadmapId}`)
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to save roadmap'
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
/* Scrollbar styling for dropdown */
.overflow-auto::-webkit-scrollbar {
  width: 6px;
}

.overflow-auto::-webkit-scrollbar-track {
  background: #022326;
}

.overflow-auto::-webkit-scrollbar-thumb {
  background: #02735E;
  border-radius: 3px;
}

.overflow-auto::-webkit-scrollbar-thumb:hover {
  background: #035951;
}

/* Fade in animation */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.3s ease-out;
}
</style>