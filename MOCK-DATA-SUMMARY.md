# Mock Data Summary - India Hotel & Restaurant Booking System

## ✅ Data Successfully Seeded!

### 🏨 Hotels: **100 Total**

#### By Star Rating
- **5⭐ Luxury Hotels**: 20 hotels
  - Price Range: ₹8,000 - ₹25,000/night
  - Premium amenities & services

- **4⭐ Premium Hotels**: 30 hotels
  - Price Range: ₹4,000 - ₹10,000/night
  - Excellent facilities

- **3⭐ Mid-Range Hotels**: 30 hotels
  - Price Range: ₹2,000 - ₹5,000/night
  - Comfortable accommodation

- **2⭐ Budget Hotels**: 20 hotels
  - Price Range: ₹800 - ₹2,500/night
  - Basic amenities

**Average Price**: ₹6,641/night

#### By City (7 hotels each in major cities)
- Mumbai (7)
- Delhi (7)
- Bangalore (7)
- Hyderabad (7)
- Chennai (7)
- Kolkata (7)
- Pune (7)
- Ahmedabad (7)
- Jaipur (7)
- Goa (7)
- Udaipur (6)
- Agra (6)
- Kochi (6)
- Mysore (6)
- Varanasi (6)

#### Features
- 50-200 rooms per hotel
- Multiple amenities (wifi, parking, pool, gym, spa, restaurant, etc.)
- Check-in: 14:00, Check-out: 11:00
- Cancellation policy included
- Multiple images per hotel
- Contact information
- Real availability status

---

### 🍽️ Restaurants: **100 Total**

#### By Price Range
- **Luxury Dining**: 15 restaurants
  - Cost for Two: ₹3,000 - ₹5,000
  - Fine dining experience

- **Upscale Dining**: 25 restaurants
  - Cost for Two: ₹1,500 - ₹3,000
  - Premium cuisine

- **Moderate Dining**: 35 restaurants
  - Cost for Two: ₹600 - ₹1,500
  - Great value

- **Budget Dining**: 25 restaurants
  - Cost for Two: ₹200 - ₹600
  - Affordable meals

**Average Cost for Two**: ₹1,643

#### By City (6-7 restaurants per city)
- Mumbai (7)
- Delhi (7)
- Bangalore (7)
- Hyderabad (7)
- Chennai (7)
- Kolkata (7)
- Pune (7)
- Ahmedabad (7)
- Jaipur (7)
- Goa (7)
- Udaipur (6)
- Agra (6)
- Kochi (6)
- Mysore (6)
- Varanasi (6)

#### Top Cuisines
1. Chinese (16 restaurants)
2. South Indian (9)
3. Tamil (9)
4. Konkani (9)
5. Maharashtrian (9)
6. Kerala (9)
7. Punjabi (9)
8. Goan (9)
9. East Indian (9)
10. North Indian (9)

#### Features
- 30-180 seating capacity
- Multiple features (outdoor seating, live music, rooftop, garden, etc.)
- Opening hours: 7:00 AM - 11:30 PM (varies)
- Parking availability
- Alcohol serving options
- Vegetarian & vegan options
- Multiple images per restaurant

---

## 🎯 How to Access

### Frontend URLs
- **Homepage**: http://localhost:5000
- **Hotels Listing**: http://localhost:5000/hotels
- **Restaurants Listing**: http://localhost:5000/restaurants
- **Login**: http://localhost:5000/auth/login
- **Register**: http://localhost:5000/auth/register

### API Endpoints

#### Hotels API (Port 3002)
```bash
# Get all hotels
GET http://localhost:3002/api/v1/hotels

# Filter by city
GET http://localhost:3002/api/v1/hotels?city=Mumbai

# Filter by price range
GET http://localhost:3002/api/v1/hotels?minPrice=2000&maxPrice=5000

# Filter by rating
GET http://localhost:3002/api/v1/hotels?minRating=4

# Get single hotel
GET http://localhost:3002/api/v1/hotels/{id}
```

#### Restaurants API (Port 3003)
```bash
# Get all restaurants
GET http://localhost:3003/api/v1/restaurants

# Filter by city
GET http://localhost:3003/api/v1/restaurants?city=Delhi

# Filter by cuisine
GET http://localhost:3003/api/v1/restaurants?cuisine=North Indian

# Filter by price range
GET http://localhost:3003/api/v1/restaurants?priceRange=moderate

# Get single restaurant
GET http://localhost:3003/api/v1/restaurants/{id}
```

---

## 🧪 Testing Scenarios

### 1. Search Hotels
- Go to http://localhost:5000/hotels
- Try searching for "Mumbai"
- Filter by price range: ₹2000-₹5000
- Filter by rating: 4+ stars
- View pagination

### 2. Search Restaurants
- Go to http://localhost:5000/restaurants
- Try searching for "Bangalore"
- Filter by cuisine: "South Indian"
- Filter by price range: "Moderate"
- View results

### 3. View Details
- Click on any hotel/restaurant card
- View full details (Note: detail pages need to be implemented)

### 4. Register & Login
- Create new account: http://localhost:5000/auth/register
- Login: http://localhost:5000/auth/login
- Browse authenticated features

---

## 💰 Currency & Pricing

All prices are in **Indian Rupees (INR ₹)**

### Hotel Price Distribution
- **Luxury**: ₹8,000 - ₹25,000/night (20 hotels)
- **Premium**: ₹4,000 - ₹10,000/night (30 hotels)
- **Mid-Range**: ₹2,000 - ₹5,000/night (30 hotels)
- **Budget**: ₹800 - ₹2,500/night (20 hotels)

### Restaurant Price Distribution
- **Luxury**: ₹3,000 - ₹5,000 for two (15 restaurants)
- **Upscale**: ₹1,500 - ₹3,000 for two (25 restaurants)
- **Moderate**: ₹600 - ₹1,500 for two (35 restaurants)
- **Budget**: ₹200 - ₹600 for two (25 restaurants)

---

## 🗄️ Database Information

### MongoDB Collections

**Hotel Service Database**: `hotel-service`
- Collection: `hotels`
- Records: 100

**Restaurant Service Database**: `restaurant-service`
- Collection: `restaurants`
- Records: 100

### Connection Details
```
Host: localhost
Port: 27017
Username: admin
Password: admin123
Auth Database: admin
```

### MongoDB Connection Strings
```
Hotels: mongodb://admin:admin123@localhost:27017/hotel-service?authSource=admin
Restaurants: mongodb://admin:admin123@localhost:27017/restaurant-service?authSource=admin
```

---

## 🔄 Re-seeding Data

To refresh the mock data:

```bash
cd database
npm run seed
```

This will:
1. Clear existing data
2. Generate new random data
3. Seed 100 hotels
4. Seed 100 restaurants

---

## 📊 Data Quality

### Hotels
- ✅ Realistic Indian hotel names
- ✅ Actual Indian cities and states
- ✅ Valid Indian ZIP codes
- ✅ Indian phone numbers (+91 format)
- ✅ Realistic amenities
- ✅ Proper pricing in INR
- ✅ Various star ratings
- ✅ Availability tracking
- ✅ Images (Unsplash URLs)

### Restaurants
- ✅ Authentic Indian restaurant names
- ✅ Real Indian cuisines
- ✅ Actual Indian cities and states
- ✅ Valid Indian ZIP codes
- ✅ Indian phone numbers (+91 format)
- ✅ Realistic features
- ✅ Proper pricing in INR
- ✅ Operating hours
- ✅ Seating capacity
- ✅ Images (Unsplash URLs)

---

## 🎨 Frontend Integration Status

### ✅ Completed
- Stunning landing page with animations
- Hotels listing page with search & filters
- Restaurants listing page with search & filters
- Login page with form validation
- Register page with form validation
- API integration with all backend services
- React Query data fetching
- Toast notifications
- Loading states
- Error handling
- Responsive design
- CORS configuration

### ⏳ To Be Implemented
- Hotel detail pages
- Restaurant detail pages
- Booking forms
- Payment integration
- User dashboard
- Booking history
- Reviews & ratings

---

## 🚀 Quick Commands

```bash
# View all services status
docker ps

# View hotels in MongoDB
docker exec -it booking-mongodb mongosh -u admin -p admin123 --authenticationDatabase admin hotel-service --eval "db.hotels.countDocuments()"

# View restaurants in MongoDB
docker exec -it booking-mongodb mongosh -u admin -p admin123 --authenticationDatabase admin restaurant-service --eval "db.restaurants.countDocuments()"

# Restart backend services
docker compose restart user-service hotel-service restaurant-service booking-service

# View logs
docker compose logs hotel-service
docker compose logs restaurant-service
```

---

## 📝 Notes

1. **Images**: Using Unsplash URLs. In production, you should use your own CDN.
2. **Availability**: Room/table availability is randomly generated (30-70% occupied).
3. **Featured**: First 20 hotels and 15 restaurants are marked as featured.
4. **Ratings**: Generated based on price tier with realistic variations.
5. **Phone Numbers**: Random but valid Indian format.
6. **Emails**: Generated with hotel/restaurant naming convention.

---

## 🎉 Success!

Your application now has **200 records** of mock data (100 hotels + 100 restaurants) all focused on India with INR pricing!

You can now fully test:
- Search functionality
- Filtering and sorting
- Pagination
- Data display
- API integration
- User flows

**Start testing at**: http://localhost:5000

---

*Last Updated: 2025-11-13*
*Database seeded with Indian cities, INR currency, and authentic Indian hospitality data*
