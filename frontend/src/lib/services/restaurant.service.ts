import { restaurantApi, handleApiError } from '../api/client'

export interface Restaurant {
  id: string
  name: string
  description: string
  address: string
  city: string
  country: string
  cuisine: string[]
  rating: number
  priceRange: string
  images: string[]
  openingHours: {
    [key: string]: { open: string; close: string }
  }
  capacity: number
  contactEmail: string
  contactPhone: string
  features: string[]
  dressCode?: string
  parkingAvailable: boolean
  createdAt: string
  updatedAt: string
}

export interface RestaurantSearchParams {
  city?: string
  country?: string
  cuisine?: string[]
  priceRange?: string
  minRating?: number
  features?: string[]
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

class RestaurantService {
  async searchRestaurants(
    params: RestaurantSearchParams = {}
  ): Promise<PaginatedResponse<Restaurant>> {
    try {
      const response = await restaurantApi.get('/api/v1/restaurants', { params })
      // Transform backend response to match frontend expectations
      const backendData = response.data.data
      return {
        data: backendData.restaurants || [],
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

  async getRestaurantById(id: string): Promise<Restaurant> {
    try {
      const response = await restaurantApi.get(`/api/v1/restaurants/${id}`)
      return response.data.data.restaurant
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  }

  async getFeaturedRestaurants(limit: number = 6): Promise<Restaurant[]> {
    try {
      const response = await restaurantApi.get('/api/v1/restaurants/featured', {
        params: { limit },
      })
      return response.data.data.restaurants || []
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  }

  async getRestaurantsByCity(city: string, limit?: number): Promise<Restaurant[]> {
    try {
      const response = await restaurantApi.get('/api/v1/restaurants', {
        params: { city, limit },
      })
      return response.data.data.restaurants || []
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  }

  async checkAvailability(
    restaurantId: string,
    date: string,
    time: string,
    partySize: number
  ): Promise<{ available: boolean; availableSlots: string[] }> {
    try {
      const response = await restaurantApi.post(
        `/api/v1/restaurants/${restaurantId}/check-availability`,
        {
          date,
          time,
          partySize,
        }
      )
      return response.data.data
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  }
}

export const restaurantService = new RestaurantService()
