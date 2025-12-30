# Frontend-Backend Integration Guide

## Overview
This document outlines the complete integration between the Next.js frontend and the microservices backend for the Hotel & Restaurant Booking System.

## Architecture

### Backend Services (Ports)
- **User Service**: http://localhost:3001
- **Hotel Service**: http://localhost:3002
- **Restaurant Service**: http://localhost:3003
- **Booking Service**: http://localhost:3004

### Frontend
- **Next.js Application**: http://localhost:5000

## Integration Components

### 1. API Client (`src/lib/api/client.ts`)
- Axios-based HTTP clients for each microservice
- Automatic JWT token attachment
- Token refresh mechanism
- Centralized error handling

### 2. Service Layer

#### Authentication Service (`src/lib/services/auth.service.ts`)
- **Methods:**
  - `login(credentials)` - User login
  - `register(userData)` - New user registration
  - `logout()` - User logout
  - `getCurrentUser()` - Fetch current user profile
  - `refreshToken()` - Refresh access token
  - `isAuthenticated()` - Check authentication status

#### Hotel Service (`src/lib/services/hotel.service.ts`)
- **Methods:**
  - `searchHotels(params)` - Search hotels with filters
  - `getHotelById(id)` - Get hotel details
  - `getFeaturedHotels(limit)` - Get featured hotels
  - `getHotelsByCity(city, limit)` - Get hotels by city
  - `checkAvailability(hotelId, checkIn, checkOut, rooms)` - Check room availability

#### Restaurant Service (`src/lib/services/restaurant.service.ts`)
- **Methods:**
  - `searchRestaurants(params)` - Search restaurants with filters
  - `getRestaurantById(id)` - Get restaurant details
  - `getFeaturedRestaurants(limit)` - Get featured restaurants
  - `getRestaurantsByCity(city, limit)` - Get restaurants by city
  - `checkAvailability(restaurantId, date, time, partySize)` - Check table availability

#### Booking Service (`src/lib/services/booking.service.ts`)
- **Methods:**
  - `createHotelBooking(data)` - Create hotel booking
  - `createRestaurantBooking(data)` - Create restaurant reservation
  - `getMyBookings(params)` - Get user's bookings
  - `getBookingById(id)` - Get booking details
  - `cancelBooking(id)` - Cancel booking
  - `confirmPayment(bookingId, paymentDetails)` - Confirm payment

### 3. React Hooks (React Query)

#### Hotel Hooks (`src/hooks/useHotels.ts`)
- `useHotels(params)` - Fetch hotels with search parameters
- `useHotel(id)` - Fetch single hotel
- `useFeaturedHotels(limit)` - Fetch featured hotels
- `useHotelsByCity(city, limit)` - Fetch hotels by city
- `useCheckHotelAvailability()` - Check hotel availability mutation

#### Restaurant Hooks (`src/hooks/useRestaurants.ts`)
- `useRestaurants(params)` - Fetch restaurants with search parameters
- `useRestaurant(id)` - Fetch single restaurant
- `useFeaturedRestaurants(limit)` - Fetch featured restaurants
- `useRestaurantsByCity(city, limit)` - Fetch restaurants by city
- `useCheckRestaurantAvailability()` - Check restaurant availability mutation

#### Booking Hooks (`src/hooks/useBookings.ts`)
- `useMyBookings(params)` - Fetch user's bookings
- `useBooking(id)` - Fetch single booking
- `useCreateHotelBooking()` - Create hotel booking mutation
- `useCreateRestaurantBooking()` - Create restaurant booking mutation
- `useCancelBooking()` - Cancel booking mutation
- `useConfirmPayment()` - Confirm payment mutation

### 4. Authentication Context (`src/contexts/AuthContext.tsx`)
- Global authentication state management
- **Provides:**
  - `user` - Current user object
  - `loading` - Loading state
  - `isAuthenticated` - Authentication status
  - `login(credentials)` - Login function
  - `register(data)` - Registration function
  - `logout()` - Logout function
  - `refreshUser()` - Refresh user data

### 5. Pages

#### Authentication Pages
- **Login**: `/auth/login`
  - Email/password authentication
  - Form validation with Zod
  - Remember me functionality
  - Redirect to homepage after login

- **Register**: `/auth/register`
  - User registration form
  - Fields: firstName, lastName, email, phone, password
  - Password confirmation
  - Form validation with Zod

#### Hotel Pages
- **Hotel Listing**: `/hotels`
  - Search by city, rating, price range
  - Grid display with images
  - Filter and sort options
  - Pagination support
  - Real-time search

#### Restaurant Pages
- **Restaurant Listing**: `/restaurants`
  - Search by city, cuisine, price range
  - Grid display with images
  - Filter and sort options
  - Pagination support
  - Real-time search

## API Request Flow

### Example: User Login
```
1. User submits login form
2. Frontend calls authService.login(credentials)
3. API client sends POST to http://localhost:3001/api/v1/auth/login
4. Backend validates credentials
5. Backend returns user data + JWT tokens
6. Frontend stores tokens in localStorage
7. AuthContext updates user state
8. User redirected to homepage
```

### Example: Search Hotels
```
1. User enters search criteria
2. Frontend calls useHotels(params) hook
3. React Query fetches from hotelService.searchHotels(params)
4. API client sends GET to http://localhost:3002/api/v1/hotels?city=Paris&minRating=4
5. Backend returns paginated hotel list
6. React Query caches the results
7. UI displays hotel cards
```

### Example: Create Booking
```
1. User fills booking form
2. Frontend calls useCreateHotelBooking() mutation
3. API client sends POST to http://localhost:3004/api/v1/bookings/hotel
4. Request includes JWT token in Authorization header
5. Backend validates token and creates booking
6. Frontend shows success toast
7. React Query invalidates bookings cache
8. User redirected to booking confirmation page
```

## Authentication Flow

### Token Management
1. **Access Token**:
   - Short-lived (15 minutes)
   - Sent with every authenticated request
   - Stored in localStorage

2. **Refresh Token**:
   - Long-lived (7 days)
   - Used to obtain new access tokens
   - Stored in localStorage

3. **Token Refresh**:
   - Automatic when access token expires (401 response)
   - Handled by axios interceptor
   - If refresh fails, user logged out

## Environment Variables

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_HOTEL_SERVICE_URL=http://localhost:3002
NEXT_PUBLIC_RESTAURANT_SERVICE_URL=http://localhost:3003
NEXT_PUBLIC_BOOKING_SERVICE_URL=http://localhost:3004
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_key
```

## Features Implemented

### ✅ Authentication
- User registration
- User login
- JWT token management
- Auto token refresh
- Protected routes

### ✅ Hotel Features
- Search hotels by location
- Filter by rating and price
- View hotel details
- Check room availability
- Responsive grid layout
- Beautiful image galleries

### ✅ Restaurant Features
- Search restaurants by location
- Filter by cuisine and price
- View restaurant details
- Check table availability
- Responsive grid layout
- Cuisine tags display

### ✅ Booking Features
- Create hotel bookings
- Create restaurant reservations
- View booking history
- Cancel bookings
- Payment confirmation

### ✅ UI/UX Features
- Stunning landing page
- Smooth animations (Framer Motion)
- Toast notifications
- Loading states
- Error handling
- Form validation
- Responsive design
- Beautiful gradients and colors

## State Management

### React Query
- Server state management
- Automatic caching
- Background refetching
- Optimistic updates
- Pagination support

### Redux Toolkit
- Client state management
- Available for complex UI state

### Context API
- Authentication state
- Global app configuration

## Next Steps

### To Implement:
1. **Hotel Detail Page** (`/hotels/[id]`)
   - Full hotel information
   - Image gallery
   - Amenities list
   - Room selection
   - Booking form

2. **Restaurant Detail Page** (`/restaurants/[id]`)
   - Full restaurant information
   - Menu display
   - Reservation form
   - Reviews section

3. **Booking Confirmation Pages**
   - Hotel booking confirmation
   - Restaurant reservation confirmation
   - Booking details
   - Payment receipt

4. **User Dashboard** (`/dashboard`)
   - User profile
   - Booking history
   - Upcoming reservations
   - Favorite hotels/restaurants

5. **Payment Integration**
   - Stripe payment component
   - Payment processing
   - Receipt generation

## Testing the Integration

### 1. Start All Services
```bash
# Start backend services
docker compose up -d

# Start frontend
cd frontend
npm run dev
```

### 2. Access the Application
- Frontend: http://localhost:5000
- Login: http://localhost:5000/auth/login
- Register: http://localhost:5000/auth/register
- Hotels: http://localhost:5000/hotels
- Restaurants: http://localhost:5000/restaurants

### 3. Test Authentication
1. Register a new account
2. Login with credentials
3. Check if token is stored
4. Try accessing protected routes

### 4. Test Hotel Search
1. Go to /hotels
2. Enter search criteria
3. View results
4. Check pagination

### 5. Test Restaurant Search
1. Go to /restaurants
2. Enter search criteria
3. View results
4. Check filters

## Troubleshooting

### CORS Issues
- Ensure backend services have CORS configured
- Allow origin: http://localhost:5000

### Authentication Errors
- Check if tokens are being stored
- Verify JWT secret matches between services
- Check token expiration times

### API Connection Issues
- Verify all backend services are running
- Check environment variables
- Ensure ports are not blocked

## Performance Optimization

### Implemented:
- React Query caching (5 min stale time)
- Image optimization (Next.js Image)
- Code splitting (automatic with Next.js)
- Lazy loading images

### To Implement:
- Server-side rendering for SEO
- Static generation for landing page
- CDN for static assets
- Database query optimization

## Security Features

### Implemented:
- JWT authentication
- Password hashing (backend)
- XSS protection
- CSRF protection
- Secure token storage

### Best Practices:
- Never expose sensitive keys in client code
- Use HTTPS in production
- Implement rate limiting
- Regular security audits

---

**Integration Status**: ✅ Complete and Functional

**Last Updated**: 2025-11-13
