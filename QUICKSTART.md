# 🚀 Quick Start Guide

Get the booking system running in 5 minutes!

## ⚡ Super Quick Start (Windows)

### Prerequisites Check
```bash
node --version  # Must be v20+
docker --version  # Docker must be installed
```

### One-Click Start
1. **Double-click `START.bat`** in the project root
2. Wait 2 minutes for all services to start
3. Open browser to **http://localhost:5000**

That's it! 🎉

---

## 📋 Manual Start (All Platforms)

### 1. Install Dependencies (First Time Only)

```bash
# Root directory
npm install

# Install all service dependencies
npm run install:all
```

### 2. Setup Environment Variables (First Time Only)

```bash
# Copy environment files
cd backend/services/user-service && cp .env.example .env && cd ../../..
cd backend/services/hotel-service && cp .env.example .env && cd ../../..
cd backend/services/restaurant-service && cp .env.example .env && cd ../../..
cd backend/services/booking-service && cp .env.example .env && cd ../../..
cd frontend && cp .env.example .env.local && cd ..
```

**Important**: Update `STRIPE_SECRET_KEY` in `backend/services/booking-service/.env` and `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` in `frontend/.env.local` with your Stripe test keys from https://dashboard.stripe.com/test/apikeys

### 3. Start Docker Containers

```bash
docker-compose up -d
```

Wait 30 seconds for databases to initialize.

### 4. Start Backend Services

Open 4 separate terminals:

**Terminal 1:**
```bash
cd backend/services/user-service
npm run dev
```

**Terminal 2:**
```bash
cd backend/services/hotel-service
npm run dev
```

**Terminal 3:**
```bash
cd backend/services/restaurant-service
npm run dev
```

**Terminal 4:**
```bash
cd backend/services/booking-service
npm run dev
```

### 5. Start Frontend

**Terminal 5:**
```bash
cd frontend
npm run dev
```

### 6. Access the Application

🌐 **Main App**: http://localhost:5000

---

## 🔍 Verify Everything is Running

Run health check:
```bash
node scripts/health-check.js
```

Expected output:
```
✅ User Service            - Running on http://localhost:3001/health
✅ Hotel Service           - Running on http://localhost:3002/health
✅ Restaurant Service      - Running on http://localhost:3003/health
✅ Booking Service         - Running on http://localhost:3004/health
✅ Frontend                - Running on http://localhost:5000
```

---

## 🌐 Access URLs

### Main Application
- **Frontend**: http://localhost:5000

### API Services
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

---

## 🧪 Test the System

### 1. Create an Account
1. Go to http://localhost:5000
2. Click "Sign Up Now"
3. Fill in your details
4. Submit the form

### 2. Login
1. Click "Login"
2. Enter your email and password
3. You're in!

### 3. Browse Hotels
1. Click "Search Hotels"
2. Browse available hotels
3. View details

### 4. Make a Booking
1. Select a hotel
2. Choose dates
3. Select a room
4. Proceed to checkout
5. Use Stripe test card: `4242 4242 4242 4242`
   - Exp: Any future date
   - CVC: Any 3 digits
   - ZIP: Any 5 digits

---

## 🛑 Stop Everything

### Windows
Double-click `STOP.bat`

### Manual
```bash
# Stop Docker containers
docker-compose down

# Kill Node.js processes (Windows)
taskkill /F /IM node.exe

# Kill Node.js processes (Mac/Linux)
pkill -f node
```

---

## ⚠️ Troubleshooting

### Port Already in Use
```bash
npx kill-port 5000 3001 3002 3003 3004
```

### Docker Issues
```bash
# Reset everything
docker-compose down -v
docker-compose up -d
```

### Service Won't Start
1. Check if port is available
2. Verify `.env` file exists
3. Run `npm install` in that service directory
4. Check terminal for error messages

### Database Connection Failed
```bash
# Restart Docker containers
docker-compose restart postgres mongodb redis
```

---

## 📚 Full Documentation

For detailed information, see:
- **Setup Guide**: `SETUP.md`
- **Architecture**: `README.md`
- **API Docs**: Individual service `README.md` files

---

## 💡 Tips

1. **First time setup takes longer** - Dependencies need to download
2. **Wait 1-2 minutes** after starting for all services to fully initialize
3. **Check terminal windows** for any error messages
4. **Use Stripe test mode** - Never use real credit cards
5. **Database resets** - Run `docker-compose down -v` to clear all data

---

## 🎯 Common Tasks

### View Logs
```bash
# Docker logs
docker-compose logs -f

# Specific service logs
docker-compose logs -f postgres
docker-compose logs -f mongodb
```

### Reset Database
```bash
docker-compose down -v
docker-compose up -d
```

### Update Dependencies
```bash
npm run install:all
```

### Check Service Health
```bash
curl http://localhost:3001/health
curl http://localhost:3002/health
curl http://localhost:3003/health
curl http://localhost:3004/health
```

---

## 🆘 Need Help?

1. Check `SETUP.md` for detailed troubleshooting
2. Verify all prerequisites are installed
3. Make sure Docker Desktop is running
4. Check that no other services are using ports 5000, 3001-3004
5. Review terminal output for error messages

---

**Happy Booking! 🎉**
