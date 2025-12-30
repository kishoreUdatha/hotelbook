import { bookingApi, handleApiError } from '../api/client'

export interface CreateHotelBooking {
  hotelId: string
  checkIn: string
  checkOut: string
  rooms: number
  guests: number
  specialRequests?: string
  paymentMethod: 'credit_card' | 'debit_card' | 'paypal'
}

export interface CreateRestaurantBooking {
  restaurantId: string
  date: string
  time: string
  partySize: number
  specialRequests?: string
}

export interface Booking {
  id: string
  userId: string
  type: 'hotel' | 'restaurant'
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed'
  bookingDetails: HotelBookingDetails | RestaurantBookingDetails
  totalAmount?: number
  paymentStatus?: 'pending' | 'paid' | 'failed' | 'refunded'
  createdAt: string
  updatedAt: string
}

export interface HotelBookingDetails {
  hotelId: string
  hotelName: string
  checkIn: string
  checkOut: string
  rooms: number
  guests: number
  pricePerNight: number
  totalNights: number
  specialRequests?: string
}

export interface RestaurantBookingDetails {
  restaurantId: string
  restaurantName: string
  date: string
  time: string
  partySize: number
  specialRequests?: string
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

class BookingService {
  async createHotelBooking(data: CreateHotelBooking): Promise<Booking> {
    try {
      const response = await bookingApi.post('/api/v1/bookings/hotel', data)
      return response.data.data
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  }

  async createRestaurantBooking(data: CreateRestaurantBooking): Promise<Booking> {
    try {
      const response = await bookingApi.post('/api/v1/bookings/restaurant', data)
      return response.data.data
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  }

  async getMyBookings(params?: {
    type?: 'hotel' | 'restaurant'
    status?: string
    page?: number
    limit?: number
  }): Promise<PaginatedResponse<Booking>> {
    try {
      const response = await bookingApi.get('/api/v1/bookings/my-bookings', { params })
      return response.data
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  }

  async getBookingById(id: string): Promise<Booking> {
    try {
      const response = await bookingApi.get(`/api/v1/bookings/${id}`)
      return response.data.data
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  }

  async cancelBooking(id: string): Promise<Booking> {
    try {
      const response = await bookingApi.patch(`/api/v1/bookings/${id}/cancel`)
      return response.data.data
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  }

  async confirmPayment(bookingId: string, paymentDetails: any): Promise<Booking> {
    try {
      const response = await bookingApi.post(`/api/v1/bookings/${bookingId}/payment`, paymentDetails)
      return response.data.data
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  }
}

export const bookingService = new BookingService()
