import { defineEventHandler } from 'h3'
import { executeQuery } from '../../utils/db'

export default defineEventHandler(async (event) => {
  // Query all profiles, exclude passwords
  const users: any = await executeQuery('SELECT id, email, full_name, role, status, created_at FROM `users` ORDER BY created_at DESC')
  return users
})
