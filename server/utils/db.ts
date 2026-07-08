import mysql from 'mysql2/promise'

let pool: mysql.Pool | null = null

export async function initDatabaseConnection() {
  // Hubungkan ke MySQL tanpa memilih database terlebih dahulu
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306'),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || ''
  })
  
  // Buat database jika belum ada
  await connection.query('CREATE DATABASE IF NOT EXISTS `pengaduan_masyarakat` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci')
  await connection.end()
}

export function getDbPool() {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306'),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_DATABASE || 'pengaduan_masyarakat',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    })
  }
  return pool
}

export async function executeQuery(sql: string, params?: any[]): Promise<any> {
  const db = getDbPool()
  const [results] = await db.execute(sql, params)
  return results
}
