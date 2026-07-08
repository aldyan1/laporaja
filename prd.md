1. Ringkasan Produk

LaporAja adalah aplikasi web yang dirancang untuk memfasilitasi masyarakat dalam menyampaikan pengaduan terkait pelayanan publik, fasilitas umum, lingkungan, keamanan, dan permasalahan sosial lainnya. Sistem memungkinkan pengguna mengirim laporan secara online dengan bukti foto serta memantau perkembangan penanganan laporan melalui fitur pelacakan status.

Petugas dapat menerima, memverifikasi, memproses, dan memperbarui status laporan melalui dashboard administrasi yang terintegrasi.

2. Latar Belakang

Proses penyampaian pengaduan masyarakat sering kali masih dilakukan secara manual sehingga menyebabkan keterlambatan penanganan, kurangnya transparansi, dan sulitnya masyarakat mengetahui perkembangan laporan yang telah diajukan.

Dengan adanya sistem pengaduan berbasis web, proses pelaporan dapat dilakukan secara cepat, terdokumentasi, dan transparan sehingga meningkatkan kualitas pelayanan kepada masyarakat.

3. Tujuan Sistem
Tujuan Utama

Menyediakan platform digital untuk pengelolaan pengaduan masyarakat secara efektif dan transparan.

Tujuan Khusus
Memudahkan masyarakat dalam mengirim laporan.
Menyimpan data laporan secara terpusat.
Mempermudah petugas dalam mengelola laporan.
Menyediakan fitur pelacakan status laporan.
Mengurangi proses administrasi manual.
4. Target Pengguna
Masyarakat

Pengguna yang membuat dan memantau laporan.

Petugas

Pengguna yang memverifikasi dan menindaklanjuti laporan.

Administrator

Pengguna yang mengelola sistem dan akun petugas.

5. Teknologi yang Digunakan
Frontend
Nuxt.js 4
Vue.js 3
Tailwind CSS
Backend
Supabase
mysql
Storage
Deployment
Vercel
6. Fitur Utama
A. Modul Autentikasi
Registrasi

Masyarakat dapat membuat akun menggunakan:

Nama lengkap
Email
Password
Login

Pengguna dapat masuk ke sistem menggunakan email dan password.

Logout

Mengakhiri sesi pengguna.

B. Modul Pengaduan
Buat Laporan

Pengguna dapat mengisi:

Judul laporan
Kategori
Lokasi kejadian
Deskripsi kejadian
Upload foto bukti
Kategori Laporan
Infrastruktur
Kebersihan
Keamanan
Pelayanan Publik
Lingkungan
Lainnya
Validasi
Semua field wajib diisi.
Foto maksimal 5 MB.
Format foto JPG, PNG, atau JPEG.
C. Modul Riwayat Pengaduan

Pengguna dapat:

Melihat seluruh laporan yang pernah dibuat.
Melihat detail laporan.
Melihat tanggal pengiriman.
Melihat status laporan.
D. Modul Tracking Status

Status yang tersedia:

Menunggu Verifikasi

Laporan baru dikirim.

Diproses

Petugas sedang menangani laporan.

Selesai

Laporan telah ditindaklanjuti.

Ditolak

Laporan tidak dapat diproses.

Masyarakat dapat memantau perubahan status secara langsung melalui dashboard.

E. Dashboard Petugas
Statistik

Menampilkan:

Total laporan
Menunggu verifikasi
Diproses
Selesai
Ditolak
Manajemen Laporan

Petugas dapat:

Melihat daftar laporan.
Melihat detail laporan.
Melihat foto bukti.
Mengubah status laporan.
Menambahkan catatan tindak lanjut.
F. Dashboard Administrator

Administrator dapat:

Mengelola akun petugas.
Melihat seluruh laporan.
Melihat statistik sistem.
Menonaktifkan akun pengguna.
7. Alur Sistem
Alur Masyarakat
Registrasi akun.
Login.
Membuat laporan.
Mengunggah foto bukti.
Mengirim laporan.
Memantau status laporan.
Menerima informasi hasil penanganan.
Alur Petugas
Login.
Melihat laporan masuk.
Memverifikasi laporan.
Mengubah status menjadi Diproses.
Menambahkan catatan tindak lanjut.
Mengubah status menjadi Selesai atau Ditolak.