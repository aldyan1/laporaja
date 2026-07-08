<template>
  <div class="min-h-[calc(100vh-16rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl border border-slate-100 shadow-xl relative overflow-hidden">
      <!-- Top glow decoration -->
      <div class="absolute -top-10 -right-10 w-32 h-32 bg-brand-500/10 rounded-full blur-2xl"></div>

      <!-- Header -->
      <div class="text-center">
        <div class="mx-auto flex items-center justify-center h-12 w-12 rounded-xl bg-brand-50 text-brand-600 border border-brand-100/50 shadow-sm">
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
          </svg>
        </div>
        <h2 class="mt-4 text-3xl font-extrabold text-slate-800 font-heading tracking-tight">Daftar Akun</h2>
        <p class="mt-2 text-sm text-slate-500">Masyarakat dapat mendaftarkan diri secara mandiri untuk dapat mengirimkan pengaduan.</p>
      </div>

      <!-- Form -->
      <form class="mt-8 space-y-5" @submit.prevent="handleRegister">
        <!-- Error Alert -->
        <div v-if="errorMessage" class="rounded-xl bg-rose-50 border border-rose-100 p-4 text-sm text-rose-700 flex items-start gap-2.5">
          <svg class="h-5 w-5 shrink-0 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span class="font-medium">{{ errorMessage }}</span>
        </div>

        <div class="space-y-4">
          <div>
            <label for="full-name" class="block text-sm font-semibold text-slate-700">Nama Lengkap</label>
            <input id="full-name" v-model="fullName" name="name" type="text" required placeholder="Masukkan nama lengkap Anda" class="mt-1.5 block w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:ring-brand-500 shadow-sm" />
          </div>

          <div>
            <label for="email-address" class="block text-sm font-semibold text-slate-700">Email</label>
            <input id="email-address" v-model="email" name="email" type="email" autocomplete="email" required placeholder="Masukkan email Anda" class="mt-1.5 block w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:ring-brand-500 shadow-sm" />
          </div>

          <div>
            <label for="password" class="block text-sm font-semibold text-slate-700">Password</label>
            <input id="password" v-model="password" name="password" type="password" required placeholder="Buat password minimal 6 karakter" class="mt-1.5 block w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:ring-brand-500 shadow-sm" />
          </div>

          <div>
            <label for="confirm-password" class="block text-sm font-semibold text-slate-700">Konfirmasi Password</label>
            <input id="confirm-password" v-model="confirmPassword" name="confirm-password" type="password" required placeholder="Masukkan ulang password Anda" class="mt-1.5 block w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:ring-brand-500 shadow-sm" />
          </div>
        </div>

        <div class="pt-2">
          <button type="submit" :disabled="isLoading" class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-brand-600 hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 shadow-md shadow-brand-500/10 hover:shadow-brand-500/20 disabled:opacity-50 transition-all cursor-pointer">
            {{ isLoading ? 'Membuat Akun...' : 'Daftar Sekarang' }}
          </button>
        </div>

        <div class="text-center text-sm text-slate-500 pt-2 border-t border-slate-100">
          Sudah punya akun? 
          <NuxtLink to="/auth/login" class="font-bold text-brand-600 hover:text-brand-500 transition-colors">Masuk di sini</NuxtLink>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useDb } from '../../composables/useDb'
import { useRouter } from '#app'

const db = useDb()
const router = useRouter()

const fullName = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const errorMessage = ref('')
const isLoading = ref(false)

const handleRegister = async () => {
  errorMessage.value = ''
  
  if (fullName.value.trim().length < 3) {
    errorMessage.value = 'Nama lengkap minimal 3 karakter.'
    return
  }

  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email.value)) {
    errorMessage.value = 'Format email tidak valid.'
    return
  }

  if (password.value.length < 6) {
    errorMessage.value = 'Password minimal 6 karakter.'
    return
  }

  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'Konfirmasi password tidak cocok.'
    return
  }

  isLoading.value = true
  try {
    const res = await db.register(fullName.value.trim(), email.value.trim(), password.value)
    if (res.success) {
      router.push('/dashboard/citizen')
    } else {
      errorMessage.value = res.error || 'Pendaftaran gagal.'
    }
  } catch (err) {
    console.error(err)
    errorMessage.value = 'Terjadi kesalahan sistem.'
  } finally {
    isLoading.value = false
  }
}
</script>
