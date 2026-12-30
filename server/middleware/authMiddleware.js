import jwt from 'jsonwebtoken'
import crypto from 'node:crypto'
import User from '../models/User.js'

export function issueCsrfCookie(res) {
  const token = crypto.randomBytes(24).toString('hex')
  res.cookie('csrfToken', token, { httpOnly: false, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' })
  return token
}

export function requireCsrf(req, res, next) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next()
  if (!req.cookies.csrfToken || req.cookies.csrfToken !== req.get('x-csrf-token')) return res.status(403).json({ success: false, message: 'CSRF validation failed' })
  return next()
}

export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies.accessToken
    if (!token) return res.status(401).json({ success: false, message: 'Authentication required' })
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(payload.userId)
    if (!user) return res.status(401).json({ success: false, message: 'User no longer exists' })
    req.user = user
    next()
  } catch { res.status(401).json({ success: false, message: 'Invalid or expired session' }) }
}
