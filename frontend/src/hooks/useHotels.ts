import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { hotelService, HotelSearchParams } from '@/lib/services/hotel.service'
import toast from 'react-hot-toast'

export function useHotels(params: HotelSearchParams = {}) {
  return useQuery({
    queryKey: ['hotels', params],
    queryFn: () => hotelService.searchHotels(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export function useHotel(id: string) {
  return useQuery({
    queryKey: ['hotel', id],
    queryFn: () => hotelService.getHotelById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  })
}

export function useFeaturedHotels(limit: number = 6) {
  return useQuery({
    queryKey: ['hotels', 'featured', limit],
    queryFn: () => hotelService.getFeaturedHotels(limit),
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}

export function useHotelsByCity(city: string, limit?: number) {
  return useQuery({
    queryKey: ['hotels', 'city', city, limit],
    queryFn: () => hotelService.getHotelsByCity(city, limit),
    enabled: !!city,
    staleTime: 5 * 60 * 1000,
  })
}

export function useCheckHotelAvailability() {
  return useMutation({
    mutationFn: ({
      hotelId,
      checkIn,
      checkOut,
      rooms,
    }: {
      hotelId: string
      checkIn: string
      checkOut: string
      rooms: number
    }) => hotelService.checkAvailability(hotelId, checkIn, checkOut, rooms),
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to check availability')
    },
  })
}
