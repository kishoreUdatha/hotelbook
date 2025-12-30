// User Types
export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: 'customer' | 'hotel_owner' | 'restaurant_owner' | 'admin'
  status: 'active' | 'inactive' | 'suspended'
  phoneNumber?: string
  dateOfBirth?: string
  isEmailVerified: boolean
  createdAt: string
  updatedAt: string
}

export interface AuthResponse {
  success: boolean
  data: {
    user: User
    accessToken: string
    refreshToken: string
    expiresIn: number
  }
}

// Hotel Types
export interface Hotel {
  id: string
  name: string
  slug: string
  description: string
  shortDescription?: string
  starRating: number
  userRating: number
  reviewCount: number
  priceRange: '$' | '$$' | '$$$' | '$$$$'
  checkInTime: string
  checkOutTime: string
  totalRooms: number
  status: 'active' | 'inactive' | 'pending' | 'suspended'
  isFeatured: boolean
  images: string[]
  address: Address
  amenities?: Amenity[]
  rooms?: Room[]
  createdAt: string
  updatedAt: string
}

export interface Room {
  id: string
  hotelId: string
  name: string
  roomType: string
  description?: string
  capacity: number
  adults: number
  children: number
  bedType: string
  bedCount: number
  size?: number
  basePrice: number
  currency: string
  discountedPrice?: number
  taxPercentage: number
  amenities: string[]
  images: string[]
  totalRooms: number
  availableRooms: number
  status: 'available' | 'occupied' | 'maintenance' | 'inactive'
  isRefundable: boolean
  maxOccupancy: number
  viewType?: string
  floor?: number
  smokingAllowed: boolean
}

// Restaurant Types
export interface Restaurant {
  id: string
  name: string
  slug: string
  description: string
  shortDescription?: string
  cuisineType: string[]
  priceRange: '$' | '$$' | '$$$' | '$$$$'
  rating: number
  reviewCount: number
  capacity: number
  phoneNumber?: string
  email?: string
  website?: string
  address: Address
  images: string[]
  amenities: string[]
  diningOptions: string[]
  status: 'active' | 'inactive' | 'pending' | 'suspended'
  isFeatured: boolean
  acceptsReservations: boolean
  operatingHours?: OperatingHours[]
  createdAt: string
  updatedAt: string
}

export interface Table {
  id: string
  restaurantId: string
  tableNumber: string
  capacity: number
  minCapacity: number
  location: string
  status: 'available' | 'occupied' | 'reserved' | 'maintenance' | 'inactive'
}

export interface MenuItem {
  id: string
  categoryId: string
  name: string
  slug: string
  description?: string
  price: number
  currency: string
  discountedPrice?: number
  calories?: number
  preparationTime?: number
  images: string[]
  ingredients: string[]
  allergens: string[]
  dietaryInfo: string[]
  spiceLevel: string
  isAvailable: boolean
  isPopular: boolean
  tags: string[]
}

// Common Types
export interface Address {
  street: string
  city: string
  state?: string
  country: string
  postalCode?: string
  latitude?: number
  longitude?: number
}

export interface Amenity {
  id: string
  name: string
  slug: string
  icon?: string
  category: string
}

export interface OperatingHours {
  id: string
  dayOfWeek: string
  openTime: string
  closeTime: string
  isClosed: boolean
}

// Booking Types
export interface Booking {
  id: string
  bookingNumber: string
  bookingType: 'hotel' | 'restaurant'
  userId: string
  status: 'pending' | 'confirmed' | 'checked_in' | 'checked_out' | 'completed' | 'cancelled' | 'no_show'
  guestInfo: {
    firstName: string
    lastName: string
    email: string
    phone: string
    specialRequests?: string
  }
  hotelBooking?: {
    hotelId: string
    hotelName: string
    roomId: string
    roomType: string
    numberOfRooms: number
    checkInDate: string
    checkOutDate: string
    numberOfNights: number
    numberOfGuests: number
  }
  restaurantBooking?: {
    restaurantId: string
    restaurantName: string
    tableId: string
    tableNumber: string
    reservationDate: string
    reservationTime: string
    numberOfGuests: number
  }
  pricing: {
    subtotal: number
    taxAmount: number
    serviceFee: number
    discountAmount: number
    total: number
    currency: string
  }
  payment: {
    paymentStatus: string
    paymentMethod: string
    paidAmount: number
  }
  createdAt: string
  updatedAt: string
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

export interface PaginatedResponse<T> {
  success: boolean
  data: {
    items: T[]
    pagination: {
      total: number
      page: number
      limit: number
      totalPages: number
    }
  }
}

// Search/Filter Types
export interface HotelSearchParams {
  city?: string
  country?: string
  starRating?: number
  priceRange?: string
  checkIn?: string
  checkOut?: string
  guests?: number
  rooms?: number
  amenities?: string[]
  page?: number
  limit?: number
}

export interface RestaurantSearchParams {
  city?: string
  cuisineType?: string
  priceRange?: string
  date?: string
  time?: string
  guests?: number
  page?: number
  limit?: number
}
