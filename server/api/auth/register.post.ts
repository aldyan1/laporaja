import { defineEventHandler, readBody, createError } from 'h3'
import { executeQuery } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { fullName, email, password } = body

  if (!fullName || !email || !password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Semua kolom input wajib diisi.'
    })
  }

  const emailLower = email.toLowerCase()

  // Cek apakah email sudah terdaftar
  const existingUsers: any = await executeQuery(
    'SELECT id FROM `users` WHERE LOWER(email) = ?',
    [emailLower]
  )

  if (existingUsers.length > 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Email sudah terdaftar.'
    })
  }

  // Generate ID baru
  const newId = `usr-masyarakat-${Math.random().toString(36).substring(2, 11)}`

  // Insert user baru
  await executeQuery(
    'INSERT INTO `users` (id, email, password, full_name, role, status) VALUES (?, ?, ?, ?, ?, ?)',
    [newId, emailLower, password, fullName, 'masyarakat', 'active']
  )

  // Ambil user profil yang baru terbuat
  const users: any = await executeQuery(
    'SELECT * FROM `users` WHERE id = ?',
    [newId]
  )

  const user = users[0]
  const { password: _, ...profile } = user

  return {
    success: true,
    user: profile
  }
})
