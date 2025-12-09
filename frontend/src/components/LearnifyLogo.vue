<template>
  <svg 
    :width="size" 
    :height="size" 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <!-- Gradient Definitions -->
    <defs>
      <linearGradient :id="gradientId" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#02735E;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#BFBFBF;stop-opacity:1" />
      </linearGradient>
    </defs>
    
    <!-- Stylized L Letter -->
    <path 
      d="M 25 20 L 40 20 L 40 65 L 70 65 L 70 80 L 25 80 Z" 
      :fill="`url(#${gradientId})`"
      stroke="#BFBFBF"
      stroke-width="2"
    />
    
    <!-- Learning Path Dots -->
    <circle cx="48" cy="35" r="4" fill="#BFBFBF" stroke="#02735E" stroke-width="1.5"/>
    <circle cx="56" cy="42" r="4.5" fill="#BFBFBF" stroke="#02735E" stroke-width="1.5"/>
    <circle cx="64" cy="50" r="5" fill="#BFBFBF" stroke="#02735E" stroke-width="1.5"/>
    
    <!-- Connecting Lines -->
    <path 
      d="M 48 35 L 56 42 L 64 50" 
      stroke="#BFBFBF" 
      stroke-width="2.5" 
      fill="none" 
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    
    <!-- Arrow Head -->
    <path 
      d="M 64 50 L 61 52 M 64 50 L 66 53" 
      stroke="#BFBFBF" 
      stroke-width="2.5" 
      stroke-linecap="round"
    />
  </svg>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  size: {
    type: Number,
    default: 40
  }
})

const uniqueId = Math.random().toString(36).substr(2, 9)
const gradientId = computed(() => `learnifyGrad-${uniqueId}`)
</script>
