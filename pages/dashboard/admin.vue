<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-200 pb-5">
      <div>
        <h1 class="text-3xl font-extrabold text-slate-800 font-heading tracking-tight">Panel Administrator</h1>
        <p class="text-slate-500 text-sm mt-1">Selamat datang kembali, <strong class="text-slate-800 font-bold">{{ db.currentUser.value?.full_name }}</strong>. Kelola akun petugas, awasi kinerja laporan, dan atur hak akses pengguna.</p>
      </div>
      <div class="flex items-center gap-2">
        <span class="inline-flex items-center gap-1 px-3 py-1 bg-brand-50 rounded-lg text-xs font-semibold text-brand-750 border border-brand-100">
          <span class="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse"></span> Mode Owner Admin
        </span>
      </div>
    </div>

    <!-- Statistics Overview Grid -->
    <div class="grid grid-cols-2 lg:grid-cols-5 gap-4">
      <StatCard title="Total Laporan" :value="stats.total" :icon="ClipboardList" type="primary" />
      <StatCard title="Menunggu" :value="stats.pending" :icon="ClockIcon" type="info" />
      <StatCard title="Diproses" :value="stats.processing" :icon="WrenchIcon" type="warning" />
      <StatCard title="Selesai" :value="stats.completed" :icon="CheckCircleIcon" type="success" />
      <StatCard title="Pengguna Sistem" :value="db.profiles.value.length" :icon="UsersIcon" type="primary" />
    </div>

    <!-- Tab Section -->
    <div class="border-b border-slate-200">
      <nav class="-mb-px flex gap-6" aria-label="Tabs">
        <button @click="activeTab = 'complaints'" :class="[
          activeTab === 'complaints' ? 'border-brand-600 text-brand-600' : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700',
          'whitespace-nowrap border-b-2 py-4 px-1 text-sm font-bold transition-all cursor-pointer'
        ]">
          Daftar Seluruh Laporan
        </button>
        <button @click="activeTab = 'officers'" :class="[
          activeTab === 'officers' ? 'border-brand-600 text-brand-600' : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700',
          'whitespace-nowrap border-b-2 py-4 px-1 text-sm font-bold transition-all cursor-pointer'
        ]">
          Registrasi Petugas Baru
        </button>
        <button @click="activeTab = 'users'" :class="[
          activeTab === 'users' ? 'border-brand-600 text-brand-600' : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700',
          'whitespace-nowrap border-b-2 py-4 px-1 text-sm font-bold transition-all cursor-pointer'
        ]">
          Manajemen Akun Pengguna
        </button>
      </nav>
    </div>

    <!-- Tab Content 1: Complaints List -->
    <div v-if="activeTab === 'complaints'" class="bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h2 class="text-xl font-bold text-slate-800 font-heading">Daftar Pengaduan Masuk</h2>
          <p class="text-xs text-slate-500 mt-1">Pantau seluruh laporan masyarakat yang masuk ke dalam sistem.</p>
        </div>

        <!-- Filters Section -->
        <div class="flex flex-wrap items-center gap-3">
          <div class="relative">
            <input v-model="searchQuery" type="text" placeholder="Cari judul/lokasi..." class="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-300 text-slate-700 bg-white placeholder-slate-400 focus:border-brand-500 focus:ring-brand-500 shadow-sm w-48" />
            <SearchIcon class="h-4 w-4 text-slate-400 absolute left-2.5 top-2.5" />
          </div>

          <select v-model="filterStatus" class="px-3 py-2 text-xs rounded-xl border border-slate-300 text-slate-700 bg-white focus:border-brand-500 focus:ring-brand-500 shadow-sm">
            <option value="">Semua Status</option>
            <option value="Menunggu Verifikasi">Menunggu Verifikasi</option>
            <option value="Diproses">Diproses</option>
            <option value="Selesai">Selesai</option>
            <option value="Ditolak">Ditolak</option>
          </select>

          <select v-model="filterCategory" class="px-3 py-2 text-xs rounded-xl border border-slate-300 text-slate-700 bg-white focus:border-brand-500 focus:ring-brand-500 shadow-sm">
            <option value="">Semua Kategori</option>
            <option value="Infrastruktur">Infrastruktur</option>
            <option value="Kebersihan">Kebersihan</option>
            <option value="Keamanan">Keamanan</option>
            <option value="Pelayanan Publik">Pelayanan Publik</option>
            <option value="Lingkungan">Lingkungan</option>
            <option value="Lainnya">Lainnya</option>
          </select>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="filteredComplaints.length === 0" class="text-center py-16 bg-slate-50 border border-slate-100 rounded-2xl space-y-3">
        <InboxIcon class="mx-auto h-12 w-12 text-slate-300" />
        <p class="text-sm font-bold text-slate-600">Tidak Ada Laporan Ditemukan</p>
      </div>

      <!-- Table View -->
      <div v-else class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="border-b border-slate-200 text-slate-400 uppercase tracking-wider font-semibold text-[11px] bg-slate-50/50">
              <th class="py-4 px-4">ID</th>
              <th class="py-4 px-4">Pelapor</th>
              <th class="py-4 px-4">Judul Laporan</th>
              <th class="py-4 px-4">Kategori</th>
              <th class="py-4 px-4">Tanggal Masuk</th>
              <th class="py-4 px-4">Status</th>
              <th class="py-4 px-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-slate-700">
            <tr v-for="item in filteredComplaints" :key="item.id" class="hover:bg-slate-50/40 transition-colors">
              <td class="py-4 px-4 font-bold text-brand-600 text-xs">{{ item.id }}</td>
              <td class="py-4 px-4 font-medium text-slate-800">
                <div>{{ item.user_name }}</div>
                <div class="text-[10px] text-slate-400 font-normal">{{ item.user_email }}</div>
              </td>
              <td class="py-4 px-4 font-semibold text-slate-700 max-w-[200px] truncate">{{ item.title }}</td>
              <td class="py-4 px-4">
                <span class="text-xs font-semibold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md">{{ item.category }}</span>
              </td>
              <td class="py-4 px-4 text-slate-500 text-xs">{{ formatDate(item.created_at) }}</td>
              <td class="py-4 px-4">
                <BadgeStatus :status="item.status" />
              </td>
              <td class="py-4 px-4 text-right">
                <button @click="openDetails(item)" class="inline-flex justify-center items-center gap-1 bg-brand-600 hover:bg-brand-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-sm cursor-pointer">
                  Tinjau & Tangani
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Tab Content 2: Register Officer Form -->
    <div v-if="activeTab === 'officers'" class="bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6 max-w-xl mx-auto">
      <div class="border-b border-slate-100 pb-4">
        <h2 class="text-xl font-bold text-slate-800 font-heading">Formulir Registrasi Petugas Lapangan</h2>
        <p class="text-xs text-slate-500 mt-1">Buatkan akun resmi petugas lapangan yang akan ditugaskan menangani pengaduan warga.</p>
      </div>

      <form @submit.prevent="handleRegisterOfficer" class="space-y-4">
        <!-- Error Alert -->
        <div v-if="officerFormError" class="rounded-xl bg-rose-50 border border-rose-100 p-4 text-sm text-rose-700 flex items-start gap-2.5">
          <svg class="h-5 w-5 shrink-0 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span class="font-medium">{{ officerFormError }}</span>
        </div>

        <!-- Success Alert -->
        <div v-if="officerFormSuccess" class="rounded-xl bg-emerald-50 border border-emerald-100 p-4 text-sm text-emerald-700 flex items-start gap-2.5">
          <svg class="h-5 w-5 shrink-0 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span class="font-medium">Akun petugas lapangan baru berhasil dibuat!</span>
        </div>

        <div>
          <label for="officer-name" class="block text-sm font-semibold text-slate-700">Nama Petugas</label>
          <input id="officer-name" v-model="officerForm.name" type="text" required placeholder="Contoh: Heri Darmawan" class="mt-1.5 block w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-brand-500 focus:ring-brand-500 shadow-sm" />
        </div>

        <div>
          <label for="officer-email" class="block text-sm font-semibold text-slate-700">Email Resmi</label>
          <input id="officer-email" v-model="officerForm.email" type="email" required placeholder="Contoh: heri.d@laporaja.id" class="mt-1.5 block w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-brand-500 focus:ring-brand-500 shadow-sm" />
        </div>

        <div>
          <label for="officer-password" class="block text-sm font-semibold text-slate-700">Password Sementara</label>
          <input id="officer-password" v-model="officerForm.password" type="password" required placeholder="Masukkan minimal 6 karakter" class="mt-1.5 block w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-brand-500 focus:ring-brand-500 shadow-sm" />
        </div>

        <div>
          <label for="officer-confirm" class="block text-sm font-semibold text-slate-700">Konfirmasi Password</label>
          <input id="officer-confirm" v-model="officerForm.confirmPassword" type="password" required placeholder="Masukkan ulang password sementara" class="mt-1.5 block w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-brand-500 focus:ring-brand-500 shadow-sm" />
        </div>

        <div class="pt-3">
          <button type="submit" :disabled="isRegistering" class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-brand-600 hover:bg-brand-700 shadow-md shadow-brand-500/10 cursor-pointer">
            {{ isRegistering ? 'Memproses...' : 'Daftarkan Petugas' }}
          </button>
        </div>
      </form>
    </div>

    <!-- Tab Content 3: Users Accounts List -->
    <div v-if="activeTab === 'users'" class="bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
      <div>
        <h2 class="text-xl font-bold text-slate-800 font-heading">Daftar Akun Pengguna</h2>
        <p class="text-xs text-slate-500 mt-1">Lihat dan ubah status aktifitas seluruh pengguna aplikasi.</p>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="border-b border-slate-200 text-slate-400 uppercase tracking-wider font-semibold text-[11px] bg-slate-50/50">
              <th class="py-4 px-4">Nama Lengkap</th>
              <th class="py-4 px-4">Email</th>
              <th class="py-4 px-4">Peran (Role)</th>
              <th class="py-4 px-4">Status Akun</th>
              <th class="py-4 px-4">Terdaftar Sejak</th>
              <th class="py-4 px-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-slate-700">
            <tr v-for="user in db.profiles.value" :key="user.id" class="hover:bg-slate-50/40 transition-colors">
              <td class="py-4 px-4 font-bold text-slate-800">{{ user.full_name }}</td>
              <td class="py-4 px-4 font-medium text-slate-600">{{ user.email }}</td>
              <td class="py-4 px-4">
                <span :class="[
                  'text-xs font-semibold px-2.5 py-1 rounded-md uppercase tracking-wider',
                  user.role === 'admin' ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' :
                  user.role === 'petugas' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                  'bg-slate-50 text-slate-700 border border-slate-100'
                ]">
                  {{ user.role }}
                </span>
              </td>
              <td class="py-4 px-4">
                <span :class="[
                  'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold',
                  user.status === 'active' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                ]">
                  <span class="w-1.5 h-1.5 rounded-full" :class="user.status === 'active' ? 'bg-emerald-500' : 'bg-rose-500'"></span>
                  {{ user.status === 'active' ? 'Aktif' : 'Nonaktif' }}
                </span>
              </td>
              <td class="py-4 px-4 text-slate-500 text-xs">{{ formatDate(user.created_at) }}</td>
              <td class="py-4 px-4 text-right">
                <button 
                  v-if="user.role !== 'admin'" 
                  @click="toggleUser(user.id)" 
                  :class="[
                    'px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border',
                    user.status === 'active' ? 'bg-rose-50 text-rose-600 border-rose-100 hover:bg-rose-100/50' : 'bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100/50'
                  ]"
                >
                  {{ user.status === 'active' ? 'Nonaktifkan' : 'Aktifkan' }}
                </button>
                <span v-else class="text-xs text-slate-400 font-medium italic pr-3">Tidak Bisa Diubah</span>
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
import { ref, computed, onMounted } from 'vue'
import { useDb, type Complaint } from '../../composables/useDb'
import { useRouter } from '#app'
import StatCard from '../../components/StatCard.vue'
import BadgeStatus from '../../components/BadgeStatus.vue'
import ReportDetailModal from '../../components/ReportDetailModal.vue'

import { 
  ClipboardList, 
  Clock as ClockIcon, 
  Wrench as WrenchIcon, 
  CheckCircle as CheckCircleIcon, 
  Users as UsersIcon,
  Search as SearchIcon,
  Inbox as InboxIcon
} from 'lucide-vue-next'

const db = useDb()
const router = useRouter()

// Access guard checking
onMounted(() => {
  if (!db.currentUser.value) {
    router.push('/auth/login')
    return
  }
  if (db.currentUser.value.role !== 'admin') {
    if (db.currentUser.value.role === 'petugas') router.push('/dashboard/officer')
    else router.push('/dashboard/citizen')
  }
})

const activeTab = ref('complaints')

// Search and filters states
const searchQuery = ref('')
const filterStatus = ref('')
const filterCategory = ref('')

// Modal states
const modalOpen = ref(false)
const selectedComplaint = ref<any>(null)

// Officer registration form
const isRegistering = ref(false)
const officerFormError = ref('')
const officerFormSuccess = ref(false)
const officerForm = ref({
  name: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const stats = computed(() => db.getStatistics.value)

// Filtered complaints computed list
const filteredComplaints = computed(() => {
  return db.complaints.value.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(searchQuery.value.toLowerCase()) || 
                        c.location.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchStatus = filterStatus.value ? c.status === filterStatus.value : true
    const matchCategory = filterCategory.value ? c.category === filterCategory.value : true

    return matchSearch && matchStatus && matchCategory
  })
})

const formatDate = (dateStr: string) => {
  const d = new Date(dateStr)
  return d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

const openDetails = (complaint: Complaint) => {
  selectedComplaint.value = complaint
  modalOpen.value = true
}

const handleReportUpdated = () => {
  db.initDb()
}

const toggleUser = async (userId: string) => {
  if (confirm('Apakah Anda yakin ingin mengubah status aktifitas akun ini?')) {
    const res = await db.toggleUserStatus(userId)
    if (res.success) {
      db.initDb()
    } else {
      alert(res.error || 'Gagal mengubah status pengguna.')
    }
  }
}

const handleRegisterOfficer = async () => {
  officerFormError.value = ''
  officerFormSuccess.value = false

  if (officerForm.value.name.trim().length < 3) {
    officerFormError.value = 'Nama petugas minimal 3 karakter.'
    return
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(officerForm.value.email)) {
    officerFormError.value = 'Format email tidak valid.'
    return
  }

  if (officerForm.value.password.length < 6) {
    officerFormError.value = 'Password minimal 6 karakter.'
    return
  }

  if (officerForm.value.password !== officerForm.value.confirmPassword) {
    officerFormError.value = 'Konfirmasi password tidak cocok.'
    return
  }

  isRegistering.value = true
  try {
    const res = await db.createOfficerProfile(
      officerForm.value.name.trim(),
      officerForm.value.email.trim(),
      officerForm.value.password
    )
    if (res.success) {
      officerFormSuccess.value = true
      
      // Reset form fields
      officerForm.value = {
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
      }
      db.initDb()
    } else {
      officerFormError.value = res.error || 'Gagal membuat akun petugas.'
    }
  } catch (err) {
    console.error(err)
    officerFormError.value = 'Terjadi kesalahan sistem.'
  } finally {
    isRegistering.value = false
  }
}
</script>
