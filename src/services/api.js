import axios from 'axios'

// One shared axios instance, so the API address is set in a single place.
// The JWT interceptor is added in Phase 2.
const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
})

export default api
