import { defineNitroPlugin } from 'nitropack/runtime'
import { initDatabaseConnection, executeQuery } from '../utils/db'

export default defineNitroPlugin(async (nitroApp) => {
  console.log('[MySQL Seeder] Menyiapkan database lokal...')
  try {
    // 1. Pastikan database terbuat
    await initDatabaseConnection()
    
    // 2. Buat tabel users jika belum ada
    await executeQuery(`
      CREATE TABLE IF NOT EXISTS \`users\` (
        \`id\` VARCHAR(50) NOT NULL,
        \`email\` VARCHAR(100) NOT NULL UNIQUE,
        \`password\` VARCHAR(255) NOT NULL,
        \`full_name\` VARCHAR(100) NOT NULL,
        \`role\` ENUM('masyarakat', 'petugas', 'admin') NOT NULL DEFAULT 'masyarakat',
        \`status\` ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
        \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `)

    // 3. Buat tabel complaints jika belum ada
    await executeQuery(`
      CREATE TABLE IF NOT EXISTS \`complaints\` (
        \`id\` VARCHAR(50) NOT NULL,
        \`user_id\` VARCHAR(50) NOT NULL,
        \`title\` VARCHAR(255) NOT NULL,
        \`category\` VARCHAR(50) NOT NULL,
        \`location\` VARCHAR(255) NOT NULL,
        \`description\` TEXT NOT NULL,
        \`image_url\` LONGTEXT DEFAULT NULL,
        \`status\` VARCHAR(50) NOT NULL DEFAULT 'Menunggu Verifikasi',
        \`officer_id\` VARCHAR(50) DEFAULT NULL,
        \`follow_up_notes\` TEXT DEFAULT NULL,
        \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        \`updated_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (\`id\`),
        CONSTRAINT \`fk_complaints_user\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`id\`) ON DELETE CASCADE ON UPDATE CASCADE,
        CONSTRAINT \`fk_complaints_officer\` FOREIGN KEY (\`officer_id\`) REFERENCES \`users\` (\`id\`) ON DELETE SET NULL ON UPDATE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `)

    console.log('[MySQL Seeder] Mengecek kebutuhan seeding data...')
    
    // 4. Cek apakah tabel users kosong
    const usersCount: any = await executeQuery('SELECT COUNT(*) as count FROM `users`')
    if (usersCount[0].count === 0) {
      console.log('[MySQL Seeder] Menyuntikkan data akun awal (seeding)...')
      
      const defaultUsers = [
        { id: 'usr-admin-1', email: 'admin@laporaja.id', password: 'password123', full_name: 'Hendra Wijaya', role: 'admin', status: 'active' },
        { id: 'usr-petugas-1', email: 'petugas1@laporaja.id', password: 'password123', full_name: 'Budi Santoso', role: 'petugas', status: 'active' },
        { id: 'usr-petugas-2', email: 'petugas2@laporaja.id', password: 'password123', full_name: 'Siti Aminah', role: 'petugas', status: 'active' },
        { id: 'usr-masyarakat-1', email: 'citizen1@laporaja.id', password: 'password123', full_name: 'Ahmad Budiman', role: 'masyarakat', status: 'active' }
      ]

      for (const u of defaultUsers) {
        await executeQuery(
          'INSERT INTO `users` (id, email, password, full_name, role, status) VALUES (?, ?, ?, ?, ?, ?)',
          [u.id, u.email, u.password, u.full_name, u.role, u.status]
        )
      }
    }

    // 5. Cek apakah tabel complaints kosong
    const complaintsCount: any = await executeQuery('SELECT COUNT(*) as count FROM `complaints`')
    if (complaintsCount[0].count === 0) {
      console.log('[MySQL Seeder] Menyuntikkan data laporan sampel (seeding)...')
      
      const defaultComplaints = [
        {
          id: 'rep-001',
          user_id: 'usr-masyarakat-1',
          title: 'Jalan Rusak dan Berlubang di Jl. Sudirman',
          category: 'Infrastruktur',
          location: 'Jl. Sudirman No. 12, depan Halte Busway, Jakarta Selatan',
          description: 'Terdapat lubang besar berdiameter 1 meter dengan kedalaman sekitar 15 cm di lajur tengah. Sangat membahayakan bagi pengendara sepeda motor, terutama saat malam hari karena penerangan jalan minim.',
          image_url: 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?q=80&w=600&auto=format&fit=crop',
          status: 'Menunggu Verifikasi',
          officer_id: null,
          follow_up_notes: null
        },
        {
          id: 'rep-002',
          user_id: 'usr-masyarakat-1',
          title: 'Tumpukan Sampah Liar Meluap ke Jalan',
          category: 'Kebersihan',
          location: 'Samping Pasar Baru, pintu masuk area trotoar, Jakarta Pusat',
          description: 'Banyak pedagang dan warga luar membuang sampah di area trotoar samping pasar. Akibatnya sampah menumpuk setinggi 1.5 meter, menyebarkan bau busuk ke pemukiman warga sekitar, dan memakan bahu jalan.',
          image_url: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?q=80&w=600&auto=format&fit=crop',
          status: 'Diproses',
          officer_id: 'usr-petugas-1',
          follow_up_notes: 'Petugas kebersihan setempat telah dihubungi dan armada truk pengangkut sampah sedang dijadwalkan untuk mengangkut seluruh tumpukan sampah sore ini.'
        },
        {
          id: 'rep-003',
          user_id: 'usr-masyarakat-1',
          title: 'Lampu Penerangan Jalan Utama Gang Melati Mati Total',
          category: 'Infrastruktur',
          location: 'Jl. Melati Raya RT 05/RW 11, Kel. Palmerah, Jakarta Barat',
          description: 'Sudah 5 hari lampu PJU di pertigaan gang utama padam. Jalanan menjadi sangat gelap gulita setelah jam 6 sore, meningkatkan potensi aksi kriminal begal motor dan pencurian kendaraan bermotor.',
          image_url: 'https://images.unsplash.com/photo-1509024644558-2f56ce76c490?q=80&w=600&auto=format&fit=crop',
          status: 'Selesai',
          officer_id: 'usr-petugas-2',
          follow_up_notes: 'Petugas PLN unit pelayanan terdekat telah melakukan perbaikan kabel sirkuit dan mengganti bohlam LED jalan dengan yang baru pada hari Selasa siang. Lampu jalan kini menyala normal.'
        }
      ]

      for (const c of defaultComplaints) {
        await executeQuery(
          'INSERT INTO `complaints` (id, user_id, title, category, location, description, image_url, status, officer_id, follow_up_notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
          [c.id, c.user_id, c.title, c.category, c.location, c.description, c.image_url, c.status, c.officer_id, c.follow_up_notes]
        )
      }
    }
    
    console.log('[MySQL Seeder] Database dan tabel LaporAja telah siap!')
  } catch (error) {
    console.error('[MySQL Seeder] Gagal memicu inisialisasi database. Pastikan XAMPP MySQL Anda sudah AKTIF:', error)
  }
})
