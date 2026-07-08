<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-200 pb-5">
      <div>
        <h1 class="text-3xl font-extrabold text-slate-800 font-heading tracking-tight">Dashboard Petugas Lapangan</h1>
        <p class="text-slate-500 text-sm mt-1">Selamat datang kembali, <strong class="text-slate-800 font-bold">{{ db.currentUser.value?.full_name }}</strong>. Verifikasi laporan masuk dan berikan tindak lanjut secara berkala.</p>
      </div>
      <div class="flex items-center gap-2">
        <span class="inline-flex items-center gap-1 px-3 py-1 bg-slate-100 rounded-lg text-xs font-semibold text-slate-600">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Mode Petugas
        </span>
      </div>
    </div>

    <!-- Statistics Overview Grid -->
    <div class="grid grid-cols-2 lg:grid-cols-5 gap-4">
      <StatCard title="Total Laporan" :value="stats.total" :icon="ClipboardList" type="primary" />
      <StatCard title="Menunggu" :value="stats.pending" :icon="ClockIcon" type="info" />
      <StatCard title="Diproses" :value="stats.processing" :icon="WrenchIcon" type="warning" />
      <StatCard title="Selesai" :value="stats.completed" :icon="CheckCircleIcon" type="success" />
      <StatCard title="Ditolak" :value="stats.rejected" :icon="XCircleIcon" type="danger" />
    </div>

    <!-- Main Content Panel (Complaints List with Filters) -->
    <div class="bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h2 class="text-xl font-bold text-slate-800 font-heading">Daftar Pengaduan Masuk</h2>
          <p class="text-xs text-slate-500 mt-1">Kelola dan perbarui status laporan yang diajukan oleh masyarakat.</p>
        </div>

        <!-- Filters Section -->
        <div class="flex flex-wrap items-center gap-3">
          <!-- Search input -->
          <div class="relative">
            <input v-model="searchQuery" type="text" placeholder="Cari judul/lokasi..." class="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-300 text-slate-700 bg-white placeholder-slate-400 focus:border-brand-500 focus:ring-brand-500 shadow-sm w-48" />
            <SearchIcon class="h-4 w-4 text-slate-400 absolute left-2.5 top-2.5" />
          </div>

          <!-- Status filter -->
          <select v-model="filterStatus" class="px-3 py-2 text-xs rounded-xl border border-slate-300 text-slate-700 bg-white focus:border-brand-500 focus:ring-brand-500 shadow-sm">
            <option value="">Semua Status</option>
            <option value="Menunggu Verifikasi">Menunggu Verifikasi</option>
            <option value="Diproses">Diproses</option>
            <option value="Selesai">Selesai</option>
            <option value="Ditolak">Ditolak</option>
          </select>

          <!-- Category filter -->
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

      <!-- Loading State -->
      <div v-if="!db.isLoaded.value" class="text-center py-12 text-slate-500">
        Memuat data pengaduan...
      </div>

      <!-- Empty State -->
      <div v-else-if="filteredComplaints.length === 0" class="text-center py-16 bg-slate-50 border border-slate-100 rounded-2xl space-y-3">
        <InboxIcon class="mx-auto h-12 w-12 text-slate-300" />
        <p class="text-sm font-bold text-slate-600">Tidak Ada Laporan Ditemukan</p>
        <p class="text-xs text-slate-400 max-w-sm mx-auto">Tidak ada laporan pengaduan masyarakat yang cocok dengan filter atau kata kunci pencarian Anda.</p>
      </div>

      <!-- Table view -->
      <div v-else class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="border-b border-slate-200 text-slate-400 uppercase tracking-wider font-semibold text-[11px] bg-slate-50/50">
              <th class="py-4 px-4">ID</th>
              <th class="py-4 px-4">Pengadu</th>
              <th class="py-4 px-4">Judul Laporan</th>
              <th class="py-4 px-4">Kategori</th>
              <th class="py-4 px-4">Lokasi</th>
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
              <td class="py-4 px-4 font-semibold text-slate-700 max-w-[180px] truncate">{{ item.title }}</td>
              <td class="py-4 px-4">
                <span class="text-xs font-semibold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md">{{ item.category }}</span>
              </td>
              <td class="py-4 px-4 max-w-[150px] truncate">{{ item.location }}</td>
              <td class="py-4 px-4 text-slate-500 text-xs">{{ formatDate(item.created_at) }}</td>
              <td class="py-4 px-4">
                <BadgeStatus :status="item.status" />
              </td>
              <td class="py-4 px-4 text-right">
                <button @click="openDetails(item)" class="inline-flex justify-center items-center gap-1 bg-brand-600 hover:bg-brand-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-sm shadow-brand-500/10 cursor-pointer">
                  Kelola Laporan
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
import { ref, computed, onMounted } from 'vue'
import { useDb, type Complaint } from '../../composables/useDb'
import { useRouter } from '#app'
import StatCard from '../../components/StatCard.vue'
import BadgeStatus from '../../components/BadgeStatus.vue'
import ReportDetailModal from '../../components/ReportDetailModal.vue'

// Lucide Icons Import (or custom SVG components)
import { 
  ClipboardList, 
  Clock as ClockIcon, 
  Wrench as WrenchIcon, 
  CheckCircle as CheckCircleIcon, 
  XCircle as XCircleIcon,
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
  if (db.currentUser.value.role !== 'petugas' && db.currentUser.value.role !== 'admin') {
    router.push('/dashboard/citizen')
  }
})

// Search and filters states
const searchQuery = ref('')
const filterStatus = ref('')
const filterCategory = ref('')

// Modal states
const modalOpen = ref(false)
const selectedComplaint = ref<any>(null)

const stats = computed(() => db.getStatistics.value)

// Computed filtered complaints list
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
</script>
