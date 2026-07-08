import { defineEventHandler, readBody, createError } from 'h3'
import { executeQuery } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { userId, title, category, location, description, imageUrl } = body

  if (!userId || !title || !category || !location || !description) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Semua kolom input wajib diisi.'
    })
  }

  // Generate ID baru
  const newId = `rep-${Math.floor(100 + Math.random() * 900)}`

  // Insert report baru
  await executeQuery(`
    INSERT INTO \`complaints\` 
    (id, user_id, title, category, location, description, image_url, status, officer_id, follow_up_notes, created_at, updated_at) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL, NULL, NOW(), NOW())
  `, [
    newId,
    userId,
    title,
    category,
    location,
    description,
    imageUrl || null,
    'Menunggu Verifikasi'
  ])

  // Get inserted report
  const reports: any = await executeQuery(`
    SELECT 
      c.*,
      u.full_name as user_name,
      u.email as user_email
    FROM \`complaints\` c
    LEFT JOIN \`users\` u ON c.user_id = u.id
    WHERE c.id = ?
  `, [newId])

  return {
    success: true,
    data: reports[0]
  }
})
