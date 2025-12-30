import { useQuery, useMutation } from '@tanstack/react-query'
import { restaurantService, RestaurantSearchParams } from '@/lib/services/restaurant.service'
import toast from 'react-hot-toast'

export function useRestaurants(params: RestaurantSearchParams = {}) {
  return useQuery({
    queryKey: ['restaurants', params],
    queryFn: () => restaurantService.searchRestaurants(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export function useRestaurant(id: string) {
  return useQuery({
    queryKey: ['restaurant', id],
    queryFn: () => restaurantService.getRestaurantById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  })
}

export function useFeaturedRestaurants(limit: number = 6) {
  return useQuery({
    queryKey: ['restaurants', 'featured', limit],
    queryFn: () => restaurantService.getFeaturedRestaurants(limit),
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}

export function useRestaurantsByCity(city: string, limit?: number) {
  return useQuery({
    queryKey: ['restaurants', 'city', city, limit],
    queryFn: () => restaurantService.getRestaurantsByCity(city, limit),
    enabled: !!city,
    staleTime: 5 * 60 * 1000,
  })
}

export function useCheckRestaurantAvailability() {
  return useMutation({
    mutationFn: ({
      restaurantId,
      date,
      time,
      partySize,
    }: {
      restaurantId: string
      date: string
      time: string
      partySize: number
    }) => restaurantService.checkAvailability(restaurantId, date, time, partySize),
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to check availability')
    },
  })
}
