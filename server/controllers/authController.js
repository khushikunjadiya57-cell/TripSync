import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { issueCsrfCookie } from '../middleware/authMiddleware.js'
import { toPublicUser } from '../utils/format.js'

const cookieOptions = { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: 7 * 24 * 60 * 60 * 1000 }

export async function register(req, res) {
  const { name, email, password, confirmPassword } = req.body
  if (!name || !email || !password || password !== confirmPassword || password.length < 8) return res.status(400).json({ success: false, message: 'Name, valid email, matching passwords of 8+ characters are required' })
  const existing = await User.findOne({ email: email.toLowerCase() })
  if (existing) return res.status(409).json({ success: false, message: 'Email is already registered' })
  const user = await User.create({ name, email: email.toLowerCase(), passwordHash: await bcrypt.hash(password, 12) })
  return loginUser(user, res, 201)
}

export async function login(req, res) {
  const user = await User.findOne({ email: String(req.body.email || '').toLowerCase() }).select('+passwordHash')
  if (!user || !(await bcrypt.compare(req.body.password || '', user.passwordHash))) return res.status(401).json({ success: false, message: 'Invalid email or password' })
  return loginUser(user, res)
}

function loginUser(user, res, status = 200) {
  const token = jwt.sign({ userId: user._id.toString() }, process.env.JWT_SECRET, { expiresIn: '7d' })
  res.cookie('accessToken', token, cookieOptions)
  issueCsrfCookie(res)
  return res.status(status).json({ success: true, user: toPublicUser(user) })
}
export function logout(_req, res) { res.clearCookie('accessToken', cookieOptions); res.clearCookie('csrfToken', { sameSite: 'lax' }); res.json({ success: true }) }
export function session(req, res) { issueCsrfCookie(res); res.json({ success: true, user: toPublicUser(req.user) }) }
