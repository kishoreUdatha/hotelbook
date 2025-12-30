# Admin Portal Access Guide

This guide explains how to create an admin user and access the admin portal.

## Quick Start

### Method 1: Using the Admin Creation Script (Easiest)

1. **Navigate to user-service directory:**
   ```bash
   cd backend/services/user-service
   ```

2. **Run the admin creation script:**
   ```bash
   node scripts/create-admin.js
   ```

3. **Default admin credentials will be created:**
   - Email: `admin@hotelbook.com`
   - Password: `Admin@123456`

4. **Login to the portal:**
   - Go to: http://localhost:5000/auth/login (or whatever port your frontend is running on)
   - Enter the admin credentials
   - You'll be redirected to the homepage
   - Navigate to: http://localhost:5000/admin

### Method 2: Register and Update via Database

1. **Register a regular user:**
   - Go to: http://localhost:5000/auth/register
   - Fill in your details and create an account

2. **Update the user role to admin in database:**

   **Using PostgreSQL CLI:**
   ```sql
   -- Connect to your database
   psql -U postgres -d hotelbook_users

   -- Update user role to admin
   UPDATE users
   SET role = 'admin',
       status = 'active',
       "isEmailVerified" = true
   WHERE email = 'your-email@example.com';
   ```

3. **Login with your account:**
   - Go to: http://localhost:5000/auth/login
   - Use your registered credentials
   - Navigate to: http://localhost:5000/admin

## Admin Portal Features

Once logged in as admin, you can access:

### Dashboard (`/admin`)
- 📊 Platform overview with key metrics
- 👥 User statistics (total, active, new, suspended)
- 🏨 Hotel statistics (if hotel service is running)
- 📈 User growth trends

### User Management (`/admin/users`)
- View all users with pagination
- Search users by name or email
- Filter by status and role
- Activate, suspend, or delete users
- Export users to CSV

### Hotel Management (`/admin/hotels`)
- View all hotels on the platform
- See occupancy rates and availability
- Filter by status and star rating

### Analytics (`/admin/analytics`)
- Advanced user analytics
- Registration trends
- Period-based analysis

### Settings (`/admin/settings`)
- View service status
- Configure system features
- Manage system limits

## Troubleshooting

### Issue: "Please login to access this page"
**Solution:** Login first at `/auth/login` before accessing `/admin`

### Issue: "You do not have permission to access this page"
**Solution:** Update your role in the database:
```sql
UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';
```

### Issue: Database connection error
**Solution:** Check your `.env` file has correct database credentials

## Security

⚠️ **Change default password immediately** after first login!

---

**Default Admin Credentials:**
- 📧 Email: `admin@hotelbook.com`
- 🔑 Password: `Admin@123456`
