const { execSync } = require('child_process');
const path = require('path');

console.log('🌱 Starting database seeding for India-based Hotel & Restaurant Booking System...\n');

// MongoDB connection URIs
const HOTEL_DB_URI = process.env.HOTEL_DB_URI || 'mongodb://admin:admin123@localhost:27017/hotel-service?authSource=admin';
const RESTAURANT_DB_URI = process.env.RESTAURANT_DB_URI || 'mongodb://admin:admin123@localhost:27017/restaurant-service?authSource=admin';

console.log('📡 Database Connections:');
console.log(`   Hotel DB: ${HOTEL_DB_URI}`);
console.log(`   Restaurant DB: ${RESTAURANT_DB_URI}\n`);

// Seed Hotels
console.log('🏨 Seeding Hotels...');
console.log('─'.repeat(60));
try {
  execSync(`node ${path.join(__dirname, 'seed-hotels-india.js')}`, {
    stdio: 'inherit',
    env: { ...process.env, HOTEL_DB_URI }
  });
  console.log('─'.repeat(60));
  console.log('✅ Hotels seeded successfully!\n');
} catch (error) {
  console.error('❌ Error seeding hotels:', error.message);
  process.exit(1);
}

// Seed Restaurants
console.log('🍽️  Seeding Restaurants...');
console.log('─'.repeat(60));
try {
  execSync(`node ${path.join(__dirname, 'seed-restaurants-india.js')}`, {
    stdio: 'inherit',
    env: { ...process.env, RESTAURANT_DB_URI }
  });
  console.log('─'.repeat(60));
  console.log('✅ Restaurants seeded successfully!\n');
} catch (error) {
  console.error('❌ Error seeding restaurants:', error.message);
  process.exit(1);
}

console.log('═'.repeat(60));
console.log('🎉 ALL DONE! Database seeding completed successfully!');
console.log('═'.repeat(60));
console.log('\n📝 Summary:');
console.log('   ✅ 100 Hotels added across India (INR pricing)');
console.log('   ✅ 100 Restaurants added across India (INR pricing)');
console.log('   ✅ Multiple cities covered (Mumbai, Delhi, Bangalore, etc.)');
console.log('   ✅ Various price ranges (Budget to Luxury)');
console.log('\n🚀 You can now test the application with mock data!');
console.log('   Frontend: http://localhost:5000');
console.log('   Hotels: http://localhost:5000/hotels');
console.log('   Restaurants: http://localhost:5000/restaurants\n');
