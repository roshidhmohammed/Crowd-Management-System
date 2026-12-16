import axios from 'axios'
import {
  clearAccessToken,
  getAccessToken,
} from '../features/auth/services/authToken'

type ApiErrorResponse = {
  message?: string
  errors?: string[]
}

const configuredApiUrl = import.meta.env.VITE_API_BACKEND_URL?.trim()
const normalizedApiUrl = configuredApiUrl?.replace(/\/+$/, '')
const baseURL = /\/api$/i.test(normalizedApiUrl)
  ? normalizedApiUrl
  : `${normalizedApiUrl}/api`

const loginPath = '/login'
let isRedirectingToLogin = false

export const api = axios.create({
  baseURL,
  headers: {
    Accept: 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = getAccessToken()

  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`)
  }

  return config
})

// api.interceptors.request.use(
//   (config) => {
//     if (typeof window !== 'undefined') {
//       const { pathname } = window.location
//       const portalRole = pathname.startsWith('/department')
//         ? 'department_officer'
//         : pathname.startsWith('/citizen')
//           ? 'citizen'
//           : 'cmo'

//       config.headers.set('X-Portal-Role', portalRole)
//     }

//     return config
//   },
//   (error: unknown) => Promise.reject(error),
// )

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (
      axios.isAxiosError(error) &&
      (error.response?.status === 401 || error.response?.status === 403)
    ) {
      clearAccessToken()

      if (
        typeof window !== 'undefined' &&
        window.location.pathname !== loginPath &&
        !isRedirectingToLogin
      ) {
        isRedirectingToLogin = true
        window.location.replace(loginPath)
      }
    }

    return Promise.reject(error)
  },
)

export function getApiErrorMessage(
  error: unknown,
  fallback = 'The request could not be completed.',
): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const responseData = error.response?.data

    if (responseData?.errors?.length) {
      return responseData.errors.join(' ')
    }

    if (responseData?.message) {
      return responseData.message
    }

    if (error.code === 'ERR_NETWORK') {
      return `Cannot reach the API. Check that the backend is running at ${normalizedApiUrl}.`
    }
  }

  if (error instanceof Error) {
    return error.message
  }

  return fallback
}
