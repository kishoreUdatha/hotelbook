import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from 'axios'

// API Base URLs
const API_URLS = {
  user: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
  hotel: process.env.NEXT_PUBLIC_HOTEL_SERVICE_URL || 'http://localhost:3002',
  restaurant: process.env.NEXT_PUBLIC_RESTAURANT_SERVICE_URL || 'http://localhost:3003',
  booking: process.env.NEXT_PUBLIC_BOOKING_SERVICE_URL || 'http://localhost:3004',
}

// Create axios instances for each service
const createApiClient = (baseURL: string): AxiosInstance => {
  const client = axios.create({
    baseURL,
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json',
    },
  })

  // Request interceptor to add auth token
  client.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('accessToken')
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
      return config
    },
    (error) => Promise.reject(error)
  )

  // Response interceptor to handle errors
  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean }

      // Handle 401 errors (token expired)
      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true

        try {
          const refreshToken = localStorage.getItem('refreshToken')
          if (refreshToken) {
            const response = await axios.post(`${API_URLS.user}/api/v1/auth/refresh-token`, {
              refreshToken,
            })

            const { accessToken } = response.data.data
            localStorage.setItem('accessToken', accessToken)

            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${accessToken}`
            }

            return client(originalRequest)
          }
        } catch (refreshError) {
          // Refresh failed, logout user
          localStorage.removeItem('accessToken')
          localStorage.removeItem('refreshToken')
          window.location.href = '/auth/login'
          return Promise.reject(refreshError)
        }
      }

      return Promise.reject(error)
    }
  )

  return client
}

// API clients for each service
export const userApi = createApiClient(API_URLS.user)
export const hotelApi = createApiClient(API_URLS.hotel)
export const restaurantApi = createApiClient(API_URLS.restaurant)
export const bookingApi = createApiClient(API_URLS.booking)

// Generic API error handler
export const handleApiError = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.error?.message || error.response?.data?.message
    return message || error.message || 'An error occurred'
  }
  return 'An unexpected error occurred'
}
