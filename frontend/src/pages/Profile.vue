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
              <span class="text-lg">👤</span>
              <span>Profile</span>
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
            <h2 class="text-xl font-semibold text-white">Profile</h2>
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

        <!-- Main Profile Content -->
        <main class="flex-1 p-8 overflow-y-auto">
          <div class="max-w-4xl mx-auto space-y-8">
            <!-- Profile Header -->
            <div class="bg-[#034040] rounded-xl p-8 border border-[#035951]/20">
              <div class="flex items-center gap-6">
                <div class="w-24 h-24 bg-[#02735E] rounded-full flex items-center justify-center text-white text-3xl font-bold">
                  {{ user?.name?.charAt(0)?.toUpperCase() || 'U' }}
                </div>
                <div>
                  <h1 class="text-3xl font-bold text-white mb-2">{{ user?.name || 'User' }}</h1>
                  <p class="text-lg text-[#BFBFBF] mb-4">{{ user?.email || 'user@example.com' }}</p>
                  <div class="flex items-center gap-4">
                    <span class="px-3 py-1 bg-[#02735E] text-white text-sm rounded-full">Premium Member</span>
                    <span class="text-[#BFBFBF] text-sm">Joined {{ new Date().toLocaleDateString() }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Profile Stats -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div class="bg-[#034040] rounded-xl p-6 border border-[#035951]/20">
                <div class="text-center">
                  <div class="text-3xl font-bold text-white mb-2">12</div>
                  <div class="text-[#BFBFBF]">Roadmaps Created</div>
                </div>
              </div>
              <div class="bg-[#034040] rounded-xl p-6 border border-[#035951]/20">
                <div class="text-center">
                  <div class="text-3xl font-bold text-white mb-2">87</div>
                  <div class="text-[#BFBFBF]">Tasks Completed</div>
                </div>
              </div>
              <div class="bg-[#034040] rounded-xl p-6 border border-[#035951]/20">
                <div class="text-center">
                  <div class="text-3xl font-bold text-white mb-2">45</div>
                  <div class="text-[#BFBFBF]">Days Streak</div>
                </div>
              </div>
            </div>

            <!-- Account Settings -->
            <div class="bg-[#034040] rounded-xl p-8 border border-[#035951]/20">
              <h3 class="text-xl font-bold text-white mb-6">Account Settings</h3>
              <div class="space-y-6">
                <div>
                  <label class="block text-sm font-medium text-[#BFBFBF] mb-2">Full Name</label>
                  <input type="text" :value="user?.name || ''" class="w-full px-4 py-3 bg-[#022326] border border-[#035951]/20 rounded-lg text-white focus:border-[#02735E] focus:outline-none">
                </div>
                <div>
                  <label class="block text-sm font-medium text-[#BFBFBF] mb-2">Email</label>
                  <input type="email" :value="user?.email || ''" class="w-full px-4 py-3 bg-[#022326] border border-[#035951]/20 rounded-lg text-white focus:border-[#02735E] focus:outline-none">
                </div>
                <div class="flex gap-4">
                  <button class="px-6 py-3 bg-[#02735E] hover:bg-[#035951] text-white rounded-lg font-medium transition-colors">
                    Save Changes
                  </button>
                  <button class="px-6 py-3 border border-[#035951]/20 text-[#BFBFBF] hover:bg-[#022326] rounded-lg font-medium transition-colors">
                    Cancel
                  </button>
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
import { useAuthStore } from '../store/auth.js'

const authStore = useAuthStore()
const user = authStore.user
</script>

<style scoped>
</style>