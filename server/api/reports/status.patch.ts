import { defineEventHandler, readBody, createError } from 'h3'
import { executeQuery } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { complaintId, status, notes, officerId } = body

  if (!complaintId || !status || !officerId) {
    throw createError({
      statusCode: 400,
      statusMessage: 'ID Laporan, Status, dan ID Petugas wajib diisi.'
    })
  }

  // Cek apakah laporan ada
  const existing: any = await executeQuery('SELECT id FROM `complaints` WHERE id = ?', [complaintId])
  if (existing.length === 0) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Laporan tidak ditemukan.'
    })
  }

  // Update status laporan
  await executeQuery(`
    UPDATE \`complaints\` 
    SET status = ?, follow_up_notes = ?, officer_id = ?, updated_at = NOW() 
    WHERE id = ?
  `, [status, notes || null, officerId, complaintId])

  return {
    success: true
  }
})
