# CORS Error Fix Guide

## What was the problem?

You got this error:
```
Access to XMLHttpRequest at 'http://localhost:3001/api/v1/auth/login' from origin 'http://localhost:5000'
has been blocked by CORS policy
```

**Reason:** The backend was only allowing requests from `http://localhost:3000`, but your frontend is running on `http://localhost:5000`.

## What I fixed:

1. ✅ Created `.env` file for user-service with port 5000 in CORS_ORIGINS
2. ✅ Created `.env` file for hotel-service with port 5000 in CORS_ORIGINS
3. ✅ Updated database names to match your project (hotelbook_users, hotelbook_hotels)

## How to apply the fix:

### **STEP 1: Restart Backend Services**

**Stop** any running backend services (press Ctrl+C in the terminal), then restart:

**User Service:**
```bash
cd backend/services/user-service
npm start
```

**Hotel Service (if running):**
```bash
cd backend/services/hotel-service
npm start
```

### **STEP 2: Verify CORS is working**

After restart, you should see in the user-service terminal:
```
✓ Server is running on port 3001
✓ CORS enabled for: http://localhost:3000,http://localhost:5000
```

### **STEP 3: Try logging in again**

1. Go to: http://localhost:5000/auth/login
2. Try to login - CORS error should be gone!

## Database Configuration

**IMPORTANT:** Update these values in the `.env` files if your database settings are different:

```env
DB_HOST=localhost          # Change if database is on another host
DB_PORT=5432              # Default PostgreSQL port
DB_NAME=hotelbook_users   # Update to your actual database name
DB_USER=postgres          # Update to your database user
DB_PASSWORD=postgres      # Update to your database password
```

## Common Issues:

### Issue 1: Still getting CORS error
**Solution:** Make sure you **restarted** the backend service after creating the .env file

### Issue 2: Database connection error
**Solution:** Update the database credentials in `.env` file:
- DB_NAME
- DB_USER
- DB_PASSWORD

### Issue 3: JWT errors
**Solution:** The JWT_SECRET is set, but you can change it to something more secure for production

## What are the .env files?

The `.env` files I created:
- ✅ `backend/services/user-service/.env` - User service configuration
- ✅ `backend/services/hotel-service/.env` - Hotel service configuration

These files contain:
- Port numbers
- Database connection details
- CORS allowed origins (now includes port 5000!)
- JWT secrets
- Rate limiting settings

## Next Steps:

1. ✅ Restart backend services
2. ✅ Update database credentials if needed
3. ✅ Try logging in at http://localhost:5000/auth/login
4. ✅ Access admin portal at http://localhost:5000/admin

The CORS error should now be fixed!
