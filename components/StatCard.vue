<template>
  <div :class="[
    'relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5',
    glowClass
  ]">
    <!-- Background Gradient Accent -->
    <div class="absolute -right-4 -top-4 h-24 w-24 rounded-full opacity-10 blur-xl" :class="bgGradient"></div>

    <div class="flex items-center justify-between">
      <div>
        <p class="text-sm font-semibold tracking-wide text-slate-500 uppercase">{{ title }}</p>
        <h3 class="mt-2 text-3xl font-extrabold text-slate-800 tracking-tight font-heading">{{ value }}</h3>
      </div>
      <div class="p-3 rounded-xl transition-all duration-300" :class="iconBg">
        <component :is="icon" class="h-6 w-6" :class="iconColor" />
      </div>
    </div>

    <!-- Accent line at the bottom -->
    <div class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r" :class="bottomGradient"></div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  title: string
  value: number | string
  icon: any
  type?: 'primary' | 'warning' | 'success' | 'danger' | 'info'
}>()

const glowClass = computed(() => {
  switch (props.type) {
    case 'primary':
      return 'hover:border-brand-300'
    case 'warning':
      return 'hover:border-amber-300'
    case 'success':
      return 'hover:border-emerald-300'
    case 'danger':
      return 'hover:border-rose-300'
    case 'info':
      return 'hover:border-blue-300'
    default:
      return 'hover:border-slate-300'
  }
})

const bgGradient = computed(() => {
  switch (props.type) {
    case 'primary': return 'bg-brand-600'
    case 'warning': return 'bg-amber-600'
    case 'success': return 'bg-emerald-600'
    case 'danger': return 'bg-rose-600'
    case 'info': return 'bg-blue-600'
    default: return 'bg-slate-600'
  }
})

const iconBg = computed(() => {
  switch (props.type) {
    case 'primary': return 'bg-brand-50'
    case 'warning': return 'bg-amber-50'
    case 'success': return 'bg-emerald-50'
    case 'danger': return 'bg-rose-50'
    case 'info': return 'bg-blue-50'
    default: return 'bg-slate-50'
  }
})

const iconColor = computed(() => {
  switch (props.type) {
    case 'primary': return 'text-brand-600'
    case 'warning': return 'text-amber-600'
    case 'success': return 'text-emerald-600'
    case 'danger': return 'text-rose-600'
    case 'info': return 'text-blue-600'
    default: return 'text-slate-600'
  }
})

const bottomGradient = computed(() => {
  switch (props.type) {
    case 'primary': return 'from-brand-500 to-indigo-500'
    case 'warning': return 'from-amber-400 to-orange-500'
    case 'success': return 'from-emerald-400 to-teal-500'
    case 'danger': return 'from-rose-400 to-red-500'
    case 'info': return 'from-blue-400 to-indigo-500'
    default: return 'from-slate-400 to-slate-600'
  }
})
</script>
