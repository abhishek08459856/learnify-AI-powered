<template>
  <div class="min-h-screen bg-[#022326] relative overflow-hidden">
    <!-- Subtle Background Elements -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute w-[500px] h-[500px] bg-[#02735E]/2 rounded-full blur-3xl top-0 right-0"></div>
      <div class="absolute w-[400px] h-[400px] bg-[#035951]/2 rounded-full blur-3xl bottom-0 left-0"></div>
    </div>

    <!-- Back to Home Link -->
    <div class="absolute top-6 left-6 z-50">
      <button @click="$router.push('/')" class="flex items-center gap-2 text-[#BFBFBF] hover:text-white transition-all duration-200 group">
        <svg class="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
        </svg>
        <span class="text-sm font-medium">Home</span>
      </button>
    </div>

    <!-- Main Content -->
    <div class="min-h-screen flex items-center justify-center px-6 py-12 relative z-10">
      <div class="w-full max-w-md">
        <!-- Logo/Brand -->
        <div class="text-center mb-10">
          <div class="inline-flex items-center gap-3 mb-8">
            <LearnifyLogo :size="40" />
            <span class="text-3xl font-bold tracking-tight font-['Outfit',sans-serif]" style="background: linear-gradient(135deg, #02735E 0%, #035951 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">Learnify</span>
          </div>
          <h1 class="text-3xl font-bold text-white mb-2">Create Your Account</h1>
          <p class="text-sm text-[#BFBFBF]">Start your personalized learning journey today</p>
        </div>

        <!-- Signup Card - Clean and Focused -->
        <div class="bg-[#034040]/40 backdrop-blur-sm rounded-2xl border border-[#035951]/30 p-8 shadow-2xl">
          <form @submit.prevent="handleSignup" class="space-y-5">
            <!-- Name Input - High Contrast -->
            <div>
              <label for="name" class="block text-sm font-semibold text-white mb-2.5">Full Name</label>
              <input
                id="name"
                v-model="name"
                type="text"
                required
                class="w-full h-12 px-4 rounded-xl bg-[#022326] border border-[#035951]/50 text-white text-base placeholder-[#BFBFBF]/60 focus:border-[#02735E] focus:ring-2 focus:ring-[#02735E]/20 focus:outline-none transition-all duration-200"
                placeholder="John Doe"
              />
            </div>

            <!-- Email Input - High Contrast -->
            <div>
              <label for="email" class="block text-sm font-semibold text-white mb-2.5">Email</label>
              <input
                id="email"
                v-model="email"
                type="email"
                required
                class="w-full h-12 px-4 rounded-xl bg-[#022326] border border-[#035951]/50 text-white text-base placeholder-[#BFBFBF]/60 focus:border-[#02735E] focus:ring-2 focus:ring-[#02735E]/20 focus:outline-none transition-all duration-200"
                placeholder="your.email@example.com"
              />
            </div>

            <!-- Password Input - High Contrast -->
            <div>
              <label for="password" class="block text-sm font-semibold text-white mb-2.5">Password</label>
              <input
                id="password"
                v-model="password"
                type="password"
                required
                class="w-full h-12 px-4 rounded-xl bg-[#022326] border border-[#035951]/50 text-white text-base placeholder-[#BFBFBF]/60 focus:border-[#02735E] focus:ring-2 focus:ring-[#02735E]/20 focus:outline-none transition-all duration-200"
                placeholder="Create a strong password"
              />
            </div>

            <!-- Confirm Password Input - High Contrast -->
            <div>
              <label for="confirmPassword" class="block text-sm font-semibold text-white mb-2.5">Confirm Password</label>
              <input
                id="confirmPassword"
                v-model="confirmPassword"
                type="password"
                required
                class="w-full h-12 px-4 rounded-xl bg-[#022326] border border-[#035951]/50 text-white text-base placeholder-[#BFBFBF]/60 focus:border-[#02735E] focus:ring-2 focus:ring-[#02735E]/20 focus:outline-none transition-all duration-200"
                placeholder="Confirm your password"
              />
            </div>

            <!-- Error Message -->
            <transition name="error">
              <div v-if="error" class="bg-red-500/10 border border-red-500/30 rounded-xl p-3 flex items-start gap-2">
                <svg class="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <p class="text-sm text-red-300 font-medium">{{ error }}</p>
              </div>
            </transition>

            <!-- Create Account Button - Bold and Clear -->
            <button
              type="submit"
              class="w-full h-12 rounded-xl font-bold text-base text-white bg-gradient-to-r from-[#02735E] to-[#035951] hover:from-[#035951] hover:to-[#02735E] transition-all duration-200 shadow-lg shadow-[#02735E]/25 hover:shadow-xl hover:shadow-[#02735E]/30 hover:-translate-y-0.5"
            >
              Create Account
            </button>
          </form>

          <!-- Divider -->
          <div class="relative my-8">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-[#035951]/40"></div>
            </div>
            <div class="relative flex justify-center text-xs">
              <span class="px-4 bg-[#034040]/40 text-[#BFBFBF] font-medium">Already have an account?</span>
            </div>
          </div>

          <!-- Login Link - Clear CTA -->
          <div class="text-center">
            <button 
              @click="goToLogin" 
              class="text-sm text-[#BFBFBF] hover:text-white transition-colors font-medium"
            >
              Sign in instead <span class="text-[#02735E] font-semibold">→</span>
            </button>
          </div>
        </div>

        <!-- Trust Badge -->
        <div class="mt-8 text-center">
          <p class="text-xs text-[#BFBFBF]/60 font-medium">
            🔒 Your data is secure and encrypted
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { signup, error } from '../store/auth.js'
import LearnifyLogo from '../components/LearnifyLogo.vue'

const router = useRouter()
const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')

// Clear error when user starts typing
watch([name, email, password, confirmPassword], () => {
  if (error.value) {
    error.value = ''
  }
})

const handleSignup = () => {
  signup(name.value, email.value, password.value, confirmPassword.value, router)
}

const goToLogin = () => {
  error.value = ''
  router.push('/login')
}
</script>

<style scoped>
/* Error transition */
.error-enter-active {
  animation: errorSlide 0.3s ease-out;
}

.error-leave-active {
  animation: errorSlide 0.2s ease-in reverse;
}

@keyframes errorSlide {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>