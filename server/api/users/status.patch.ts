import { defineEventHandler, readBody, createError } from 'h3'
import { executeQuery } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { userId } = body

  if (!userId) {
    throw createError({
      statusCode: 400,
      statusMessage: 'ID Pengguna wajib diisi.'
    })
  }

  // Cek apakah user ada
  const existing: any = await executeQuery('SELECT role, status FROM `users` WHERE id = ?', [userId])
  if (existing.length === 0) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Pengguna tidak ditemukan.'
    })
  }

  const user = existing[0]

  if (user.role === 'admin') {
    throw createError({
      statusCode: 400,
      statusMessage: 'Tidak dapat menonaktifkan akun Administrator.'
    })
  }

  const newStatus = user.status === 'active' ? 'inactive' : 'active'

  // Update status
  await executeQuery('UPDATE `users` SET status = ? WHERE id = ?', [newStatus, userId])

  return {
    success: true
  }
})
