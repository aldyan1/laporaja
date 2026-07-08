import { ref, computed } from 'vue'

export interface Profile {
  id: string
  email: string
  full_name: string
  role: 'masyarakat' | 'petugas' | 'admin'
  status: 'active' | 'inactive'
  created_at: string
}

export interface Complaint {
  id: string
  user_id: string
  user_name?: string
  user_email?: string
  title: string
  category: 'Infrastruktur' | 'Kebersihan' | 'Keamanan' | 'Pelayanan Publik' | 'Lingkungan' | 'Lainnya'
  location: string
  description: string
  image_url: string | null
  status: 'Menunggu Verifikasi' | 'Diproses' | 'Selesai' | 'Ditolak'
  officer_id: string | null
  officer_name?: string | null
  follow_up_notes: string | null
  created_at: string
  updated_at: string
}

// Global shared state for reactivity across layout and pages
const isLoaded = ref(false)
const profiles = ref<Profile[]>([])
const complaints = ref<Complaint[]>([])
const currentUser = ref<Profile | null>(null)

export const useDb = () => {

  const fetchComplaints = async () => {
    try {
      const data = await $fetch<Complaint[]>('/api/reports')
      complaints.value = data || []
    } catch (e) {
      console.error('Gagal mengambil data pengaduan:', e)
    }
  }

  const fetchProfiles = async () => {
    try {
      const data = await $fetch<Profile[]>('/api/users')
      profiles.value = data || []
    } catch (e) {
      console.error('Gagal mengambil data profil pengguna:', e)
    }
  }

  // Load session and complaints from backend
  const initDb = async () => {
    if (typeof window === 'undefined') return
    if (isLoaded.value) return // already loaded

    // Load session
    const storedUser = localStorage.getItem('la_session')
    if (storedUser) {
      currentUser.value = JSON.parse(storedUser)
    }

    // Load data
    await fetchComplaints()
    if (currentUser.value?.role === 'admin') {
      await fetchProfiles()
    }

    isLoaded.value = true
  }

  // Initialize DB on client side
  if (typeof window !== 'undefined' && !isLoaded.value) {
    initDb()
  }

  // --- AUTHENTICATION METHODS ---
  
  const login = async (email: string, passwordStr: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await $fetch<{ success: boolean; user: Profile; error?: string }>('/api/auth/login', {
        method: 'POST',
        body: { email, password: passwordStr }
      })

      if (res.success && res.user) {
        currentUser.value = res.user
        localStorage.setItem('la_session', JSON.stringify(res.user))
        
        // Sync lists
        await fetchComplaints()
        if (res.user.role === 'admin') {
          await fetchProfiles()
        }
        return { success: true }
      }
      return { success: false, error: 'Terjadi kesalahan sistem.' }
    } catch (e: any) {
      return { success: false, error: e.data?.statusMessage || 'Kredensial salah atau koneksi gagal.' }
    }
  }

  const register = async (fullName: string, email: string, passwordStr: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await $fetch<{ success: boolean; user: Profile; error?: string }>('/api/auth/register', {
        method: 'POST',
        body: { fullName, email, password: passwordStr }
      })

      if (res.success && res.user) {
        currentUser.value = res.user
        localStorage.setItem('la_session', JSON.stringify(res.user))
        await fetchComplaints()
        return { success: true }
      }
      return { success: false, error: 'Registrasi gagal.' }
    } catch (e: any) {
      return { success: false, error: e.data?.statusMessage || 'Registrasi gagal. Cek koneksi Anda.' }
    }
  }

  const logout = async () => {
    currentUser.value = null
    if (typeof window !== 'undefined') {
      localStorage.removeItem('la_session')
    }
  }

  // --- COMPLAINTS METHODS ---
  
  const createComplaint = async (
    title: string, 
    category: Complaint['category'], 
    location: string, 
    description: string, 
    imageBase64: string | null
  ): Promise<{ success: boolean; data?: Complaint; error?: string }> => {
    if (!currentUser.value) {
      return { success: false, error: 'Sesi habis, silakan login kembali.' }
    }

    try {
      const res = await $fetch<{ success: boolean; data?: Complaint; error?: string }>('/api/reports', {
        method: 'POST',
        body: {
          userId: currentUser.value.id,
          title,
          category,
          location,
          description,
          imageUrl: imageBase64
        }
      })

      if (res.success && res.data) {
        await fetchComplaints()
        return { success: true, data: res.data }
      }
      return { success: false, error: res.error || 'Gagal mengirim pengaduan.' }
    } catch (e: any) {
      return { success: false, error: e.data?.statusMessage || 'Gagal mengirim pengaduan. Cek koneksi.' }
    }
  }

  const updateComplaintStatus = async (
    complaintId: string, 
    status: Complaint['status'], 
    notes: string | null
  ): Promise<{ success: boolean; error?: string }> => {
    if (!currentUser.value || (currentUser.value.role !== 'petugas' && currentUser.value.role !== 'admin')) {
      return { success: false, error: 'Anda tidak memiliki otoritas untuk memperbarui status.' }
    }

    try {
      const res = await $fetch<{ success: boolean; error?: string }>('/api/reports/status', {
        method: 'PATCH',
        body: {
          complaintId,
          status,
          notes,
          officerId: currentUser.value.id
        }
      })

      if (res.success) {
        await fetchComplaints()
        return { success: true }
      }
      return { success: false, error: res.error || 'Gagal memperbarui status.' }
    } catch (e: any) {
      return { success: false, error: e.data?.statusMessage || 'Gagal memperbarui status.' }
    }
  }

  // Get active user's complaints
  const userComplaints = computed((): Complaint[] => {
    if (!currentUser.value) return []
    return complaints.value.filter(c => c.user_id === currentUser.value?.id)
  })

  // --- ADMIN MANAGEMENT METHODS ---
  
  const createOfficerProfile = async (fullName: string, email: string, passwordStr: string): Promise<{ success: boolean; error?: string }> => {
    if (!currentUser.value || currentUser.value.role !== 'admin') {
      return { success: false, error: 'Akses ditolak.' }
    }

    try {
      const res = await $fetch<{ success: boolean; error?: string }>('/api/users/officer', {
        method: 'POST',
        body: { fullName, email, password: passwordStr }
      })

      if (res.success) {
        await fetchProfiles()
        return { success: true }
      }
      return { success: false, error: 'Gagal membuat akun petugas.' }
    } catch (e: any) {
      return { success: false, error: e.data?.statusMessage || 'Gagal membuat akun petugas.' }
    }
  }

  const toggleUserStatus = async (userId: string): Promise<{ success: boolean; error?: string }> => {
    if (!currentUser.value || currentUser.value.role !== 'admin') {
      return { success: false, error: 'Akses ditolak.' }
    }

    try {
      const res = await $fetch<{ success: boolean; error?: string }>('/api/users/status', {
        method: 'PATCH',
        body: { userId }
      })

      if (res.success) {
        await fetchProfiles()
        return { success: true }
      }
      return { success: false, error: 'Gagal mengubah status pengguna.' }
    } catch (e: any) {
      return { success: false, error: e.data?.statusMessage || 'Gagal mengubah status pengguna.' }
    }
  }

  // --- STATISTICS METHODS ---
  
  const getStatistics = computed(() => {
    const total = complaints.value.length
    const pending = complaints.value.filter(c => c.status === 'Menunggu Verifikasi').length
    const processing = complaints.value.filter(c => c.status === 'Diproses').length
    const completed = complaints.value.filter(c => c.status === 'Selesai').length
    const rejected = complaints.value.filter(c => c.status === 'Ditolak').length

    return {
      total,
      pending,
      processing,
      completed,
      rejected,
      // Categories statistics
      categories: {
        Infrastruktur: complaints.value.filter(c => c.category === 'Infrastruktur').length,
        Kebersihan: complaints.value.filter(c => c.category === 'Kebersihan').length,
        Keamanan: complaints.value.filter(c => c.category === 'Keamanan').length,
        'Pelayanan Publik': complaints.value.filter(c => c.category === 'Pelayanan Publik').length,
        Lingkungan: complaints.value.filter(c => c.category === 'Lingkungan').length,
        Lainnya: complaints.value.filter(c => c.category === 'Lainnya').length
      }
    }
  })

  return {
    isLoaded,
    profiles,
    complaints,
    userComplaints,
    currentUser,
    login,
    register,
    logout,
    createComplaint,
    updateComplaintStatus,
    createOfficerProfile,
    toggleUserStatus,
    getStatistics
  }
}
