<template>
  <div class="bg-[#034040] rounded-lg border border-[#035951]/20 overflow-hidden transition-all hover:border-[#02735E]/50">
    <!-- Collapsed View (Always Visible) -->
    <div 
      class="p-4 flex items-center justify-between transition-colors"
    >
      <!-- Checkbox -->
      <label class="flex items-center cursor-pointer flex-shrink-0">
        <input 
          type="checkbox" 
          :checked="task.completed"
          @change="$emit('complete', task._id)"
          class="w-5 h-5 text-[#02735E] bg-[#022326] border-2 border-[#035951] rounded focus:ring-2 focus:ring-[#02735E] cursor-pointer"
        />
      </label>

      <!-- Task Info -->
      <div 
        @click="toggleExpanded"
        class="flex-1 flex items-center gap-4 ml-4 cursor-pointer hover:bg-[#034040]/80 transition-colors rounded px-2 py-1"
      >
        <div class="flex-1 min-w-0">
          <h3 
            class="font-semibold text-base mb-1 truncate"
            :class="task.completed ? 'text-[#BFBFBF] line-through' : 'text-white'"
          >
            {{ task.title }}
          </h3>
          <div class="flex items-center gap-3 text-sm text-[#BFBFBF]">
            <span class="flex items-center gap-1">
              <span>⏱️</span>
              <span>{{ task.duration }} min</span>
            </span>
            <span v-if="task.completed" class="flex items-center gap-1 text-[#02735E]">
              <span>✓</span>
              <span>Completed</span>
            </span>
          </div>
        </div>
      </div>

      <!-- Expand/Collapse Arrow -->
      <div class="flex-shrink-0 ml-4">
        <div 
          @click="toggleExpanded"
          class="w-8 h-8 rounded-full bg-[#022326] flex items-center justify-center transition-transform duration-300 cursor-pointer hover:bg-[#02735E]/20"
          :class="{ 'rotate-180': isExpanded }"
        >
          <span class="text-[#02735E] text-lg">▼</span>
        </div>
      </div>
    </div>

    <!-- Expanded Details -->
    <transition
      name="expand"
      @enter="enter"
      @after-enter="afterEnter"
      @leave="leave"
    >
      <div v-if="isExpanded" class="border-t border-[#035951]/20">
        <div class="p-5 space-y-4 bg-[#022326]/50">
          <!-- Description -->
          <div v-if="task.description">
            <h4 class="text-[#02735E] font-semibold text-sm mb-2 flex items-center gap-2">
              <span>📝</span>
              <span>What You'll Do</span>
            </h4>
            <p class="text-[#BFBFBF] text-sm leading-relaxed">{{ task.description }}</p>
          </div>

          <!-- How To -->
          <div v-if="task.howTo">
            <h4 class="text-[#02735E] font-semibold text-sm mb-2 flex items-center gap-2">
              <span>🔧</span>
              <span>How To Complete</span>
            </h4>
            <p class="text-[#BFBFBF] text-sm leading-relaxed whitespace-pre-line">{{ task.howTo }}</p>
          </div>

          <!-- Learning Outcomes -->
          <div v-if="task.learningOutcomes">
            <h4 class="text-[#02735E] font-semibold text-sm mb-2 flex items-center gap-2">
              <span>🎯</span>
              <span>What You'll Achieve</span>
            </h4>
            <p class="text-[#BFBFBF] text-sm leading-relaxed">{{ task.learningOutcomes }}</p>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  task: {
    type: Object,
    required: true
  },
  showCompleteButton: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['complete'])

const isExpanded = ref(false)

const toggleExpanded = () => {
  isExpanded.value = !isExpanded.value
}

const enter = (element) => {
  element.style.height = '0'
  element.style.overflow = 'hidden'
}

const afterEnter = (element) => {
  element.style.height = 'auto'
  element.style.overflow = 'visible'
}

const leave = (element) => {
  element.style.height = element.scrollHeight + 'px'
  element.style.overflow = 'hidden'
  
  requestAnimationFrame(() => {
    element.style.height = '0'
  })
}
</script>

<style scoped>
.expand-enter-active,
.expand-leave-active {
  transition: height 0.3s ease;
}

.expand-enter-from,
.expand-leave-to {
  height: 0;
  overflow: hidden;
}
</style>
