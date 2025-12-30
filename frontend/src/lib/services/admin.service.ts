import { userApi, hotelApi } from '../api/client'

export interface DashboardAnalytics {
  overview: {
    totalUsers: number
    activeUsers: number
    newUsers: number
    suspendedUsers: number
  }
  usersByRole: Array<{ role: string; count: number }>
  usersByStatus: Array<{ status: string; count: number }>
  userGrowth: Array<{ date: string; count: number }>
  booking?: {
    totalBookings: number
    revenue: number
    pendingBookings: number
  }
  hotel?: {
    totalHotels: number
    activeHotels: number
    totalRooms: number
    availableRooms: number
    occupancyRate: number
  }
  dateRange: {
    start: string
    end: string
  }
}

export interface UserAnalytics {
  totalUsers: number
  newUsers: number
  usersByRole: Array<{ role: string; count: number }>
  usersByStatus: Array<{ status: string; count: number }>
  registrationTrend: Array<{ date: string; count: number }>
  recentUsers: any[]
  period: string
}

export interface AdminUser {
  id: string
  email: string
  firstName: string
  lastName: string
  role: string
  status: string
  createdAt: string
  updatedAt: string
  isEmailVerified: boolean
}

export interface UsersListResponse {
  users: AdminUser[]
  pagination: {
    currentPage: number
    totalPages: number
    totalResults: number
    limit: number
    hasNextPage: boolean
    hasPrevPage: boolean
  }
}

export interface SystemConfig {
  services: {
    [key: string]: {
      port: number
      database?: string
      status: string
    }
  }
  features: {
    emailVerification: boolean
    phoneVerification: boolean
    socialLogin: boolean
  }
  limits: {
    maxUploadSize: string
    rateLimitPerHour: number
  }
}

class AdminService {
  private baseUrl = '/api/v1/admin'

  // Analytics
  async getDashboardAnalytics(startDate?: string, endDate?: string): Promise<DashboardAnalytics> {
    const params = new URLSearchParams()
    if (startDate) params.append('startDate', startDate)
    if (endDate) params.append('endDate', endDate)

    const response = await userApi.get<{ data: DashboardAnalytics }>(
      `${this.baseUrl}/analytics/dashboard?${params.toString()}`
    )
    return response.data.data
  }

  async getUserAnalytics(period: '7d' | '30d' | '90d' | '1y' = '30d'): Promise<UserAnalytics> {
    const response = await userApi.get<{ data: UserAnalytics }>(
      `${this.baseUrl}/analytics/users?period=${period}`
    )
    return response.data.data
  }

  // User Management
  async getAllUsers(params?: {
    page?: number
    limit?: number
    status?: string
    role?: string
    search?: string
    sortBy?: string
    order?: 'ASC' | 'DESC'
  }): Promise<UsersListResponse> {
    const queryParams = new URLSearchParams()
    if (params?.page) queryParams.append('page', params.page.toString())
    if (params?.limit) queryParams.append('limit', params.limit.toString())
    if (params?.status) queryParams.append('status', params.status)
    if (params?.role) queryParams.append('role', params.role)
    if (params?.search) queryParams.append('search', params.search)
    if (params?.sortBy) queryParams.append('sortBy', params.sortBy)
    if (params?.order) queryParams.append('order', params.order)

    const response = await userApi.get<{ data: UsersListResponse }>(
      `/api/v1/users?${queryParams.toString()}`
    )
    return response.data.data
  }

  async getUserById(id: string): Promise<AdminUser> {
    const response = await userApi.get<{ data: { user: AdminUser } }>(`/api/v1/users/${id}`)
    return response.data.data.user
  }

  async updateUserStatus(id: string, status: 'active' | 'suspended' | 'deleted'): Promise<AdminUser> {
    const response = await userApi.put<{ data: { user: AdminUser } }>(
      `/api/v1/users/${id}/status`,
      { status }
    )
    return response.data.data.user
  }

  // Reports
  async exportUsersReport(format: 'json' | 'csv' = 'json', filters?: {
    status?: string
    role?: string
  }): Promise<Blob | any> {
    const params = new URLSearchParams()
    params.append('format', format)
    if (filters?.status) params.append('status', filters.status)
    if (filters?.role) params.append('role', filters.role)

    if (format === 'csv') {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/api/v1/admin/reports/users?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
          },
        }
      )
      return await response.blob()
    } else {
      const response = await userApi.get<{ data: any }>(
        `${this.baseUrl}/reports/users?${params.toString()}`
      )
      return response.data.data
    }
  }

  // System Configuration
  async getSystemConfig(): Promise<SystemConfig> {
    const response = await userApi.get<{ data: SystemConfig }>(`${this.baseUrl}/config`)
    return response.data.data
  }

  async updateSystemConfig(config: Partial<SystemConfig>): Promise<SystemConfig> {
    const response = await userApi.put<{ data: SystemConfig }>(`${this.baseUrl}/config`, config)
    return response.data.data
  }

  // Hotel Stats (from hotel service)
  async getHotelStats(): Promise<any> {
    const response = await hotelApi.get<{ data: any }>(`/api/v1/admin/stats`)
    return response.data.data
  }

  async getAllHotelsAdmin(params?: {
    page?: number
    limit?: number
    status?: string
    starRating?: number
    search?: string
  }): Promise<any> {
    const queryParams = new URLSearchParams()
    if (params?.page) queryParams.append('page', params.page.toString())
    if (params?.limit) queryParams.append('limit', params.limit.toString())
    if (params?.status) queryParams.append('status', params.status)
    if (params?.starRating) queryParams.append('starRating', params.starRating.toString())
    if (params?.search) queryParams.append('search', params.search)

    const response = await hotelApi.get<{ data: any }>(
      `/api/v1/admin/hotels?${queryParams.toString()}`
    )
    return response.data.data
  }
}

export const adminService = new AdminService()
