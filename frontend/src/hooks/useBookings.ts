import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { bookingService, CreateHotelBooking, CreateRestaurantBooking } from '@/lib/services/booking.service'
import toast from 'react-hot-toast'

export function useMyBookings(params?: {
  type?: 'hotel' | 'restaurant'
  status?: string
  page?: number
  limit?: number
}) {
  return useQuery({
    queryKey: ['bookings', 'my-bookings', params],
    queryFn: () => bookingService.getMyBookings(params),
    staleTime: 1 * 60 * 1000, // 1 minute
  })
}

export function useBooking(id: string) {
  return useQuery({
    queryKey: ['booking', id],
    queryFn: () => bookingService.getBookingById(id),
    enabled: !!id,
    staleTime: 1 * 60 * 1000,
  })
}

export function useCreateHotelBooking() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateHotelBooking) => bookingService.createHotelBooking(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] })
      toast.success('Hotel booking created successfully!')
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to create booking')
    },
  })
}

export function useCreateRestaurantBooking() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateRestaurantBooking) => bookingService.createRestaurantBooking(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] })
      toast.success('Restaurant reservation created successfully!')
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to create reservation')
    },
  })
}

export function useCancelBooking() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => bookingService.cancelBooking(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] })
      toast.success('Booking cancelled successfully')
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to cancel booking')
    },
  })
}

export function useConfirmPayment() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ bookingId, paymentDetails }: { bookingId: string; paymentDetails: any }) =>
      bookingService.confirmPayment(bookingId, paymentDetails),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] })
      toast.success('Payment confirmed successfully!')
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Payment failed')
    },
  })
}
