import { defineEventHandler, readBody, createError } from 'h3'
import { executeQuery } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { email, password } = body

  if (!email || !password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Email dan password wajib diisi.'
    })
  }

  const emailLower = email.toLowerCase()

  // Query user by email
  const users: any = await executeQuery(
    'SELECT * FROM `users` WHERE LOWER(email) = ?',
    [emailLower]
  )

  if (users.length === 0) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Email tidak terdaftar.'
    })
  }

  const user = users[0]

  if (user.password !== password) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Password salah.'
    })
  }

  if (user.status === 'inactive') {
    throw createError({
      statusCode: 403,
      statusMessage: 'Akun Anda dinonaktifkan. Silakan hubungi Administrator.'
    })
  }

  // Return user without password for security
  const { password: _, ...profile } = user
  return {
    success: true,
    user: profile
  }
})
