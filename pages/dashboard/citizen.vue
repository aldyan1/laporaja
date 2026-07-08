<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-200 pb-5">
      <div>
        <h1 class="text-3xl font-extrabold text-slate-800 font-heading tracking-tight">Dashboard Masyarakat</h1>
        <p class="text-slate-500 text-sm mt-1">Halo, <strong class="text-slate-800 font-bold">{{ db.currentUser.value?.full_name }}</strong>. Ajukan laporan Anda dan pantau proses penanganannya secara langsung.</p>
      </div>
      <button @click="showForm = !showForm" class="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-brand-500/10 hover:bg-brand-500 hover:shadow-brand-500/20 transition-all cursor-pointer">
        <svg v-if="!showForm" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        <svg v-else class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 12H6" />
        </svg>
        {{ showForm ? 'Tutup Form Laporan' : 'Buat Laporan Baru' }}
      </button>
    </div>

    <!-- Form Section -->
    <transition enter-active-class="transition duration-300 ease-out" enter-from-class="transform -translate-y-4 opacity-0" enter-to-class="transform translate-y-0 opacity-100" leave-active-class="transition duration-200 ease-in" leave-from-class="transform translate-y-0 opacity-100" leave-to-class="transform -translate-y-4 opacity-0">
      <div v-if="showForm" class="bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
        <div class="border-b border-slate-100 pb-4">
          <h2 class="text-xl font-bold text-slate-800 font-heading">Formulir Pengaduan Masyarakat</h2>
          <p class="text-xs text-slate-500 mt-1">Harap lengkapi semua bidang di bawah ini dengan informasi yang valid.</p>
        </div>

        <form @submit.prevent="submitReport" class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Left inputs -->
            <div class="space-y-4">
              <div>
                <label for="title" class="block text-sm font-semibold text-slate-700">Judul Pengaduan</label>
                <input id="title" v-model="form.title" type="text" required placeholder="Contoh: Lampu Jalan Padam di RT 03" class="mt-1.5 block w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-brand-500 focus:ring-brand-500 shadow-sm" />
              </div>

              <div>
                <label for="category" class="block text-sm font-semibold text-slate-700">Kategori Laporan</label>
                <select id="category" v-model="form.category" required class="mt-1.5 block w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-brand-500 focus:ring-brand-500 shadow-sm">
                  <option value="" disabled>Pilih kategori laporan</option>
                  <option value="Infrastruktur">Infrastruktur</option>
                  <option value="Kebersihan">Kebersihan</option>
                  <option value="Keamanan">Keamanan</option>
                  <option value="Pelayanan Publik">Pelayanan Publik</option>
                  <option value="Lingkungan">Lingkungan</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>

              <div>
                <label for="location" class="block text-sm font-semibold text-slate-700">Lokasi Kejadian</label>
                <input id="location" v-model="form.location" type="text" required placeholder="Contoh: Jl. Diponegoro Gang 2 No. 15" class="mt-1.5 block w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-brand-500 focus:ring-brand-500 shadow-sm" />
              </div>
            </div>

            <!-- Right inputs (Description & Image) -->
            <div class="space-y-4">
              <div>
                <label for="description" class="block text-sm font-semibold text-slate-700">Deskripsi Kejadian</label>
                <textarea id="description" v-model="form.description" rows="4" required placeholder="Jelaskan detail kronologi kejadian, dampak, dan kondisi saat ini..." class="mt-1.5 block w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-brand-500 focus:ring-brand-500 shadow-sm"></textarea>
              </div>

              <div>
                <label class="block text-sm font-semibold text-slate-700">Foto Bukti (Maks. 5 MB, Format: JPG, JPEG, PNG)</label>
                
                <div class="mt-1.5 flex justify-center rounded-xl border-2 border-dashed border-slate-300 px-6 py-6 transition-colors hover:border-brand-400 relative">
                  <div class="space-y-1 text-center" v-if="!imagePreview">
                    <svg class="mx-auto h-12 w-12 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                    <div class="flex text-sm text-slate-600 justify-center">
                      <label for="file-upload" class="relative cursor-pointer rounded-md font-semibold text-brand-600 hover:text-brand-500">
                        <span>Pilih Berkas</span>
                        <input id="file-upload" name="file-upload" type="file" accept="image/png, image/jpeg, image/jpg" class="sr-only" @change="handleImageChange" />
                      </label>
                      <p class="pl-1">atau seret ke sini</p>
                    </div>
                    <p class="text-xs text-slate-400">PNG, JPG, JPEG hingga 5MB</p>
                  </div>
                  <!-- Image Preview Panel -->
                  <div v-else class="flex flex-col items-center gap-3 w-full">
                    <img :src="imagePreview" alt="Pratinjau Foto" class="max-h-40 rounded-lg object-cover border border-slate-200" />
                    <button type="button" @click="removeImage" class="text-xs font-bold text-rose-600 hover:text-rose-700 transition-colors">Hapus Foto</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="flex justify-end gap-3 border-t border-slate-100 pt-5">
            <button type="button" @click="showForm = false" class="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
              Batal
            </button>
            <button type="submit" :disabled="isSubmitting" class="inline-flex justify-center rounded-xl bg-brand-600 px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-brand-500/10 hover:bg-brand-700 transition-colors disabled:opacity-50">
              {{ isSubmitting ? 'Mengirim...' : 'Kirim Pengaduan' }}
            </button>
          </div>
        </form>
      </div>
    </transition>

    <!-- History list section -->
    <div class="bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
      <div>
        <h2 class="text-xl font-bold text-slate-800 font-heading">Riwayat Laporan Anda</h2>
        <p class="text-xs text-slate-500 mt-1">Daftar keluhan yang telah Anda kirimkan ke sistem.</p>
      </div>

      <!-- Loading State -->
      <div v-if="!db.isLoaded.value" class="text-center py-12 text-slate-500">
        Memuat riwayat pengaduan...
      </div>

      <!-- Empty State -->
      <div v-else-if="db.userComplaints.value.length === 0" class="text-center py-16 bg-slate-50 border border-slate-100 rounded-2xl space-y-3">
        <svg class="mx-auto h-12 w-12 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
        <p class="text-sm font-bold text-slate-600">Belum Ada Pengaduan</p>
        <p class="text-xs text-slate-400 max-w-sm mx-auto">Anda belum pernah mengajukan pengaduan. Klik tombol "Buat Laporan Baru" di atas untuk mengirimkan keluhan pertama Anda.</p>
      </div>

      <!-- List grid -->
      <div v-else class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="border-b border-slate-200 text-slate-400 uppercase tracking-wider font-semibold text-[11px] bg-slate-50/50">
              <th class="py-4 px-4">ID</th>
              <th class="py-4 px-4">Judul Laporan</th>
              <th class="py-4 px-4">Kategori</th>
              <th class="py-4 px-4">Lokasi</th>
              <th class="py-4 px-4">Tanggal Masuk</th>
              <th class="py-4 px-4">Status</th>
              <th class="py-4 px-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-slate-700">
            <tr v-for="item in db.userComplaints.value" :key="item.id" class="hover:bg-slate-50/40 transition-colors">
              <td class="py-4 px-4 font-bold text-brand-600 text-xs">{{ item.id }}</td>
              <td class="py-4 px-4 font-semibold text-slate-800 max-w-[200px] truncate">{{ item.title }}</td>
              <td class="py-4 px-4">
                <span class="text-xs font-semibold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md">{{ item.category }}</span>
              </td>
              <td class="py-4 px-4 max-w-[150px] truncate">{{ item.location }}</td>
              <td class="py-4 px-4 text-slate-500 text-xs">{{ formatDate(item.created_at) }}</td>
              <td class="py-4 px-4">
                <BadgeStatus :status="item.status" />
              </td>
              <td class="py-4 px-4 text-right">
                <button @click="openDetails(item)" class="inline-flex justify-center items-center gap-1 bg-brand-50 text-brand-600 border border-brand-100 hover:bg-brand-100/50 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer">
                  Detail & Tracking
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Detail Modal -->
    <ReportDetailModal 
      :is-open="modalOpen" 
      :complaint="selectedComplaint" 
      :role="db.currentUser.value?.role"
      @close="modalOpen = false" 
      @updated="handleReportUpdated"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useDb, type Complaint } from '../../composables/useDb'
import { useRouter } from '#app'
import BadgeStatus from '../../components/BadgeStatus.vue'
import ReportDetailModal from '../../components/ReportDetailModal.vue'

const db = useDb()
const router = useRouter()

// Access guard checking
onMounted(() => {
  if (!db.currentUser.value) {
    router.push('/auth/login')
    return
  }
  if (db.currentUser.value.role !== 'masyarakat') {
    // redirect based on role
    if (db.currentUser.value.role === 'admin') router.push('/dashboard/admin')
    else if (db.currentUser.value.role === 'petugas') router.push('/dashboard/officer')
  }
})

const showForm = ref(false)
const isSubmitting = ref(false)
const imagePreview = ref<string | null>(null)

// Form Reactive State
const form = ref({
  title: '',
  category: '' as Complaint['category'] | '',
  location: '',
  description: ''
})

// Modal states
const modalOpen = ref(false)
const selectedComplaint = ref<any>(null)

const formatDate = (dateStr: string) => {
  const d = new Date(dateStr)
  return d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

// Handle image upload and base64 parsing
const handleImageChange = (e: Event) => {
  const target = e.target as HTMLInputElement
  if (target.files && target.files[0]) {
    const file = target.files[0]
    
    // Size check (< 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Foto melebihi ukuran maksimal 5 MB.')
      target.value = ''
      return
    }

    // Format validation
    const validTypes = ['image/png', 'image/jpeg', 'image/jpg']
    if (!validTypes.includes(file.type)) {
      alert('Format foto wajib JPG, JPEG, atau PNG.')
      target.value = ''
      return
    }

    const reader = new FileReader()
    reader.onload = (event) => {
      if (event.target && typeof event.target.result === 'string') {
        imagePreview.value = event.target.result
      }
    }
    reader.readAsDataURL(file)
  }
}

const removeImage = () => {
  imagePreview.value = null
  const fileInput = document.getElementById('file-upload') as HTMLInputElement
  if (fileInput) fileInput.value = ''
}

const openDetails = (complaint: Complaint) => {
  selectedComplaint.value = complaint
  modalOpen.value = true
}

const handleReportUpdated = () => {
  db.initDb()
}

const submitReport = async () => {
  isSubmitting.value = true
  try {
    const res = await db.createComplaint(
      form.value.title,
      form.value.category as Complaint['category'],
      form.value.location,
      form.value.description,
      imagePreview.value
    )
    if (res.success) {
      alert('Laporan pengaduan berhasil dikirim!')
      showForm.value = false
      imagePreview.value = null
      
      // Reset form
      form.value = {
        title: '',
        category: '',
        location: '',
        description: ''
      }
    } else {
      alert(res.error || 'Gagal mengirimkan laporan.')
    }
  } catch (err) {
    console.error(err)
    alert('Terjadi kesalahan sistem saat mengirim laporan.')
  } finally {
    isSubmitting.value = false
  }
}
</script>
