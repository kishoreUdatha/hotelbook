/**
 * Script to create an admin user
 * Run: node scripts/create-admin.js
 */

require('dotenv').config();
const User = require('../src/models/User');
const sequelize = require('../src/config/database');

async function createAdminUser() {
  try {
    // Connect to database
    await sequelize.authenticate();
    console.log('Database connected successfully');

    // Sync User model
    await User.sync();

    // Admin user details
    const adminData = {
      email: 'admin@hotelbook.com',
      password: 'Admin@123456', // Change this to a secure password
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin',
      status: 'active',
      isEmailVerified: true
    };

    // Check if admin already exists
    const existingAdmin = await User.findOne({
      where: { email: adminData.email }
    });

    if (existingAdmin) {
      console.log('❌ Admin user already exists with email:', adminData.email);

      // Update existing user to admin if needed
      if (existingAdmin.role !== 'admin') {
        existingAdmin.role = 'admin';
        existingAdmin.status = 'active';
        await existingAdmin.save();
        console.log('✅ Existing user updated to admin role');
      }
    } else {
      // Create new admin user
      const admin = await User.create(adminData);
      console.log('✅ Admin user created successfully!');
      console.log('\n📧 Email:', adminData.email);
      console.log('🔑 Password:', adminData.password);
      console.log('\n⚠️  IMPORTANT: Change the password after first login!\n');
    }

    console.log('\n🚀 You can now login at: http://localhost:5000/auth/login');
    console.log('📱 Then navigate to: http://localhost:5000/admin\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin user:', error);
    process.exit(1);
  }
}

createAdminUser();
