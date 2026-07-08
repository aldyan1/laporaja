<template>
  <div class="min-h-screen bg-slate-50 flex flex-col font-sans">
    <!-- Navbar -->
    <header class="sticky top-0 z-40 w-full border-b border-slate-100 bg-white/80 backdrop-blur-md transition-all duration-300">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex h-16 items-center justify-between">
          <!-- Logo -->
          <div class="flex items-center">
            <NuxtLink to="/" class="flex items-center gap-2.5 group">
              <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 shadow-md shadow-brand-500/20 group-hover:scale-105 transition-all duration-300">
                <svg class="h-5.5 w-5.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <span class="text-xl font-extrabold text-slate-800 font-heading tracking-tight">Lapor<span class="text-brand-600 bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">Aja</span></span>
            </NuxtLink>
          </div>

          <!-- Nav Links & Auth Button -->
          <nav class="hidden md:flex items-center gap-6">
            <NuxtLink to="/" class="text-sm font-semibold text-slate-600 hover:text-brand-600 transition-colors">Beranda</NuxtLink>
            
            <template v-if="db.currentUser.value">
              <NuxtLink :to="dashboardRoute" class="text-sm font-semibold text-slate-600 hover:text-brand-600 transition-colors">Dashboard</NuxtLink>
              <div class="h-4 w-px bg-slate-200"></div>
              
              <!-- Session Profile Pill -->
              <div class="flex items-center gap-3 bg-slate-50 border border-slate-100 pl-3 pr-4 py-1.5 rounded-full">
                <div class="flex h-7 w-7 items-center justify-center rounded-full bg-brand-100 text-brand-700 text-xs font-bold font-heading uppercase">
                  {{ db.currentUser.value.full_name[0] }}
                </div>
                <div class="flex flex-col text-left">
                  <span class="text-xs font-bold text-slate-700 max-w-[120px] truncate leading-tight">{{ db.currentUser.value.full_name }}</span>
                  <span class="text-[10px] font-semibold text-brand-600 uppercase tracking-wider leading-none mt-0.5">{{ db.currentUser.value.role }}</span>
                </div>
              </div>

              <button @click="handleLogout" class="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-rose-600 transition-colors cursor-pointer">
                <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Keluar
              </button>
            </template>

            <template v-else>
              <NuxtLink to="/auth/login" class="text-sm font-semibold text-slate-600 hover:text-brand-600 transition-colors">Masuk</NuxtLink>
              <NuxtLink to="/auth/register" class="inline-flex justify-center rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 shadow-brand-500/10 hover:shadow-brand-500/20 transition-all duration-300">
                Daftar
              </NuxtLink>
            </template>
          </nav>

          <!-- Mobile menu button -->
          <div class="flex md:hidden">
            <button @click="mobileMenuOpen = !mobileMenuOpen" class="inline-flex items-center justify-center rounded-lg p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors">
              <svg v-if="!mobileMenuOpen" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg v-else class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Menu -->
      <transition enter-active-class="transition duration-150 ease-out" enter-from-class="transform scale-95 opacity-0" enter-to-class="transform scale-100 opacity-100" leave-active-class="transition duration-100 ease-in" leave-from-class="transform scale-100 opacity-100" leave-to-class="transform scale-95 opacity-0">
        <div v-if="mobileMenuOpen" class="md:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-3 shadow-inner">
          <NuxtLink to="/" @click="mobileMenuOpen = false" class="block rounded-lg px-3 py-2 text-base font-semibold text-slate-700 hover:bg-slate-50 hover:text-brand-600 transition-colors">Beranda</NuxtLink>
          
          <template v-if="db.currentUser.value">
            <NuxtLink :to="dashboardRoute" @click="mobileMenuOpen = false" class="block rounded-lg px-3 py-2 text-base font-semibold text-slate-700 hover:bg-slate-50 hover:text-brand-600 transition-colors">Dashboard</NuxtLink>
            
            <div class="h-px bg-slate-100 my-2"></div>
            
            <div class="flex items-center gap-3 px-3 py-2">
              <div class="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-brand-700 text-sm font-bold font-heading uppercase">
                {{ db.currentUser.value.full_name[0] }}
              </div>
              <div>
                <div class="text-sm font-bold text-slate-800 leading-tight">{{ db.currentUser.value.full_name }}</div>
                <div class="text-xs font-semibold text-brand-600 uppercase tracking-wider mt-0.5">{{ db.currentUser.value.role }}</div>
              </div>
            </div>

            <button @click="handleLogoutMobile" class="w-full text-left inline-flex items-center gap-2 rounded-lg px-3 py-2 text-base font-semibold text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Keluar
            </button>
          </template>
          <template v-else>
            <div class="h-px bg-slate-100 my-2"></div>
            <NuxtLink to="/auth/login" @click="mobileMenuOpen = false" class="block rounded-lg px-3 py-2 text-base font-semibold text-slate-700 hover:bg-slate-50 hover:text-brand-600 transition-colors">Masuk</NuxtLink>
            <NuxtLink to="/auth/register" @click="mobileMenuOpen = false" class="block w-full text-center rounded-xl bg-brand-600 px-4 py-2.5 text-base font-semibold text-white shadow-sm hover:bg-brand-700 transition-colors">
              Daftar
            </NuxtLink>
          </template>
        </div>
      </transition>
    </header>

    <!-- Main Content Area -->
    <main class="flex-grow">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-slate-900 text-slate-400 border-t border-slate-800">
      <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div class="flex items-center gap-2">
              <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white font-bold">
                L
              </div>
              <span class="text-lg font-bold text-white font-heading tracking-wide">LaporAja</span>
            </div>
            <p class="mt-4 text-sm text-slate-400 leading-relaxed">
              Layanan aspirasi dan pengaduan online masyarakat terpadu. Laporkan segala keluhan, kritik, dan permasalahan lingkungan Anda secara langsung dan cepat.
            </p>
          </div>
          <div>
            <h4 class="text-sm font-semibold text-slate-200 uppercase tracking-wider">Kategori Laporan</h4>
            <ul class="mt-4 space-y-2 text-sm">
              <li>Infrastruktur</li>
              <li>Kebersihan</li>
              <li>Keamanan</li>
              <li>Pelayanan Publik</li>
              <li>Lingkungan</li>
            </ul>
          </div>
          <div>
            <h4 class="text-sm font-semibold text-slate-200 uppercase tracking-wider">Hubungi Kami</h4>
            <p class="mt-4 text-sm leading-relaxed">
              Email: support@laporaja.id<br>
              Telepon: (021) 123456<br>
              Jam Kerja: Senin - Jumat, 08.00 - 17.00 WIB
            </p>
          </div>
        </div>
        <div class="mt-8 border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>&copy; 2026 LaporAja. Hak Cipta Dilindungi.</p>
          <p>Mendukung Transparansi & Pelayanan Publik yang Lebih Baik</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useDb } from '../composables/useDb'
import { useRouter } from '#app'

const db = useDb()
const router = useRouter()
const mobileMenuOpen = ref(false)

const dashboardRoute = computed(() => {
  if (!db.currentUser.value) return '/'
  
  const role = db.currentUser.value.role
  if (role === 'admin') return '/dashboard/admin'
  if (role === 'petugas') return '/dashboard/officer'
  return '/dashboard/citizen'
})

const handleLogout = async () => {
  await db.logout()
  router.push('/')
}

const handleLogoutMobile = async () => {
  mobileMenuOpen.value = false
  await handleLogout()
}
</script>
