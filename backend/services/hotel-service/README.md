# Hotel Service

Microservice for managing hotels, rooms, and amenities in the booking system.

## Features

- **Hotel Management**: CRUD operations for hotels with rich metadata
- **Room Management**: Manage room types, pricing, availability
- **Amenity System**: Categorized amenities with hotel associations
- **Advanced Search**: Full-text search with filters for location, price, ratings
- **Authentication**: JWT-based auth via User Service integration
- **Authorization**: Role-based access (admin, hotel_owner, customer)
- **Image Support**: Upload and serve hotel/room images
- **Geolocation**: Latitude/longitude support for location-based search

## Tech Stack

- **Runtime**: Node.js 20 with Express.js
- **Database**: PostgreSQL 16 with Sequelize ORM
- **Cache**: Redis for session and query caching
- **Validation**: Joi for request validation
- **Security**: Helmet, CORS, Rate limiting, XSS protection
- **Logging**: Winston with file rotation

## Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Update .env with your configuration

# Run database migrations
npm run migrate

# Start development server
npm run dev
```

## Environment Variables

```env
NODE_ENV=development
PORT=3002
DATABASE_URL=postgresql://user:password@localhost:5432/booking_db
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=redis123
USER_SERVICE_URL=http://localhost:3001
CORS_ORIGINS=http://localhost:3000
FILE_UPLOAD_MAX_SIZE=5242880
```

## API Endpoints

### Hotels

#### Create Hotel
```http
POST /api/v1/hotels
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Grand Hotel",
  "description": "Luxury hotel in the heart of the city...",
  "shortDescription": "5-star luxury hotel",
  "starRating": 5,
  "priceRange": "$$$$",
  "checkInTime": "14:00:00",
  "checkOutTime": "11:00:00",
  "cancellationPolicy": "Free cancellation up to 24 hours before check-in",
  "totalRooms": 100,
  "policies": {
    "pets": false,
    "smoking": false
  },
  "contactInfo": {
    "phone": "+1234567890",
    "email": "info@grandhotel.com",
    "website": "https://grandhotel.com"
  },
  "address": {
    "street": "123 Main Street",
    "city": "New York",
    "state": "NY",
    "country": "USA",
    "postalCode": "10001",
    "latitude": 40.7128,
    "longitude": -74.0060
  },
  "amenities": ["uuid1", "uuid2", "uuid3"]
}
```

#### Get All Hotels
```http
GET /api/v1/hotels?city=New%20York&starRating=5&page=1&limit=10
```

Query Parameters:
- `city`: Filter by city name
- `country`: Filter by country
- `starRating`: Filter by star rating (1-5)
- `priceRange`: Filter by price range ($, $$, $$$, $$$$)
- `amenities`: Filter by amenity IDs (comma-separated)
- `status`: Filter by status (active, inactive, pending, suspended)
- `sort`: Sort order (rating_desc, name_asc, name_desc)
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)

#### Search Hotels
```http
GET /api/v1/hotels/search?query=luxury&city=Paris&minPrice=100&maxPrice=500
```

Query Parameters:
- `query`: Search term (searches name and description)
- `city`: City filter
- `country`: Country filter
- `starRating`: Minimum star rating
- `minPrice`: Minimum room price
- `maxPrice`: Maximum room price
- `amenities`: Required amenities
- `checkIn`: Check-in date (ISO format)
- `checkOut`: Check-out date (ISO format)
- `guests`: Number of guests
- `rooms`: Number of rooms needed
- `sort`: Sort order

#### Get Hotel by ID or Slug
```http
GET /api/v1/hotels/:id
GET /api/v1/hotels/grand-hotel-new-york
```

#### Update Hotel
```http
PATCH /api/v1/hotels/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "active",
  "isFeatured": true,
  "priceRange": "$$$"
}
```

#### Delete Hotel
```http
DELETE /api/v1/hotels/:id
Authorization: Bearer <token>
```

#### Get My Hotels
```http
GET /api/v1/hotels/my/hotels
Authorization: Bearer <token>
```

### Rooms

#### Create Room
```http
POST /api/v1/rooms/hotel/:hotelId
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Deluxe Ocean View Suite",
  "roomType": "deluxe",
  "description": "Spacious suite with panoramic ocean views",
  "capacity": 4,
  "adults": 2,
  "children": 2,
  "bedType": "king",
  "bedCount": 1,
  "size": 45.5,
  "basePrice": 299.99,
  "currency": "USD",
  "discountedPrice": 249.99,
  "taxPercentage": 10,
  "amenities": ["WiFi", "TV", "AC", "Mini Bar"],
  "images": ["https://example.com/room1.jpg"],
  "totalRooms": 10,
  "isRefundable": true,
  "maxOccupancy": 4,
  "viewType": "ocean",
  "floor": 12,
  "smokingAllowed": false
}
```

#### Get Rooms by Hotel
```http
GET /api/v1/rooms/hotel/:hotelId?status=available&roomType=deluxe
```

#### Search Rooms
```http
GET /api/v1/rooms/search?hotelId=uuid&minPrice=100&maxPrice=500&capacity=2
```

Query Parameters:
- `hotelId`: Filter by hotel
- `roomType`: Room type filter
- `minPrice`: Minimum price
- `maxPrice`: Maximum price
- `capacity`: Minimum capacity
- `checkIn`: Check-in date
- `checkOut`: Check-out date
- `viewType`: View type filter
- `smokingAllowed`: Smoking allowed (true/false)
- `sort`: Sort order (price_asc, price_desc, capacity_asc, capacity_desc)

#### Get Room by ID
```http
GET /api/v1/rooms/:id
```

#### Check Room Availability
```http
GET /api/v1/rooms/:id/availability?checkIn=2025-01-15&checkOut=2025-01-20&rooms=2
```

#### Update Room
```http
PATCH /api/v1/rooms/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "basePrice": 349.99,
  "status": "available"
}
```

#### Update Room Availability (Internal)
```http
PATCH /api/v1/rooms/:id/availability
Authorization: Bearer <token>
Content-Type: application/json

{
  "action": "reserve",
  "count": 2
}
```

Actions: `reserve` (decrease available count), `release` (increase available count)

#### Delete Room
```http
DELETE /api/v1/rooms/:id
Authorization: Bearer <token>
```

### Amenities

#### Create Amenity (Admin only)
```http
POST /api/v1/amenities
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Free WiFi",
  "icon": "wifi",
  "category": "internet",
  "description": "High-speed wireless internet access",
  "isPopular": true,
  "sortOrder": 1
}
```

Categories:
- general
- internet
- parking
- food_drink
- services
- entertainment
- family
- accessibility
- safety_security
- business
- wellness
- outdoor

#### Get All Amenities
```http
GET /api/v1/amenities?category=internet&isPopular=true
```

#### Get Amenities Grouped by Category
```http
GET /api/v1/amenities/grouped
```

#### Get Amenity by ID
```http
GET /api/v1/amenities/:id
```

#### Update Amenity (Admin only)
```http
PATCH /api/v1/amenities/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "isPopular": true,
  "sortOrder": 10
}
```

#### Delete Amenity (Admin only)
```http
DELETE /api/v1/amenities/:id
Authorization: Bearer <token>
```

#### Add Amenities to Hotel
```http
POST /api/v1/amenities/hotel/:hotelId
Authorization: Bearer <token>
Content-Type: application/json

{
  "amenities": [
    {
      "amenityId": "uuid1",
      "isFree": true
    },
    {
      "amenityId": "uuid2",
      "isFree": false,
      "price": 25.00,
      "availability": "limited",
      "notes": "Available at the spa, 9 AM - 9 PM"
    }
  ]
}
```

#### Remove Amenity from Hotel
```http
DELETE /api/v1/amenities/hotel/:hotelId/:amenityId
Authorization: Bearer <token>
```

## Database Models

### Hotel
- id (UUID)
- name (string)
- slug (string, unique)
- description (text)
- shortDescription (string)
- starRating (1-5)
- userRating (0-5, decimal)
- reviewCount (integer)
- priceRange ($, $$, $$$, $$$$)
- checkInTime (time)
- checkOutTime (time)
- cancellationPolicy (text)
- totalRooms (integer)
- status (active, inactive, pending, suspended)
- isFeatured (boolean)
- images (JSONB array)
- policies (JSONB object)
- contactInfo (JSONB object)
- ownerId (UUID, foreign key to users)
- addressId (UUID, foreign key to addresses)

### Room
- id (UUID)
- hotelId (UUID, foreign key)
- name (string)
- roomType (enum)
- description (text)
- capacity (integer)
- adults (integer)
- children (integer)
- bedType (enum)
- bedCount (integer)
- size (decimal, sqm)
- basePrice (decimal)
- currency (string)
- discountedPrice (decimal)
- taxPercentage (decimal)
- amenities (JSONB array)
- images (JSONB array)
- totalRooms (integer)
- availableRooms (integer)
- status (available, occupied, maintenance, inactive)
- isRefundable (boolean)
- maxOccupancy (integer)
- viewType (enum)
- floor (integer)
- smokingAllowed (boolean)

### Amenity
- id (UUID)
- name (string, unique)
- slug (string, unique)
- icon (string)
- category (enum)
- description (text)
- isPopular (boolean)
- sortOrder (integer)
- status (active, inactive)

### Address
- id (UUID)
- street (string)
- city (string)
- state (string)
- country (string)
- postalCode (string)
- latitude (decimal)
- longitude (decimal)

## Authentication & Authorization

The Hotel Service delegates authentication to the User Service. Each request with an `Authorization: Bearer <token>` header is verified by calling the User Service's `/api/v1/auth/verify` endpoint.

### Roles

- **customer**: Can view hotels and rooms
- **hotel_owner**: Can create and manage their own hotels
- **admin**: Full access to all operations

### Protected Routes

All write operations (POST, PATCH, DELETE) require authentication. Hotel owners can only modify their own hotels, while admins have full access.

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": []
  }
}
```

Common error codes:
- `VALIDATION_ERROR`: Request validation failed
- `HOTEL_NOT_FOUND`: Hotel not found
- `ROOM_NOT_FOUND`: Room not found
- `AMENITY_NOT_FOUND`: Amenity not found
- `UNAUTHORIZED`: Authentication required
- `FORBIDDEN`: Insufficient permissions
- `DUPLICATE_ENTRY`: Unique constraint violation
- `DATABASE_CONNECTION_ERROR`: Database connection failed

## Development

```bash
# Install dependencies
npm install

# Run in development mode (with hot reload)
npm run dev

# Run tests
npm test

# Run linter
npm run lint

# Format code
npm run format
```

## Docker

```bash
# Build image
docker build -t hotel-service .

# Run container
docker run -p 3002:3002 --env-file .env hotel-service
```

## License

Proprietary - All rights reserved
