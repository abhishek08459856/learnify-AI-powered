<template>
  <div class="min-h-screen bg-[#022326] font-['Inter',sans-serif]">
    <!-- Navbar -->
    <nav class="bg-[#022326] border-b border-[#034040] h-16 fixed top-0 left-0 right-0 z-50 backdrop-blur-sm">
      <div class="max-w-6xl mx-auto px-6 h-full flex justify-between items-center">
        <div class="flex items-center gap-3">
          <LearnifyLogo :size="32" />
          <span class="text-2xl font-bold tracking-tight font-['Outfit',sans-serif]" style="background: linear-gradient(135deg, #02735E 0%, #035951 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">Learnify</span>
        </div>
        <div class="flex gap-4 items-center">
          <button @click="$router.push('/login')" class="text-[#BFBFBF] hover:text-white text-sm font-medium transition-colors px-3">
            Login
          </button>
          <button @click="$router.push('/signup')" class="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-[#02735E] hover:bg-[#035951] transition-colors">
            Get Started Free
          </button>
        </div>
      </div>
    </nav>
    <div class="h-16"></div>

    <!-- Hero Section -->
    <section class="py-20 px-6">
      <div class="max-w-6xl mx-auto text-center">
        <!-- Main Headline -->
        <h1 class="text-4xl md:text-5xl font-bold text-white leading-tight mb-6 font-['Outfit',sans-serif] tracking-tight animate-fadeInUp">
          Learn Smarter with
          <span class="block text-[#02735E]">AI-Powered Roadmaps</span>
        </h1>

        <!-- Description -->
        <p class="text-xl text-[#BFBFBF] leading-relaxed mb-8 max-w-3xl mx-auto font-light animate-fadeInUp" style="animation-delay: 0.2s;">
          Get personalized learning paths, track your progress, and achieve your goals with our intelligent learning platform.
        </p>

        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fadeInUp" style="animation-delay: 0.4s;">
          <button @click="$router.push('/signup')" class="px-8 py-4 rounded-lg font-semibold text-lg text-white bg-[#02735E] hover:bg-[#035951] transition-all hover:scale-105">
            Create Your Roadmap
          </button>
          <button @click="$router.push('/login')" class="px-8 py-4 rounded-lg border-2 border-[#034040] text-white font-semibold text-lg hover:bg-[#034040] transition-all hover:scale-105">
            Sign In
          </button>
        </div>

        <!-- Simple Stats -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto mb-16">
          <div class="text-center scroll-animate opacity-0">
            <div class="text-3xl font-bold text-white mb-2">AI-Powered</div>
            <div class="text-[#BFBFBF]">Personalized Learning</div>
          </div>
          <div class="text-center scroll-animate opacity-0" style="transition-delay: 0.1s;">
            <div class="text-3xl font-bold text-white mb-2">tasks/day</div>
            <div class="text-[#BFBFBF]">Daily Tasks</div>
          </div>
          <div class="text-center scroll-animate opacity-0" style="transition-delay: 0.2s;">
            <div class="text-3xl font-bold text-white mb-2">Free</div>
            <div class="text-[#BFBFBF]">To Start</div>
          </div>
        </div>

        <!-- Features -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
          <div class="bg-[#034040]/30 rounded-lg p-4 border border-[#035951]/10 hover:border-[#02735E]/30 transition-all hover:scale-105 scroll-animate opacity-0">
            <div class="w-10 h-10 bg-[#02735E]/20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <span class="text-xl">⚡</span>
            </div>
            <h3 class="text-base font-semibold text-white mb-2">Smart Planning</h3>
            <p class="text-sm text-[#BFBFBF]">AI creates step-by-step plans tailored to your goals</p>
          </div>
          <div class="bg-[#034040]/30 rounded-lg p-4 border border-[#035951]/10 hover:border-[#02735E]/30 transition-all hover:scale-105 scroll-animate opacity-0" style="transition-delay: 0.1s;">
            <div class="w-10 h-10 bg-[#02735E]/20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <span class="text-xl">📊</span>
            </div>
            <h3 class="text-base font-semibold text-white mb-2">Track Progress</h3>
            <p class="text-sm text-[#BFBFBF]">See your growth with detailed analytics</p>
          </div>
          <div class="bg-[#034040]/30 rounded-lg p-4 border border-[#035951]/10 hover:border-[#02735E]/30 transition-all hover:scale-105 scroll-animate opacity-0" style="transition-delay: 0.2s;">
            <div class="w-10 h-10 bg-[#02735E]/20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <span class="text-xl">🎯</span>
            </div>
            <h3 class="text-base font-semibold text-white mb-2">Stay Consistent</h3>
            <p class="text-sm text-[#BFBFBF]">Daily tasks keep you on track without burnout</p>
          </div>
        </div>

        <!-- Trust Signals -->
        <div class="flex items-center justify-center gap-8 text-sm text-[#BFBFBF]">
          <div class="flex items-center gap-2">
            <span class="text-[#02735E]">✓</span>
            <span>No credit card required</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-[#02735E]">✓</span>
            <span>Start in 60 seconds</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Value Statement Section -->
    <section class="py-12 px-6 bg-[#034040]/30">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-2xl md:text-3xl font-bold text-white mb-4 font-['Outfit',sans-serif] tracking-tight leading-snug">
          Stop wasting time figuring out WHAT to learn — Learnify shows you HOW to learn.
        </h2>
      </div>
    </section>

    <!-- Problem Section -->
    <section class="py-16 px-6">
      <div class="max-w-4xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-2xl md:text-3xl font-bold text-white mb-4 font-['Outfit',sans-serif] tracking-tight">Learning a new skill is overwhelming.</h2>
          <p class="text-lg text-[#BFBFBF] max-w-2xl mx-auto font-light">
            You don't know where to start, which resources to trust, and what to learn next.
          </p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
          <div class="flex items-start gap-3 bg-[#034040]/20 p-4 rounded-lg">
            <span class="text-red-400 text-lg">✗</span>
            <div>
              <p class="text-white font-medium">Too many courses</p>
              <p class="text-sm text-[#BFBFBF]">Endless options, no clear path</p>
            </div>
          </div>
          <div class="flex items-start gap-3 bg-[#034040]/20 p-4 rounded-lg">
            <span class="text-red-400 text-lg">✗</span>
            <div>
              <p class="text-white font-medium">No structure</p>
              <p class="text-sm text-[#BFBFBF]">Random learning without direction</p>
            </div>
          </div>
          <div class="flex items-start gap-3 bg-[#034040]/20 p-4 rounded-lg">
            <span class="text-red-400 text-lg">✗</span>
            <div>
              <p class="text-white font-medium">No consistency</p>
              <p class="text-sm text-[#BFBFBF]">Start strong, lose motivation fast</p>
            </div>
          </div>
          <div class="flex items-start gap-3 bg-[#034040]/20 p-4 rounded-lg">
            <span class="text-red-400 text-lg">✗</span>
            <div>
              <p class="text-white font-medium">Don't know the next step</p>
              <p class="text-sm text-[#BFBFBF]">Stuck and confused constantly</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Solution Section -->
    <section class="py-16 px-6 bg-[#034040]/30">
      <div class="max-w-5xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-2xl md:text-3xl font-bold text-white mb-3 font-['Outfit',sans-serif] tracking-tight">How Learnify Works</h2>
          <p class="text-[#BFBFBF] font-light">Three simple steps to start learning smarter</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center scroll-animate opacity-0">
            <div class="w-16 h-16 bg-[#02735E] rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-white font-['Outfit',sans-serif] number-circle" style="animation-delay: 0s;">1</div>
            <h3 class="text-lg font-semibold text-white mb-2 font-['Outfit',sans-serif]">Tell your goal</h3>
            <p class="text-sm text-[#BFBFBF] font-light">Choose what you want to learn — AI understands your level.</p>
          </div>
          <div class="text-center scroll-animate opacity-0" style="transition-delay: 0.2s;">
            <div class="w-16 h-16 bg-[#02735E] rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-white font-['Outfit',sans-serif] number-circle" style="animation-delay: 0.2s;">2</div>
            <h3 class="text-lg font-semibold text-white mb-2 font-['Outfit',sans-serif]">Get a daily learning roadmap</h3>
            <p class="text-sm text-[#BFBFBF] font-light">A clear step-by-step plan broken into bite-sized tasks.</p>
          </div>
          <div class="text-center scroll-animate opacity-0" style="transition-delay: 0.4s;">
            <div class="w-16 h-16 bg-[#02735E] rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-white font-['Outfit',sans-serif] number-circle" style="animation-delay: 0.4s;">3</div>
            <h3 class="text-lg font-semibold text-white mb-2 font-['Outfit',sans-serif]">Stay consistent with tracking</h3>
            <p class="text-sm text-[#BFBFBF] font-light">Progress bars, streaks, and reminders keep you motivated.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Features Section -->
    <section class="py-16 px-6">
      <div class="max-w-5xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-2xl md:text-3xl font-bold text-white mb-3 font-['Outfit',sans-serif] tracking-tight">Everything You Need to Succeed</h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-[#034040]/30 rounded-lg p-6 border border-[#035951]/20 hover:border-[#02735E]/50 transition-all hover:scale-105 scroll-animate opacity-0">
            <div class="w-12 h-12 bg-[#02735E]/20 rounded-lg flex items-center justify-center mb-4">
              <span class="text-2xl">🗺️</span>
            </div>
            <h3 class="text-lg font-semibold text-white mb-2">Personalized Learning Path</h3>
            <p class="text-sm text-[#BFBFBF]">A custom roadmap made just for your goal and schedule.</p>
          </div>
          <div class="bg-[#034040]/30 rounded-lg p-6 border border-[#035951]/20 hover:border-[#02735E]/50 transition-all hover:scale-105 scroll-animate opacity-0" style="transition-delay: 0.1s;">
            <div class="w-12 h-12 bg-[#02735E]/20 rounded-lg flex items-center justify-center mb-4">
              <span class="text-2xl">📝</span>
            </div>
            <h3 class="text-lg font-semibold text-white mb-2">Daily Bite-Sized Tasks</h3>
            <p class="text-sm text-[#BFBFBF]">Spend 15–30 minutes a day and move forward fast.</p>
          </div>
          <div class="bg-[#034040]/30 rounded-lg p-6 border border-[#035951]/20 hover:border-[#02735E]/50 transition-all hover:scale-105 scroll-animate opacity-0" style="transition-delay: 0.2s;">
            <div class="w-12 h-12 bg-[#02735E]/20 rounded-lg flex items-center justify-center mb-4">
              <span class="text-2xl">📈</span>
            </div>
            <h3 class="text-lg font-semibold text-white mb-2">Progress Tracking</h3>
            <p class="text-sm text-[#BFBFBF]">Stay motivated with real-time progress and streaks.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Social Proof Section -->
    <section class="py-12 px-6 bg-[#034040]/30">
      <div class="max-w-4xl mx-auto text-center">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p class="text-[#02735E] font-semibold mb-1">✓ Trusted by learners</p>
            <p class="text-sm text-[#BFBFBF]">Students, developers, creators, and self-learners</p>
          </div>
          <div>
            <p class="text-[#02735E] font-semibold mb-1">✓ 30+ skills supported</p>
            <p class="text-sm text-[#BFBFBF]">From coding to design to languages</p>
          </div>
          <div>
            <p class="text-[#02735E] font-semibold mb-1">✓ Less than 1 minute</p>
            <p class="text-sm text-[#BFBFBF]">To create your first roadmap</p>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-16 px-6">
      <div class="max-w-3xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-2xl md:text-3xl font-bold text-white mb-3 font-['Outfit',sans-serif] tracking-tight">Frequently Asked Questions</h2>
        </div>
        <div class="space-y-4">
          <div class="bg-[#034040]/30 rounded-lg p-5 border border-[#035951]/20">
            <h3 class="text-white font-semibold mb-2 font-['Outfit',sans-serif]">How accurate is the AI?</h3>
            <p class="text-sm text-[#BFBFBF] font-light">Our AI analyzes your goals and creates personalized roadmaps based on proven learning paths and industry standards.</p>
          </div>
          <div class="bg-[#034040]/30 rounded-lg p-5 border border-[#035951]/20">
            <h3 class="text-white font-semibold mb-2 font-['Outfit',sans-serif]">Is it free to start?</h3>
            <p class="text-sm text-[#BFBFBF] font-light">Yes! You can create your first roadmap and start learning completely free. No credit card required.</p>
          </div>
          <div class="bg-[#034040]/30 rounded-lg p-5 border border-[#035951]/20">
            <h3 class="text-white font-semibold mb-2 font-['Outfit',sans-serif]">Can I change my roadmap later?</h3>
            <p class="text-sm text-[#BFBFBF] font-light">Absolutely. Your roadmap is flexible and can be adjusted anytime based on your progress and changing goals.</p>
          </div>
          <div class="bg-[#034040]/30 rounded-lg p-5 border border-[#035951]/20">
            <h3 class="text-white font-semibold mb-2 font-['Outfit',sans-serif]">Does it support any skill?</h3>
            <p class="text-sm text-[#BFBFBF] font-light">Yes! From programming and design to languages and business skills—Learnify creates roadmaps for any learning goal.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Final CTA Section -->
    <section class="py-16 px-6 bg-[#034040]/30">
      <div class="max-w-3xl mx-auto text-center">
        <h2 class="text-2xl md:text-4xl font-bold text-white mb-4 font-['Outfit',sans-serif] tracking-tight leading-tight">Start learning smarter today — it's free.</h2>
        <p class="text-lg text-[#BFBFBF] mb-8 font-light">Join thousands of learners achieving their goals with personalized roadmaps.</p>
        <button @click="$router.push('/signup')" class="px-10 py-4 rounded-lg font-semibold text-lg text-white bg-[#02735E] hover:bg-[#035951] transition-all duration-300 hover:scale-105 shadow-lg">
          Create Your Roadmap
        </button>
        <p class="text-sm text-[#BFBFBF] mt-4">No credit card required • Start in 60 seconds</p>
      </div>
    </section>

    <!-- Footer -->
    <footer class="py-12 px-6 bg-[#022326] border-t border-[#035951]/20">
      <div class="max-w-6xl mx-auto">
        <div class="text-center space-y-6">
          <div class="flex items-center justify-center gap-2">
            <div class="w-8 h-8 rounded-lg bg-[#02735E] flex items-center justify-center text-xl">
              🎯
            </div>
            <span class="text-xl font-bold text-white font-['Outfit',sans-serif]">Learnify</span>
          </div>
          <p class="text-sm text-[#BFBFBF]/70 font-light">&copy; 2025 Learnify. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { isLoggedIn, logout } from '../store/auth.js'
import LearnifyLogo from '../components/LearnifyLogo.vue'
import { onMounted, onUnmounted } from 'vue'

const router = useRouter()

const handleLogout = () => {
  logout(router)
}

const handleScroll = () => {
  const elements = document.querySelectorAll('.scroll-animate')
  
  elements.forEach(element => {
    const rect = element.getBoundingClientRect()
    const isVisible = rect.top < window.innerHeight - 100
    
    if (isVisible) {
      element.classList.add('visible')
    }
  })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  handleScroll() // Check initial state
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap');

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.animate-fadeInUp {
  animation: fadeInUp 0.8s ease-out forwards;
  opacity: 0;
}

.scroll-animate {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.scroll-animate.visible {
  opacity: 1;
  transform: translateY(0);
}

.number-circle {
  animation: scaleIn 0.6s ease-out forwards;
  transform: scale(0);
}

.scroll-animate.visible .number-circle {
  animation: scaleIn 0.6s ease-out forwards;
}
</style>