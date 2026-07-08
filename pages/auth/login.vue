<template>
  <div class="min-h-[calc(100vh-16rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl border border-slate-100 shadow-xl relative overflow-hidden">
      <!-- Top glow decoration -->
      <div class="absolute -top-10 -right-10 w-32 h-32 bg-brand-500/10 rounded-full blur-2xl"></div>

      <!-- Header -->
      <div class="text-center">
        <div class="mx-auto flex items-center justify-center h-12 w-12 rounded-xl bg-brand-50 text-brand-600 border border-brand-100/50 shadow-sm">
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </div>
        <h2 class="mt-4 text-3xl font-extrabold text-slate-800 font-heading tracking-tight">Selamat Datang</h2>
        <p class="mt-2 text-sm text-slate-500">Masuk untuk mengadukan laporan atau menindaklanjuti progres pengaduan.</p>
      </div>

      <!-- Form -->
      <form class="mt-8 space-y-6" @submit.prevent="handleLogin">
        <!-- Error Alert -->
        <div v-if="errorMessage" class="rounded-xl bg-rose-50 border border-rose-100 p-4 text-sm text-rose-700 flex items-start gap-2.5">
          <svg class="h-5 w-5 shrink-0 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span class="font-medium">{{ errorMessage }}</span>
        </div>

        <div class="space-y-4">
          <div>
            <label for="email-address" class="block text-sm font-semibold text-slate-700">Email</label>
            <input id="email-address" v-model="email" name="email" type="email" autocomplete="email" required placeholder="Masukkan email Anda" class="mt-1.5 block w-full rounded-xl border border-slate-300 px-3 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:ring-brand-500 shadow-sm" />
          </div>

          <div>
            <div class="flex items-center justify-between">
              <label for="password" class="block text-sm font-semibold text-slate-700">Password</label>
            </div>
            <input id="password" v-model="password" name="password" type="password" autocomplete="current-password" required placeholder="Masukkan password Anda" class="mt-1.5 block w-full rounded-xl border border-slate-300 px-3 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:ring-brand-500 shadow-sm" />
          </div>
        </div>

        <div>
          <button type="submit" :disabled="isLoading" class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-brand-600 hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 shadow-md shadow-brand-500/10 hover:shadow-brand-500/20 disabled:opacity-50 transition-all cursor-pointer">
            {{ isLoading ? 'Memproses...' : 'Masuk ke Sistem' }}
          </button>
        </div>

        <div class="text-center text-sm text-slate-500 pt-2 border-t border-slate-100">
          Belum punya akun? 
          <NuxtLink to="/auth/register" class="font-bold text-brand-600 hover:text-brand-500 transition-colors">Daftar Masyarakat</NuxtLink>
        </div>
      </form>

      <!-- Testing Helper Section -->
      <div class="mt-8 border-t border-slate-100 pt-6">
        <p class="text-xs font-bold text-slate-400 uppercase tracking-wider text-center">Akun Demo (Klik untuk Isi Instan)</p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-4">
          <button @click="fillCredentials('citizen1@laporaja.id', 'password123')" class="px-3 py-2 bg-slate-50 border border-slate-200/60 rounded-xl text-xs text-slate-600 hover:bg-brand-50 hover:text-brand-700 hover:border-brand-200 transition-all font-medium flex flex-col items-center">
            <span>Masyarakat</span>
            <span class="text-[10px] text-slate-400 mt-0.5">citizen1@laporaja.id</span>
          </button>
          <button @click="fillCredentials('petugas1@laporaja.id', 'password123')" class="px-3 py-2 bg-slate-50 border border-slate-200/60 rounded-xl text-xs text-slate-600 hover:bg-brand-50 hover:text-brand-700 hover:border-brand-200 transition-all font-medium flex flex-col items-center">
            <span>Petugas Lapangan</span>
            <span class="text-[10px] text-slate-400 mt-0.5">petugas1@laporaja.id</span>
          </button>
          <button @click="fillCredentials('admin@laporaja.id', 'password123')" class="px-3 py-2 bg-slate-50 border border-slate-200/60 rounded-xl text-xs text-slate-600 hover:bg-brand-50 hover:text-brand-700 hover:border-brand-200 transition-all font-medium flex flex-col items-center">
            <span>Administrator</span>
            <span class="text-[10px] text-slate-400 mt-0.5">admin@laporaja.id</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useDb } from '../../composables/useDb'
import { useRouter } from '#app'

const db = useDb()
const router = useRouter()

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const isLoading = ref(false)

const fillCredentials = (mEmail: string, mPass: string) => {
  email.value = mEmail
  password.value = mPass
  errorMessage.value = ''
}

const handleLogin = async () => {
  isLoading.value = true
  errorMessage.value = ''
  
  try {
    const res = await db.login(email.value.trim(), password.value)
    if (res.success) {
      const user = db.currentUser.value
      if (user) {
        if (user.role === 'admin') {
          router.push('/dashboard/admin')
        } else if (user.role === 'petugas') {
          router.push('/dashboard/officer')
        } else {
          router.push('/dashboard/citizen')
        }
      }
    } else {
      errorMessage.value = res.error || 'Login gagal.'
    }
  } catch (err) {
    console.error(err)
    errorMessage.value = 'Terjadi kesalahan sistem.'
  } finally {
    isLoading.value = false
  }
}
</script>
