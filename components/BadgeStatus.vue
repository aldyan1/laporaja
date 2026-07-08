<template>
  <span :class="[
    'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all shadow-sm duration-300',
    statusClass
  ]">
    <span class="w-1.5 h-1.5 rounded-full animate-pulse" :class="dotClass"></span>
    {{ status }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  status: 'Menunggu Verifikasi' | 'Diproses' | 'Selesai' | 'Ditolak'
}>()

const statusClass = computed(() => {
  switch (props.status) {
    case 'Menunggu Verifikasi':
      return 'bg-slate-100 text-slate-700 border border-slate-200'
    case 'Diproses':
      return 'bg-amber-50 text-amber-700 border border-amber-200'
    case 'Selesai':
      return 'bg-emerald-50 text-emerald-700 border border-emerald-200/50'
    case 'Ditolak':
      return 'bg-rose-50 text-rose-700 border border-rose-200/50'
    default:
      return 'bg-gray-100 text-gray-700'
  }
})

const dotClass = computed(() => {
  switch (props.status) {
    case 'Menunggu Verifikasi':
      return 'bg-slate-400'
    case 'Diproses':
      return 'bg-amber-500'
    case 'Selesai':
      return 'bg-emerald-500'
    case 'Ditolak':
      return 'bg-rose-500'
    default:
      return 'bg-gray-400'
  }
})
</script>
