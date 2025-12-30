import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Hotel, Room, Restaurant, Table } from '@/types'

interface BookingState {
  // Hotel Booking
  selectedHotel: Hotel | null
  selectedRoom: Room | null
  hotelCheckIn: string | null
  hotelCheckOut: string | null
  hotelGuests: number
  hotelRooms: number

  // Restaurant Booking
  selectedRestaurant: Restaurant | null
  selectedTable: Table | null
  restaurantDate: string | null
  restaurantTime: string | null
  restaurantGuests: number

  // Common
  currentStep: number
}

const initialState: BookingState = {
  selectedHotel: null,
  selectedRoom: null,
  hotelCheckIn: null,
  hotelCheckOut: null,
  hotelGuests: 2,
  hotelRooms: 1,

  selectedRestaurant: null,
  selectedTable: null,
  restaurantDate: null,
  restaurantTime: null,
  restaurantGuests: 2,

  currentStep: 1,
}

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    // Hotel Booking Actions
    setHotelBooking: (
      state,
      action: PayloadAction<{
        hotel: Hotel
        room: Room
        checkIn: string
        checkOut: string
        guests: number
        rooms: number
      }>
    ) => {
      state.selectedHotel = action.payload.hotel
      state.selectedRoom = action.payload.room
      state.hotelCheckIn = action.payload.checkIn
      state.hotelCheckOut = action.payload.checkOut
      state.hotelGuests = action.payload.guests
      state.hotelRooms = action.payload.rooms
    },

    // Restaurant Booking Actions
    setRestaurantBooking: (
      state,
      action: PayloadAction<{
        restaurant: Restaurant
        table: Table
        date: string
        time: string
        guests: number
      }>
    ) => {
      state.selectedRestaurant = action.payload.restaurant
      state.selectedTable = action.payload.table
      state.restaurantDate = action.payload.date
      state.restaurantTime = action.payload.time
      state.restaurantGuests = action.payload.guests
    },

    // Common Actions
    setCurrentStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload
    },

    clearBooking: (state) => {
      return initialState
    },
  },
})

export const {
  setHotelBooking,
  setRestaurantBooking,
  setCurrentStep,
  clearBooking,
} = bookingSlice.actions

export default bookingSlice.reducer
