<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
    <!-- Overlay -->
    <div class="flex min-h-screen items-end justify-center px-4 pb-20 pt-4 text-center sm:block sm:p-0">
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" @click="closeModal"></div>

      <!-- Spacing element for centering -->
      <span class="hidden sm:inline-block sm:h-screen sm:align-middle" aria-hidden="true">&#8203;</span>

      <!-- Modal Card -->
      <div class="inline-block transform overflow-hidden rounded-2xl bg-white text-left align-bottom shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-3xl sm:align-middle">
        
        <!-- Header -->
        <div class="border-b border-slate-100 bg-slate-50 px-6 py-4 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <span class="text-sm font-semibold text-brand-600 bg-brand-50 px-2.5 py-1 rounded-md">{{ complaint.category }}</span>
            <span class="text-xs text-slate-400">ID: {{ complaint.id }}</span>
          </div>
          <button @click="closeModal" class="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors">
            <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Body -->
        <div class="max-h-[70vh] overflow-y-auto p-6 space-y-6">
          <!-- Title & Status -->
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h3 class="text-xl font-bold text-slate-800 font-heading leading-snug">{{ complaint.title }}</h3>
            <div class="self-start">
              <BadgeStatus :status="complaint.status" />
            </div>
          </div>

          <!-- Metadata -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl bg-slate-50 p-4 border border-slate-100 text-sm text-slate-600">
            <div class="space-y-2">
              <div class="flex items-center gap-2">
                <svg class="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>Pelapor: <strong class="text-slate-800 font-medium">{{ complaint.user_name }}</strong></span>
              </div>
              <div class="flex items-center gap-2">
                <svg class="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span class="truncate">{{ complaint.user_email }}</span>
              </div>
            </div>
            <div class="space-y-2">
              <div class="flex items-center gap-2">
                <svg class="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>Tanggal: <strong class="text-slate-800 font-medium">{{ formatDate(complaint.created_at) }}</strong></span>
              </div>
              <div class="flex items-center gap-2">
                <svg class="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span class="truncate">Lokasi: <strong class="text-slate-800 font-medium">{{ complaint.location }}</strong></span>
              </div>
            </div>
          </div>

          <!-- Description -->
          <div class="space-y-2">
            <h4 class="text-sm font-semibold text-slate-800 uppercase tracking-wider">Deskripsi Kejadian</h4>
            <p class="text-slate-600 text-sm sm:text-base leading-relaxed whitespace-pre-line bg-slate-50/50 p-4 rounded-xl border border-slate-100/50">{{ complaint.description }}</p>
          </div>

          <!-- Image Evidence -->
          <div v-if="complaint.image_url" class="space-y-2">
            <h4 class="text-sm font-semibold text-slate-800 uppercase tracking-wider">Foto Bukti</h4>
            <div class="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center max-h-[350px]">
              <img :src="complaint.image_url" alt="Foto bukti pengaduan" class="max-h-[350px] w-auto object-contain hover:scale-102 transition-transform duration-300" />
            </div>
          </div>

          <!-- Follow up / Action Logs -->
          <div class="border-t border-slate-100 pt-6 space-y-4">
            <h4 class="text-sm font-semibold text-slate-800 uppercase tracking-wider">Tindak Lanjut Petugas</h4>
            
            <div v-if="complaint.follow_up_notes" class="rounded-xl border border-brand-100 bg-brand-50/20 p-4 space-y-2">
              <div class="flex items-center justify-between text-xs text-brand-700">
                <span class="font-semibold">Ditangani oleh: {{ complaint.officer_name || 'Petugas LaporAja' }}</span>
                <span>Diperbarui: {{ formatDate(complaint.updated_at) }}</span>
              </div>
              <p class="text-slate-700 text-sm leading-relaxed whitespace-pre-line">{{ complaint.follow_up_notes }}</p>
            </div>
            <div v-else class="text-center py-6 text-slate-400 bg-slate-50 rounded-xl border border-slate-100 text-sm">
              Belum ada catatan tindak lanjut dari petugas lapangan.
            </div>
          </div>

          <!-- Officer Handling Form Panel -->
          <div v-if="canManage" class="border-t border-slate-100 pt-6 space-y-4 bg-slate-50/40 p-4 rounded-xl border border-slate-100">
            <h4 class="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <span class="inline-block w-2.5 h-2.5 rounded-full bg-brand-500"></span>
              Formulir Penanganan (Khusus Petugas / Admin)
            </h4>

            <div class="grid grid-cols-1 gap-4">
              <div>
                <label for="status-update" class="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Perbarui Status</label>
                <select id="status-update" v-model="editStatus" class="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-brand-500 focus:ring-brand-500 shadow-sm">
                  <option value="Menunggu Verifikasi">Menunggu Verifikasi</option>
                  <option value="Diproses">Diproses</option>
                  <option value="Selesai">Selesai</option>
                  <option value="Ditolak">Ditolak</option>
                </select>
              </div>

              <div>
                <label for="notes-update" class="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Catatan Tindak Lanjut</label>
                <textarea id="notes-update" v-model="editNotes" rows="4" placeholder="Tuliskan catatan tindak lanjut, progres penanganan, atau alasan penolakan di sini..." class="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-brand-500 focus:ring-brand-500 shadow-sm"></textarea>
              </div>
            </div>

            <div class="flex justify-end gap-3 pt-2">
              <button @click="submitUpdate" :disabled="isSubmitting" class="inline-flex justify-center rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:opacity-50 transition-colors">
                {{ isSubmitting ? 'Menyimpan...' : 'Simpan Perubahan' }}
              </button>
            </div>
          </div>
        </div>

        <!-- Footer (Citizen View Close) -->
        <div v-if="!canManage" class="border-t border-slate-100 px-6 py-4 bg-slate-50 flex justify-end">
          <button @click="closeModal" class="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 shadow-sm transition-colors">
            Tutup
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import BadgeStatus from './BadgeStatus.vue'
import { useDb, type Complaint } from '../composables/useDb'

const props = defineProps<{
  isOpen: boolean
  complaint: Complaint
  role: string | undefined
}>()

const emit = defineEmits(['close', 'updated'])

const db = useDb()
const isSubmitting = ref(false)

const editStatus = ref<Complaint['status']>('Menunggu Verifikasi')
const editNotes = ref('')

// Watch for modal open and pre-populate local states
watch(() => props.isOpen, (newVal) => {
  if (newVal && props.complaint) {
    editStatus.value = props.complaint.status
    editNotes.value = props.complaint.follow_up_notes || ''
  }
})

// Check if user is Officer or Admin
const canManage = computed(() => {
  return props.role === 'petugas' || props.role === 'admin'
})

const formatDate = (dateStr: string) => {
  if (!dateStr) return '-'
  const d = new Date(dateStr)
  return d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const closeModal = () => {
  emit('close')
}

const submitUpdate = async () => {
  isSubmitting.value = true
  try {
    const res = await db.updateComplaintStatus(props.complaint.id, editStatus.value, editNotes.value.trim() || null)
    if (res.success) {
      emit('updated')
      closeModal()
    } else {
      alert(res.error || 'Gagal memperbarui laporan.')
    }
  } catch (err) {
    console.error(err)
    alert('Terjadi kesalahan sistem.')
  } finally {
    isSubmitting.value = false
  }
}
</script>
