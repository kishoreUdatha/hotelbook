import { userApi, handleApiError } from '../api/client'

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  email: string
  password: string
  firstName: string
  lastName: string
  phoneNumber?: string
}

export interface AuthResponse {
  user: User
  accessToken: string
  refreshToken: string
}

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  phoneNumber?: string
  role: string
  createdAt: string
  updatedAt: string
}

class AuthService {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await userApi.post('/api/v1/auth/login', credentials)
      const { data } = response.data

      // Store tokens
      if (data.accessToken) {
        localStorage.setItem('accessToken', data.accessToken)
      }
      if (data.refreshToken) {
        localStorage.setItem('refreshToken', data.refreshToken)
      }

      return data
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  }

  async register(userData: RegisterData): Promise<AuthResponse> {
    try {
      const response = await userApi.post('/api/v1/auth/register', userData)
      const { data } = response.data

      // Store tokens
      if (data.accessToken) {
        localStorage.setItem('accessToken', data.accessToken)
      }
      if (data.refreshToken) {
        localStorage.setItem('refreshToken', data.refreshToken)
      }

      return data
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  }

  async logout(): Promise<void> {
    try {
      const refreshToken = localStorage.getItem('refreshToken')
      if (refreshToken) {
        await userApi.post('/api/v1/auth/logout', { refreshToken })
      }
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
    }
  }

  async getCurrentUser(): Promise<User> {
    try {
      const response = await userApi.get('/api/v1/auth/me')
      return response.data.data
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  }

  async refreshToken(): Promise<string> {
    try {
      const refreshToken = localStorage.getItem('refreshToken')
      if (!refreshToken) {
        throw new Error('No refresh token available')
      }

      const response = await userApi.post('/api/v1/auth/refresh-token', {
        refreshToken,
      })
      const { accessToken } = response.data.data

      localStorage.setItem('accessToken', accessToken)
      return accessToken
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('accessToken')
  }

  getAccessToken(): string | null {
    return localStorage.getItem('accessToken')
  }
}

export const authService = new AuthService()
