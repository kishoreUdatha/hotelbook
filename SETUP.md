# Local Setup Guide - Hotel & Restaurant Booking System

Complete guide to run the entire booking system on your local machine.

## Prerequisites

Before starting, ensure you have the following installed:

- **Node.js** v20.x or higher ([Download](https://nodejs.org/))
- **npm** v10.x or higher (comes with Node.js)
- **Docker Desktop** ([Download](https://www.docker.com/products/docker-desktop/))
- **Git** ([Download](https://git-scm.com/))

Verify installations:
```bash
node --version  # Should be v20.x or higher
npm --version   # Should be v10.x or higher
docker --version
docker-compose --version
```

---

## Quick Start (Recommended)

### Option 1: One-Command Startup

```bash
# Run the startup script
npm run start:all
```

This will:
1. Install all dependencies
2. Start Docker containers (databases)
3. Start all backend services
4. Start the frontend application

---

## Manual Setup (Step-by-Step)

### Step 1: Install Dependencies

Install dependencies for all services:

```bash
# User Service
cd backend/services/user-service
npm install
cd ../../..

# Hotel Service
cd backend/services/hotel-service
npm install
cd ../../..

# Restaurant Service
cd backend/services/restaurant-service
npm install
cd ../../..

# Booking Service
cd backend/services/booking-service
npm install
cd ../../..

# Frontend
cd frontend
npm install
cd ..
```

### Step 2: Setup Environment Variables

#### User Service
```bash
cd backend/services/user-service
cp .env.example .env
```

Edit `.env` and update if needed (default values should work):
```env
PORT=3001
DATABASE_URL=postgresql://postgres:postgres123@localhost:5432/booking_db
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=redis123
JWT_SECRET=your_jwt_secret_change_in_production
REFRESH_TOKEN_SECRET=your_refresh_secret_change_in_production
```

#### Hotel Service
```bash
cd backend/services/hotel-service
cp .env.example .env
```

#### Restaurant Service
```bash
cd backend/services/restaurant-service
cp .env.example .env
```

#### Booking Service
```bash
cd backend/services/booking-service
cp .env.example .env
```

Update Stripe keys:
```env
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
```

**Get Stripe Keys:**
1. Go to [Stripe Dashboard](https://dashboard.stripe.com/test/apikeys)
2. Copy your test keys (start with `sk_test_` and `pk_test_`)

#### Frontend
```bash
cd frontend
cp .env.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_HOTEL_SERVICE_URL=http://localhost:3002
NEXT_PUBLIC_RESTAURANT_SERVICE_URL=http://localhost:3003
NEXT_PUBLIC_BOOKING_SERVICE_URL=http://localhost:3004
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
```

### Step 3: Start Infrastructure (Docker)

Start all database and infrastructure services:

```bash
docker-compose up -d
```

This starts:
- PostgreSQL (port 5432)
- MongoDB (port 27017)
- Redis (port 6379)
- Elasticsearch (ports 9200, 9300)
- pgAdmin (port 5050)
- Mongo Express (port 8081)

**Wait 30 seconds** for all services to be fully ready.

Verify Docker containers are running:
```bash
docker-compose ps
```

### Step 4: Start Backend Services

Open 4 separate terminals and run:

**Terminal 1 - User Service:**
```bash
cd backend/services/user-service
npm run dev
```
✅ Running on http://localhost:3001

**Terminal 2 - Hotel Service:**
```bash
cd backend/services/hotel-service
npm run dev
```
✅ Running on http://localhost:3002

**Terminal 3 - Restaurant Service:**
```bash
cd backend/services/restaurant-service
npm run dev
```
✅ Running on http://localhost:3003

**Terminal 4 - Booking Service:**
```bash
cd backend/services/booking-service
npm run dev
```
✅ Running on http://localhost:3004

### Step 5: Start Frontend

**Terminal 5 - Frontend:**
```bash
cd frontend
npm run dev
```
✅ Running on http://localhost:3000

---

## Access the Application

### Frontend
- **Main Application**: http://localhost:3000

### Backend APIs
- **User Service**: http://localhost:3001
- **Hotel Service**: http://localhost:3002
- **Restaurant Service**: http://localhost:3003
- **Booking Service**: http://localhost:3004

### Database Management
- **pgAdmin**: http://localhost:5050
  - Email: `admin@bookingsystem.com`
  - Password: `admin123`

- **Mongo Express**: http://localhost:8081
  - Username: `admin`
  - Password: `admin123`

### Health Checks
Verify all services are running:
```bash
curl http://localhost:3001/health  # User Service
curl http://localhost:3002/health  # Hotel Service
curl http://localhost:3003/health  # Restaurant Service
curl http://localhost:3004/health  # Booking Service
```

---

## Testing the System

### 1. Create a User Account

**Using Frontend:**
- Go to http://localhost:3000
- Click "Sign Up Now"
- Fill in registration form
- Verify email (check terminal logs for verification link)

**Using API:**
```bash
curl -X POST http://localhost:3001/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "Test123456",
    "phoneNumber": "+1234567890"
  }'
```

### 2. Login

```bash
curl -X POST http://localhost:3001/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Test123456"
  }'
```

Save the `accessToken` from the response.

### 3. Browse Hotels

```bash
curl http://localhost:3002/api/v1/hotels
```

### 4. Search Restaurants

```bash
curl http://localhost:3003/api/v1/restaurants
```

---

## Troubleshooting

### Port Already in Use

If you see "Port already in use" errors:

```bash
# Find and kill process on port 3001
npx kill-port 3001

# Or kill multiple ports
npx kill-port 3001 3002 3003 3004 3000
```

### Docker Issues

**Containers won't start:**
```bash
# Stop all containers
docker-compose down

# Remove volumes and start fresh
docker-compose down -v

# Start again
docker-compose up -d
```

**Check container logs:**
```bash
docker-compose logs postgres
docker-compose logs mongodb
docker-compose logs redis
```

### Database Connection Issues

**PostgreSQL not connecting:**
```bash
# Check if PostgreSQL is running
docker-compose ps postgres

# Check logs
docker-compose logs postgres

# Restart PostgreSQL
docker-compose restart postgres
```

**MongoDB not connecting:**
```bash
docker-compose restart mongodb
docker-compose logs mongodb
```

### Service Not Starting

**Check logs:**
```bash
cd backend/services/user-service
npm run dev
# Check terminal output for errors
```

**Common issues:**
- Missing `.env` file → Copy from `.env.example`
- Wrong database credentials → Check `.env` file
- Node modules not installed → Run `npm install`
- Port already in use → Kill the process using the port

### Frontend Build Errors

```bash
cd frontend
rm -rf .next node_modules
npm install
npm run dev
```

---

## Development Tips

### Hot Reload

All services have hot reload enabled:
- Backend: Changes auto-restart (nodemon)
- Frontend: Changes auto-refresh (Next.js)

### Database Access

**PostgreSQL via pgAdmin:**
1. Go to http://localhost:5050
2. Login with credentials
3. Add new server:
   - Name: `Booking DB`
   - Host: `postgres` (or `localhost`)
   - Port: `5432`
   - Username: `postgres`
   - Password: `postgres123`

**MongoDB via Mongo Express:**
1. Go to http://localhost:8081
2. Login with credentials
3. Browse `booking_bookings` database

### API Testing

**Using cURL:**
```bash
# Get all hotels
curl http://localhost:3002/api/v1/hotels

# Search restaurants
curl "http://localhost:3003/api/v1/restaurants?city=New%20York"
```

**Using Postman:**
- Import the API collection (if available)
- Set base URLs for each service
- Add Bearer token for protected routes

### Logs

**Service logs location:**
```
backend/services/user-service/logs/
backend/services/hotel-service/logs/
backend/services/restaurant-service/logs/
backend/services/booking-service/logs/
```

**Docker logs:**
```bash
docker-compose logs -f  # Follow all logs
docker-compose logs -f postgres  # Follow specific service
```

---

## Stopping Services

### Stop Backend Services
Press `Ctrl+C` in each terminal running a service.

### Stop Docker Containers
```bash
# Stop all containers
docker-compose down

# Stop and remove volumes (resets databases)
docker-compose down -v
```

### Stop Everything
```bash
# Kill all Node processes
pkill -f node

# Stop Docker
docker-compose down
```

---

## Data Seeding (Optional)

To populate the database with sample data:

```bash
# Run seed scripts (if available)
cd backend/services/hotel-service
npm run seed

cd ../restaurant-service
npm run seed
```

---

## Next Steps

1. **Create Sample Data**: Add hotels, restaurants, and amenities
2. **Test Booking Flow**: Make a hotel or restaurant booking
3. **Test Payments**: Use Stripe test cards
4. **Explore Admin Features**: Manage bookings and users

---

## Support

If you encounter any issues:

1. Check this troubleshooting guide
2. Review service logs
3. Verify all environment variables
4. Ensure all dependencies are installed
5. Check that Docker containers are running

---

## Production Deployment

For production deployment:
- Use environment-specific `.env` files
- Change all default passwords
- Use production Stripe keys
- Enable SSL/HTTPS
- Configure proper CORS origins
- Set up monitoring and logging
- Use production database credentials
- Enable rate limiting
- Set up backup strategies
