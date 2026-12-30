import { Router } from 'express'
import { login, logout, register, session } from '../controllers/authController.js'
import { issueCsrfCookie, requireAuth, requireCsrf } from '../middleware/authMiddleware.js'
const router = Router()
router.get('/csrf', (_req, res) => { issueCsrfCookie(res); res.json({ success: true }) })
router.post('/register', requireCsrf, register)
router.post('/login', requireCsrf, login)
router.post('/logout', requireAuth, requireCsrf, logout)
router.get('/session', requireAuth, session)
export default router
