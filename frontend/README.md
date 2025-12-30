# Booking System Frontend

Modern, responsive React application built with Next.js 14, TypeScript, and Tailwind CSS for hotel and restaurant bookings.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **Data Fetching**: TanStack Query (React Query)
- **Forms**: React Hook Form + Zod
- **Payments**: Stripe Elements
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Toast Notifications**: React Hot Toast

## Features

### User Features
- ✅ User authentication (Register, Login, Password Reset)
- ✅ Profile management
- ✅ Booking history
- ✅ Favorites/Wishlist
- ✅ Review and ratings

### Hotel Booking
- ✅ Advanced search with filters
- ✅ Hotel browsing with images
- ✅ Room selection
- ✅ Date range picker
- ✅ Guest count selection
- ✅ Price calculation
- ✅ Instant booking

### Restaurant Booking
- ✅ Restaurant search by cuisine/location
- ✅ Table availability checking
- ✅ Date and time selection
- ✅ Party size selection
- ✅ Special requests
- ✅ Instant confirmation

### Payment
- ✅ Secure Stripe integration
- ✅ Multiple payment methods
- ✅ Payment confirmation
- ✅ Receipt generation
- ✅ Refund processing

## Project Structure

```
frontend/
├── src/
│   ├── app/                      # Next.js 14 App Router
│   │   ├── (auth)/              # Authentication pages
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── reset-password/
│   │   ├── hotels/              # Hotel pages
│   │   │   ├── [slug]/          # Hotel details
│   │   │   └── search/
│   │   ├── restaurants/         # Restaurant pages
│   │   │   ├── [slug]/          # Restaurant details
│   │   │   └── search/
│   │   ├── bookings/            # Booking pages
│   │   │   ├── [id]/
│   │   │   └── checkout/
│   │   ├── profile/             # User profile
│   │   ├── layout.tsx           # Root layout
│   │   ├── page.tsx             # Home page
│   │   └── globals.css          # Global styles
│   │
│   ├── components/              # Reusable components
│   │   ├── common/              # Common UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── Loading.tsx
│   │   ├── layout/              # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Sidebar.tsx
│   │   ├── hotels/              # Hotel components
│   │   │   ├── HotelCard.tsx
│   │   │   ├── RoomCard.tsx
│   │   │   ├── SearchFilters.tsx
│   │   │   └── BookingForm.tsx
│   │   ├── restaurants/         # Restaurant components
│   │   │   ├── RestaurantCard.tsx
│   │   │   ├── MenuItems.tsx
│   │   │   ├── TableSelection.tsx
│   │   │   └── ReservationForm.tsx
│   │   ├── booking/             # Booking components
│   │   │   ├── BookingSummary.tsx
│   │   │   ├── PaymentForm.tsx
│   │   │   └── Confirmation.tsx
│   │   └── providers/           # Context providers
│   │       └── Providers.tsx
│   │
│   ├── lib/                     # Libraries and utilities
│   │   ├── api/                 # API client
│   │   │   ├── client.ts
│   │   │   ├── auth.ts
│   │   │   ├── hotels.ts
│   │   │   ├── restaurants.ts
│   │   │   └── bookings.ts
│   │   └── utils/               # Utility functions
│   │       ├── format.ts
│   │       ├── validation.ts
│   │       └── helpers.ts
│   │
│   ├── hooks/                   # Custom React hooks
│   │   ├── useAuth.ts
│   │   ├── useBooking.ts
│   │   ├── useHotels.ts
│   │   └── useRestaurants.ts
│   │
│   ├── store/                   # Redux store
│   │   ├── index.ts
│   │   └── slices/
│   │       ├── authSlice.ts
│   │       └── bookingSlice.ts
│   │
│   └── types/                   # TypeScript types
│       └── index.ts
│
├── public/                      # Static assets
│   ├── images/
│   └── icons/
│
├── .env.example                 # Environment variables template
├── next.config.js              # Next.js configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Dependencies
```

## Getting Started

### Prerequisites

- Node.js 20+ and npm 10+
- Backend services running (User, Hotel, Restaurant, Booking services)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Setup environment variables:**
   ```bash
   cp .env.example .env.local
   ```

   Update `.env.local` with your configuration:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3001
   NEXT_PUBLIC_HOTEL_SERVICE_URL=http://localhost:3002
   NEXT_PUBLIC_RESTAURANT_SERVICE_URL=http://localhost:3003
   NEXT_PUBLIC_BOOKING_SERVICE_URL=http://localhost:3004
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   ```
   http://localhost:3000
   ```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Type check with TypeScript
- `npm run format` - Format code with Prettier

## Key Pages

### Public Pages
- `/` - Homepage with search
- `/hotels` - Hotel search and browse
- `/hotels/[slug]` - Hotel details and room selection
- `/restaurants` - Restaurant search and browse
- `/restaurants/[slug]` - Restaurant details and menu
- `/auth/login` - User login
- `/auth/register` - User registration

### Protected Pages (Require Authentication)
- `/profile` - User profile and settings
- `/bookings` - Booking history
- `/bookings/[id]` - Booking details
- `/bookings/checkout` - Payment checkout
- `/favorites` - Saved hotels/restaurants

### Admin Pages
- `/admin/dashboard` - Admin dashboard
- `/admin/hotels` - Manage hotels
- `/admin/restaurants` - Manage restaurants
- `/admin/bookings` - Manage bookings
- `/admin/users` - User management

## State Management

### Redux Slices

**Auth Slice:**
- User authentication state
- Login/logout actions
- Token management

**Booking Slice:**
- Active booking information
- Hotel/restaurant selection
- Guest details
- Booking step navigation

### React Query

Used for server state management:
- Hotel/restaurant data fetching
- Booking creation and retrieval
- Payment processing
- Caching and invalidation

## API Integration

### Authentication
- POST `/api/v1/auth/register` - User registration
- POST `/api/v1/auth/login` - User login
- POST `/api/v1/auth/refresh-token` - Refresh access token
- POST `/api/v1/auth/logout` - User logout

### Hotels
- GET `/api/v1/hotels` - List hotels
- GET `/api/v1/hotels/search` - Search hotels
- GET `/api/v1/hotels/:id` - Get hotel details
- GET `/api/v1/rooms/search` - Search available rooms

### Restaurants
- GET `/api/v1/restaurants` - List restaurants
- GET `/api/v1/restaurants/search` - Search restaurants
- GET `/api/v1/restaurants/:id` - Get restaurant details
- GET `/api/v1/tables/availability` - Check table availability

### Bookings
- POST `/api/v1/bookings` - Create booking
- GET `/api/v1/bookings` - Get user bookings
- GET `/api/v1/bookings/:id` - Get booking details
- PATCH `/api/v1/bookings/:id/cancel` - Cancel booking

### Payments
- POST `/api/v1/payments/intent` - Create payment intent
- POST `/api/v1/payments/confirm` - Confirm payment
- POST `/api/v1/payments/refund` - Process refund

## Styling

### Tailwind CSS Configuration

Custom theme with:
- Primary color palette (blue shades)
- Secondary color palette (purple shades)
- Custom fonts (Inter, Poppins)
- Custom animations
- Utility classes

### Component Classes

Pre-defined component classes:
- `.btn` - Button styles
- `.input` - Input field styles
- `.card` - Card container
- `.badge` - Badge/tag styles

## Form Validation

Using React Hook Form + Zod:

```typescript
const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})

const form = useForm({
  resolver: zodResolver(schema),
})
```

## Payment Integration

Stripe Elements integration:

```typescript
import { Elements } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
```

## Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Tailwind responsive utilities

## Performance Optimization

- Image optimization with Next.js Image
- Code splitting with dynamic imports
- React Query caching
- Lazy loading components
- Debounced search inputs

## SEO

- Dynamic meta tags
- Open Graph tags
- Structured data (JSON-LD)
- Sitemap generation
- robots.txt

## Security

- XSS protection
- CSRF tokens
- Secure token storage
- Input sanitization
- Rate limiting awareness

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Proprietary - All rights reserved
