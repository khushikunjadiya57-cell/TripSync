export function notFound(req, res) { res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` }) }
export function errorHandler(error, _req, res, _next) {
  if (error?.code === 11000) return res.status(409).json({ success: false, message: 'That email is already registered' })
  console.error(error)
  return res.status(error.status || 500).json({ success: false, message: error.message || 'Server error' })
}
