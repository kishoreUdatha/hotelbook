# Database Seeding - India Mock Data

This directory contains scripts to populate your database with **100 hotels** and **100 restaurants** across India with INR pricing.

## 📊 What's Included

### Hotels (100)
- **Cities**: Mumbai, Delhi, Bangalore, Hyderabad, Chennai, Kolkata, Pune, Ahmedabad, Jaipur, Goa, Udaipur, Agra, Kochi, Mysore, Varanasi
- **Star Ratings**: 2⭐ to 5⭐
- **Price Range**: ₹800 - ₹25,000 per night
- **Categories**:
  - 20 Luxury Hotels (5⭐): ₹8,000-₹25,000/night
  - 30 Premium Hotels (4⭐): ₹4,000-₹10,000/night
  - 30 Mid-Range Hotels (3⭐): ₹2,000-₹5,000/night
  - 20 Budget Hotels (2⭐): ₹800-₹2,500/night
- **Features**: 50-200 rooms, various amenities (wifi, pool, gym, spa, etc.)

### Restaurants (100)
- **Cities**: Same 15 major Indian cities
- **Cuisines**: North Indian, South Indian, Chinese, Continental, Multi-Cuisine, Bengali, Gujarati, Hyderabadi, Street Food, and more
- **Price Range**: ₹200 - ₹5,000 for two
- **Categories**:
  - 15 Luxury Dining: ₹3,000-₹5,000 for two
  - 25 Upscale Dining: ₹1,500-₹3,000 for two
  - 35 Moderate Dining: ₹600-₹1,500 for two
  - 25 Budget Dining: ₹200-₹600 for two
- **Features**: Various seating capacities, parking, bar, outdoor seating, live music, etc.

## 🚀 Quick Start

### Prerequisites
- MongoDB running (via Docker or locally)
- Node.js installed

### Installation

```bash
# Navigate to database directory
cd database

# Install dependencies
npm install
```

### Run Seeding

#### Seed Everything (Recommended)
```bash
npm run seed
```

This will:
1. Clear existing data
2. Seed 100 hotels
3. Seed 100 restaurants
4. Display summary statistics

#### Seed Individual Collections

**Seed only hotels:**
```bash
npm run seed:hotels
```

**Seed only restaurants:**
```bash
npm run seed:restaurants
```

## 🔧 Configuration

### Default MongoDB URIs
- **Hotels**: `mongodb://localhost:27017/hotel-service`
- **Restaurants**: `mongodb://localhost:27017/restaurant-service`

### Using Docker MongoDB
If using Docker Compose (services running in containers):

```bash
# Set environment variables
export HOTEL_DB_URI="mongodb://booking-mongodb:27017/hotel-service"
export RESTAURANT_DB_URI="mongodb://booking-mongodb:27017/restaurant-service"

# Run seeding
npm run seed
```

### Custom MongoDB URIs
```bash
HOTEL_DB_URI="your-hotel-db-uri" RESTAURANT_DB_URI="your-restaurant-db-uri" npm run seed
```

## 📋 Data Structure

### Hotel Fields
- `name`: Hotel name with type and city
- `description`: Detailed description
- `address`, `city`, `state`, `country`, `zipCode`: Location details
- `rating`: 0-5 rating based on star category
- `starRating`: 2-5 stars
- `amenities`: Array of amenities
- `images`: Array of image URLs
- `pricePerNight`: INR price per night
- `currency`: "INR"
- `availableRooms`, `totalRooms`: Room inventory
- `contactEmail`, `contactPhone`: Contact information
- `checkInTime`, `checkOutTime`: Timing details
- `cancellationPolicy`: Policy text
- `featured`: Boolean (first 20 are featured)

### Restaurant Fields
- `name`: Restaurant name with type
- `description`: Detailed description
- `address`, `city`, `state`, `country`, `zipCode`: Location details
- `cuisine`: Array of cuisine types
- `rating`: 0-5 rating
- `priceRange`: budget/moderate/upscale/luxury
- `averageCostForTwo`: INR cost for two people
- `currency`: "INR"
- `images`: Array of image URLs
- `openingHours`: Daily opening and closing times
- `capacity`: Seating capacity
- `contactEmail`, `contactPhone`: Contact information
- `features`: Array of features
- `dressCode`: Dress code requirement
- `parkingAvailable`: Boolean
- `alcoholServed`: Boolean
- `vegetarianOptions`: Boolean
- `veganOptions`: Boolean
- `featured`: Boolean (first 15 are featured)

## 🎯 Sample Output

```
🌱 Starting database seeding for India-based Hotel & Restaurant Booking System...

📡 Database Connections:
   Hotel DB: mongodb://localhost:27017/hotel-service
   Restaurant DB: mongodb://localhost:27017/restaurant-service

🏨 Seeding Hotels...
────────────────────────────────────────────────────────────
Connected to MongoDB (Hotel Service)
Cleared existing hotels
✅ Successfully seeded 100 hotels for India!

📊 Summary:
   Luxury Hotels (5⭐): 20
   Premium Hotels (4⭐): 30
   Mid-Range Hotels (3⭐): 30
   Budget Hotels (2⭐): 20
   Average Price: ₹5,847/night

🏙️  Hotels by City:
   Mumbai: 7 hotels
   Delhi: 7 hotels
   Bangalore: 7 hotels
   ...

🍽️  Seeding Restaurants...
────────────────────────────────────────────────────────────
Connected to MongoDB (Restaurant Service)
Cleared existing restaurants
✅ Successfully seeded 100 restaurants for India!

📊 Summary:
   Luxury Dining: 15
   Upscale Dining: 25
   Moderate Dining: 35
   Budget Dining: 25
   Average Cost for Two: ₹1,247

🏙️  Restaurants by City:
   Mumbai: 7 restaurants
   Delhi: 7 restaurants
   ...

🍽️  Top Cuisines:
   North Indian: 12 restaurants
   South Indian: 10 restaurants
   ...

═══════════════════════════════════════════════════════════
🎉 ALL DONE! Database seeding completed successfully!
═══════════════════════════════════════════════════════════

📝 Summary:
   ✅ 100 Hotels added across India (INR pricing)
   ✅ 100 Restaurants added across India (INR pricing)
   ✅ Multiple cities covered (Mumbai, Delhi, Bangalore, etc.)
   ✅ Various price ranges (Budget to Luxury)

🚀 You can now test the application with mock data!
   Frontend: http://localhost:5000
   Hotels: http://localhost:5000/hotels
   Restaurants: http://localhost:5000/restaurants
```

## 🗑️ Clear Data

To clear all data and start fresh, the seeding scripts automatically clear existing data before seeding.

## 🧪 Testing

After seeding, you can test:

1. **Frontend Pages**:
   - Hotels listing: http://localhost:5000/hotels
   - Restaurants listing: http://localhost:5000/restaurants

2. **API Endpoints**:
   ```bash
   # Get all hotels
   curl http://localhost:3002/api/v1/hotels

   # Get hotels in Mumbai
   curl http://localhost:3002/api/v1/hotels?city=Mumbai

   # Get all restaurants
   curl http://localhost:3003/api/v1/restaurants

   # Get restaurants in Delhi
   curl http://localhost:3003/api/v1/restaurants?city=Delhi
   ```

3. **Search & Filters**:
   - Search by city, price range, rating
   - Filter by amenities, cuisine types
   - Pagination and sorting

## 📝 Notes

- All prices are in **Indian Rupees (INR)**
- Phone numbers are in Indian format (+91-XXXXXXXXXX)
- Addresses use common Indian street names
- Featured hotels/restaurants are the first 20/15 entries
- Images use Unsplash URLs (external)
- Realistic opening hours, capacity, and amenities

## 🔄 Re-seeding

To refresh data:
```bash
npm run seed
```

This will clear and re-seed with new random variations.

## 🐛 Troubleshooting

### Connection Issues
- Ensure MongoDB is running
- Check connection URIs
- Verify network connectivity if using Docker

### Permission Issues
- Ensure MongoDB user has write permissions
- Check firewall settings

### Data Not Appearing
- Verify correct database names
- Check backend service MongoDB connections
- Restart backend services after seeding

## 📞 Support

If you encounter issues, check:
1. MongoDB connection strings
2. Database service status
3. Backend service logs
