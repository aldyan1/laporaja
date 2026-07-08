<template>
  <div class="space-y-20 pb-16">
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white overflow-hidden py-24 sm:py-32">
      <!-- Glow Gradients -->
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.15),transparent_45%)]"></div>
      <div class="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-brand-500/10 blur-3xl"></div>

      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-7 space-y-8 text-center lg:text-left">
            <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-brand-500/15 border border-brand-500/30 text-brand-300 tracking-wide uppercase">
              <span class="w-1.5 h-1.5 rounded-full bg-brand-400 animate-ping"></span>
              Platform Pengaduan Terpadu
            </span>
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-heading leading-tight">
              Sampaikan Laporan Anda, <br>
              <span class="bg-gradient-to-r from-brand-400 via-indigo-300 to-teal-300 bg-clip-text text-transparent">Wujudkan Perubahan!</span>
            </h1>
            <p class="text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
              LaporAja memudahkan Anda mengadukan masalah infrastruktur, kebersihan, keamanan, dan pelayanan publik di sekitar Anda dengan transparan dan terkawal hingga selesai.
            </p>
            <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <NuxtLink :to="db.currentUser.value ? dashboardRoute : '/auth/login'" class="w-full sm:w-auto inline-flex justify-center items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-brand-500/30 hover:bg-brand-500 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer">
                Laporkan Sekarang
                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </NuxtLink>
              <a href="#cara-kerja" class="w-full sm:w-auto inline-flex justify-center items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/40 backdrop-blur-sm px-6 py-3.5 text-base font-bold text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
                Pelajari Alur
              </a>
            </div>
          </div>
          <!-- Landing Image/Artwork Mockup -->
          <div class="lg:col-span-5 relative">
            <div class="relative mx-auto max-w-[400px] lg:max-w-none">
              <!-- Decorative ring behind card -->
              <div class="absolute -inset-2 rounded-3xl bg-gradient-to-r from-brand-500 to-indigo-500 opacity-20 blur-xl"></div>
              
              <!-- Card mockup simulating app dashboard preview -->
              <div class="relative bg-slate-900/90 border border-slate-700/50 backdrop-blur-md rounded-2xl p-6 shadow-2xl space-y-4">
                <div class="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div class="flex items-center gap-2">
                    <span class="w-3.5 h-3.5 rounded-full bg-rose-500"></span>
                    <span class="w-3.5 h-3.5 rounded-full bg-amber-500"></span>
                    <span class="w-3.5 h-3.5 rounded-full bg-emerald-500"></span>
                  </div>
                  <span class="text-xs text-slate-400 font-semibold tracking-wider uppercase">LaporAja Status Live</span>
                </div>
                
                <div class="space-y-3">
                  <div class="p-3 bg-slate-800/60 border border-slate-700/50 rounded-xl flex items-center justify-between">
                    <div class="flex items-center gap-3">
                      <div class="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      </div>
                      <div class="text-left">
                        <div class="text-xs font-bold text-slate-200">Jalan Berlubang</div>
                        <div class="text-[10px] text-slate-400">Infrastruktur</div>
                      </div>
                    </div>
                    <span class="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">Selesai</span>
                  </div>

                  <div class="p-3 bg-slate-800/60 border border-slate-700/50 rounded-xl flex items-center justify-between">
                    <div class="flex items-center gap-3">
                      <div class="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </div>
                      <div class="text-left">
                        <div class="text-xs font-bold text-slate-200">Tumpukan Sampah</div>
                        <div class="text-[10px] text-slate-400">Kebersihan</div>
                      </div>
                    </div>
                    <span class="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full">Diproses</span>
                  </div>

                  <div class="p-3 bg-slate-800/60 border border-slate-700/50 rounded-xl flex items-center justify-between">
                    <div class="flex items-center gap-3">
                      <div class="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                      <div class="text-left">
                        <div class="text-xs font-bold text-slate-200">Lampu Jalan Padam</div>
                        <div class="text-[10px] text-slate-400">Keamanan</div>
                      </div>
                    </div>
                    <span class="text-[10px] font-bold text-slate-400 bg-slate-500/10 px-2 py-0.5 rounded-full">Menunggu</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Statistics Section -->
    <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="bg-white border border-slate-100 p-6 rounded-2xl text-center shadow-sm hover:shadow-md transition-shadow">
          <p class="text-3xl font-extrabold text-brand-600 font-heading">{{ stats.total }}</p>
          <p class="text-sm font-semibold text-slate-500 mt-1.5">Total Pengaduan</p>
        </div>
        <div class="bg-white border border-slate-100 p-6 rounded-2xl text-center shadow-sm hover:shadow-md transition-shadow">
          <p class="text-3xl font-extrabold text-amber-600 font-heading">{{ stats.pending + stats.processing }}</p>
          <p class="text-sm font-semibold text-slate-500 mt-1.5">Sedang Ditangani</p>
        </div>
        <div class="bg-white border border-slate-100 p-6 rounded-2xl text-center shadow-sm hover:shadow-md transition-shadow">
          <p class="text-3xl font-extrabold text-emerald-600 font-heading">{{ stats.completed }}</p>
          <p class="text-sm font-semibold text-slate-500 mt-1.5">Laporan Selesai</p>
        </div>
        <div class="bg-white border border-slate-100 p-6 rounded-2xl text-center shadow-sm hover:shadow-md transition-shadow">
          <p class="text-3xl font-extrabold text-blue-600 font-heading">4 Jam</p>
          <p class="text-sm font-semibold text-slate-500 mt-1.5">Respon Cepat Petugas</p>
        </div>
      </div>
    </section>

    <!-- How It Works Section -->
    <section id="cara-kerja" class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="text-center space-y-4 max-w-2xl mx-auto">
        <h2 class="text-3xl font-bold text-slate-800 font-heading tracking-tight">Alur Penyampaian Pengaduan</h2>
        <p class="text-slate-500 leading-relaxed">Ikuti 4 langkah mudah untuk melaporkan masalah publik di sekitar Anda</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mt-12 relative">
        <div class="space-y-4 text-center">
          <div class="mx-auto h-16 w-16 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-2xl shadow-sm border border-brand-100/50">1</div>
          <h3 class="text-lg font-bold text-slate-800 font-heading">Tulis Laporan</h3>
          <p class="text-sm text-slate-500 leading-relaxed px-4">Tulis judul pengaduan, pilih kategori, deskripsikan kronologi, masukkan lokasi, serta sertakan foto bukti valid.</p>
        </div>

        <div class="space-y-4 text-center">
          <div class="mx-auto h-16 w-16 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-2xl shadow-sm border border-brand-100/50">2</div>
          <h3 class="text-lg font-bold text-slate-800 font-heading">Verifikasi</h3>
          <p class="text-sm text-slate-500 leading-relaxed px-4">Laporan Anda akan ditinjau dan divalidasi oleh petugas administrator untuk dicocokkan keaslian datanya.</p>
        </div>

        <div class="space-y-4 text-center">
          <div class="mx-auto h-16 w-16 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-2xl shadow-sm border border-brand-100/50">3</div>
          <h3 class="text-lg font-bold text-slate-800 font-heading">Tindak Lanjut</h3>
          <p class="text-sm text-slate-500 leading-relaxed px-4">Petugas lapangan ditugaskan langsung ke lokasi kejadian untuk menangani permasalahan Anda.</p>
        </div>

        <div class="space-y-4 text-center">
          <div class="mx-auto h-16 w-16 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-2xl shadow-sm border border-brand-100/50">4</div>
          <h3 class="text-lg font-bold text-slate-800 font-heading">Selesai</h3>
          <p class="text-sm text-slate-500 leading-relaxed px-4">Laporan ditutup dengan status selesai setelah masalah diperbaiki, disertai dokumentasi penanganan.</p>
        </div>
      </div>
    </section>

    <!-- Recent Public Reports -->
    <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between border-b border-slate-200 pb-5">
        <div>
          <h2 class="text-2xl font-bold text-slate-800 font-heading tracking-tight">Daftar Pengaduan Terkini</h2>
          <p class="text-slate-500 text-sm mt-1">Daftar pengaduan yang diajukan oleh masyarakat umum secara transparan.</p>
        </div>
        <NuxtLink :to="db.currentUser.value ? dashboardRoute : '/auth/login'" class="text-sm font-bold text-brand-600 hover:text-brand-500 transition-colors flex items-center gap-1">
          Buat Laporan Baru
          <span aria-hidden="true">&rarr;</span>
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        <div v-for="item in recentComplaints" :key="item.id" class="flex flex-col bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
          <!-- Category and Date -->
          <div class="px-5 py-4 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
            <span class="text-xs font-semibold bg-brand-50 text-brand-700 px-2.5 py-1 rounded-md">{{ item.category }}</span>
            <span class="text-xs text-slate-400">{{ formatDate(item.created_at) }}</span>
          </div>

          <!-- Title and Description -->
          <div class="p-5 flex-grow space-y-3">
            <h3 class="font-bold text-slate-800 leading-snug line-clamp-1 font-heading">{{ item.title }}</h3>
            <p class="text-sm text-slate-500 leading-relaxed line-clamp-3">{{ item.description }}</p>
            <div class="flex items-center gap-1.5 text-xs text-slate-400">
              <svg class="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span class="truncate">{{ item.location }}</span>
            </div>
          </div>

          <!-- Image preview if exists -->
          <div v-if="item.image_url" class="px-5 pb-4">
            <div class="h-32 rounded-xl overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center">
              <img :src="item.image_url" alt="Foto bukti" class="h-full w-full object-cover" />
            </div>
          </div>

          <!-- Bottom bar (Status badge and Trigger) -->
          <div class="px-5 py-4 border-t border-slate-50 flex items-center justify-between bg-slate-50/20">
            <BadgeStatus :status="item.status" />
            <button @click="openDetails(item)" class="text-xs font-bold text-brand-600 hover:text-brand-700 transition-colors flex items-center gap-1 cursor-pointer">
              Detail Laporan
              <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>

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
import { ref, computed } from 'vue'
import { useDb, type Complaint } from '../composables/useDb'
import BadgeStatus from '../components/BadgeStatus.vue'
import ReportDetailModal from '../components/ReportDetailModal.vue'

const db = useDb()

// Selected complaint for modal details
const modalOpen = ref(false)
const selectedComplaint = ref<any>(null)

const stats = computed(() => db.getStatistics.value)

// Show first 6 reports ordered by date
const recentComplaints = computed(() => {
  return db.complaints.value.slice(0, 6)
})

const dashboardRoute = computed(() => {
  if (!db.currentUser.value) return '/auth/login'
  const role = db.currentUser.value.role
  if (role === 'admin') return '/dashboard/admin'
  if (role === 'petugas') return '/dashboard/officer'
  return '/dashboard/citizen'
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
  // trigger reactivity refresh on listings
  db.initDb()
}
</script>
