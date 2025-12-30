-- SQL Script to create an admin user
-- Note: Password hash is for 'Admin@123456'
-- You can generate a new hash using bcrypt online or in Node.js

-- Option 1: Update existing user to admin
UPDATE users
SET role = 'admin',
    status = 'active',
    "isEmailVerified" = true
WHERE email = 'your-email@example.com';

-- Option 2: Insert new admin user (if no user exists)
-- First, generate a bcrypt hash for your password using:
-- bcrypt.hashSync('YourPassword', 10)

INSERT INTO users (
    id,
    email,
    "passwordHash",
    "firstName",
    "lastName",
    role,
    status,
    "isEmailVerified",
    "createdAt",
    "updatedAt"
) VALUES (
    gen_random_uuid(),
    'admin@hotelbook.com',
    '$2b$10$YourBcryptHashHere', -- Replace with actual bcrypt hash
    'Admin',
    'User',
    'admin',
    'active',
    true,
    NOW(),
    NOW()
) ON CONFLICT (email) DO NOTHING;

-- Verify admin user was created
SELECT id, email, "firstName", "lastName", role, status, "isEmailVerified"
FROM users
WHERE role = 'admin';
