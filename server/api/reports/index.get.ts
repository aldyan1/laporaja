import { defineEventHandler } from 'h3'
import { executeQuery } from '../../utils/db'

export default defineEventHandler(async (event) => {
  // Query all complaints with joins to get names and emails
  const complaints: any = await executeQuery(`
    SELECT 
      c.*,
      u.full_name as user_name,
      u.email as user_email,
      off.full_name as officer_name
    FROM \`complaints\` c
    LEFT JOIN \`users\` u ON c.user_id = u.id
    LEFT JOIN \`users\` off ON c.officer_id = off.id
    ORDER BY c.created_at DESC
  `)

  return complaints
})
