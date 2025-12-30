import { hotelApi, handleApiError } from '../api/client'

export interface Hotel {
  id: string
  name: string
  description: string
  address: string
  city: string
  country: string
  rating: number
  amenities: string[]
  images: string[]
  pricePerNight: number
  availableRooms: number
  totalRooms: number
  contactEmail: string
  contactPhone: string
  checkInTime: string
  checkOutTime: string
  cancellationPolicy: string
  createdAt: string
  updatedAt: string
}

export interface HotelSearchParams {
  city?: string
  country?: string
  minPrice?: number
  maxPrice?: number
  minRating?: number
  amenities?: string[]
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    currentPage: number
    totalPages: number
    totalCount: number
    hasNextPage: boolean
    hasPrevPage: boolean
  }
}

class HotelService {
  async searchHotels(params: HotelSearchParams = {}): Promise<PaginatedResponse<Hotel>> {
    try {
      const response = await hotelApi.get('/api/v1/hotels', { params })
      // Transform backend response to match frontend expectations
      const backendData = response.data.data
      return {
        data: backendData.hotels || [],
        meta: {
          currentPage: backendData.pagination?.page || 1,
          totalPages: backendData.pagination?.totalPages || 1,
          totalCount: backendData.pagination?.total || 0,
          hasNextPage: (backendData.pagination?.page || 1) < (backendData.pagination?.totalPages || 1),
          hasPrevPage: (backendData.pagination?.page || 1) > 1,
        },
      }
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  }

  async getHotelById(id: string): Promise<Hotel> {
    try {
      const response = await hotelApi.get(`/api/v1/hotels/${id}`)
      return response.data.data.hotel
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  }

  async getFeaturedHotels(limit: number = 6): Promise<Hotel[]> {
    try {
      const response = await hotelApi.get('/api/v1/hotels/featured', {
        params: { limit },
      })
      return response.data.data.hotels || []
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  }

  async getHotelsByCity(city: string, limit?: number): Promise<Hotel[]> {
    try {
      const response = await hotelApi.get('/api/v1/hotels', {
        params: { city, limit },
      })
      return response.data.data.hotels || []
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  }

  async checkAvailability(
    hotelId: string,
    checkIn: string,
    checkOut: string,
    rooms: number
  ): Promise<{ available: boolean; availableRooms: number }> {
    try {
      const response = await hotelApi.post(`/api/v1/hotels/${hotelId}/check-availability`, {
        checkIn,
        checkOut,
        rooms,
      })
      return response.data.data
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  }
}

export const hotelService = new HotelService()
