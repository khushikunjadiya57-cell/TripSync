import axios from 'axios'

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api', withCredentials: true })
api.interceptors.request.use((config) => {
  const token = document.cookie.split('; ').find((item) => item.startsWith('csrfToken='))?.split('=')[1]
  if (token) config.headers['x-csrf-token'] = token
  return config
})
export const apiError = (error) => error.response?.data?.message || 'Something went wrong'
export default api
