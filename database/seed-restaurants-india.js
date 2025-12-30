const mongoose = require('mongoose');

// Restaurant Schema
const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  country: { type: String, default: 'India' },
  zipCode: { type: String },
  cuisine: [String],
  rating: { type: Number, default: 0, min: 0, max: 5 },
  priceRange: {
    type: String,
    enum: ['budget', 'moderate', 'upscale', 'luxury'],
    required: true
  },
  averageCostForTwo: { type: Number, required: true },
  currency: { type: String, default: 'INR' },
  images: [String],
  openingHours: {
    monday: { open: String, close: String },
    tuesday: { open: String, close: String },
    wednesday: { open: String, close: String },
    thursday: { open: String, close: String },
    friday: { open: String, close: String },
    saturday: { open: String, close: String },
    sunday: { open: String, close: String }
  },
  capacity: { type: Number, required: true },
  contactEmail: { type: String, required: true },
  contactPhone: { type: String, required: true },
  features: [String],
  dressCode: { type: String },
  parkingAvailable: { type: Boolean, default: false },
  alcoholServed: { type: Boolean, default: false },
  vegetarianOptions: { type: Boolean, default: true },
  veganOptions: { type: Boolean, default: false },
  featured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const Restaurant = mongoose.model('Restaurant', restaurantSchema);

// Indian cities and states
const indianCities = [
  { city: 'Mumbai', state: 'Maharashtra', zipPrefix: '400' },
  { city: 'Delhi', state: 'Delhi', zipPrefix: '110' },
  { city: 'Bangalore', state: 'Karnataka', zipPrefix: '560' },
  { city: 'Hyderabad', state: 'Telangana', zipPrefix: '500' },
  { city: 'Chennai', state: 'Tamil Nadu', zipPrefix: '600' },
  { city: 'Kolkata', state: 'West Bengal', zipPrefix: '700' },
  { city: 'Pune', state: 'Maharashtra', zipPrefix: '411' },
  { city: 'Ahmedabad', state: 'Gujarat', zipPrefix: '380' },
  { city: 'Jaipur', state: 'Rajasthan', zipPrefix: '302' },
  { city: 'Goa', state: 'Goa', zipPrefix: '403' },
  { city: 'Udaipur', state: 'Rajasthan', zipPrefix: '313' },
  { city: 'Agra', state: 'Uttar Pradesh', zipPrefix: '282' },
  { city: 'Kochi', state: 'Kerala', zipPrefix: '682' },
  { city: 'Mysore', state: 'Karnataka', zipPrefix: '570' },
  { city: 'Varanasi', state: 'Uttar Pradesh', zipPrefix: '221' }
];

const restaurantNames = [
  'Spice Garden', 'Curry House', 'Tandoor Palace', 'Masala Magic', 'Royal Biryani',
  'Chaat Corner', 'Dosa Delight', 'Punjab Kitchen', 'Bengali Bhoj', 'Coastal Cuisine',
  'Mughlai Darbar', 'South Indian Express', 'The Vegetarian', 'BBQ Nation', 'Barbeque King',
  'Chinese Wok', 'Oriental Express', 'Sushi Bar', 'Thai Kitchen', 'Mediterranean Grill',
  'Pizza Palace', 'Pasta House', 'Italian Garden', 'French Toast', 'American Diner',
  'Mexican Fiesta', 'Lebanese Feast', 'Arabian Nights', 'Persian Palace', 'Turkish Delight',
  'Fusion Kitchen', 'World Cuisine', 'Global Flavors', 'Continental Corner', 'Multi-Cuisine',
  'Street Food Joint', 'Food Court', 'Quick Bites', 'Snack Shack', 'Café Delight'
];

const restaurantTypes = [
  'Restaurant', 'Dhaba', 'Cafe', 'Fine Dining', 'Bistro', 'Lounge', 'Bar & Grill',
  'Fast Food', 'Food Court', 'Buffet', 'Cloud Kitchen'
];

const indianCuisines = [
  ['North Indian', 'Punjabi', 'Mughlai'],
  ['South Indian', 'Kerala', 'Tamil'],
  ['Bengali', 'East Indian'],
  ['Maharashtrian', 'Goan', 'Konkani'],
  ['Gujarati', 'Rajasthani'],
  ['Hyderabadi', 'Andhra'],
  ['Kashmiri', 'Himachali'],
  ['Street Food', 'Chaat', 'Fast Food'],
  ['Continental', 'Italian', 'Mexican'],
  ['Chinese', 'Thai', 'Japanese'],
  ['Middle Eastern', 'Mediterranean'],
  ['Multi-Cuisine', 'Indian', 'Chinese']
];

const features = [
  'outdoor-seating', 'live-music', 'rooftop', 'garden', 'private-dining', 'bar',
  'wifi', 'air-conditioned', 'delivery', 'takeaway', 'reservations',
  'credit-cards', 'wheelchair-accessible', 'kids-play-area', 'family-friendly',
  'romantic-ambience', 'buffet', 'breakfast', 'lunch', 'dinner', 'brunch'
];

const restaurantImages = [
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
  'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
  'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
  'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&q=80',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80'
];

const descriptions = [
  'Experience authentic flavors and traditional recipes in a modern ambiance.',
  'A culinary journey through India\'s rich food heritage with contemporary twists.',
  'Savor the finest dishes prepared by expert chefs using fresh, local ingredients.',
  'Where tradition meets innovation - a perfect dining destination for food lovers.',
  'Indulge in a gastronomic experience with our specially curated menu.',
  'Bringing you the taste of home with warm hospitality and delicious food.',
  'A food lover\'s paradise offering diverse flavors and exceptional service.',
  'Discover the art of fine dining in a welcoming and elegant atmosphere.',
  'Your go-to destination for memorable meals and delightful culinary experiences.',
  'From traditional favorites to innovative fusion - something for everyone.'
];

// Opening hours templates
const openingHours = {
  allDay: {
    monday: { open: '11:00', close: '23:00' },
    tuesday: { open: '11:00', close: '23:00' },
    wednesday: { open: '11:00', close: '23:00' },
    thursday: { open: '11:00', close: '23:00' },
    friday: { open: '11:00', close: '23:30' },
    saturday: { open: '11:00', close: '23:30' },
    sunday: { open: '11:00', close: '23:00' }
  },
  lunchDinner: {
    monday: { open: '12:00', close: '22:30' },
    tuesday: { open: '12:00', close: '22:30' },
    wednesday: { open: '12:00', close: '22:30' },
    thursday: { open: '12:00', close: '22:30' },
    friday: { open: '12:00', close: '23:00' },
    saturday: { open: '12:00', close: '23:00' },
    sunday: { open: '12:00', close: '22:30' }
  },
  breakfast: {
    monday: { open: '07:00', close: '23:00' },
    tuesday: { open: '07:00', close: '23:00' },
    wednesday: { open: '07:00', close: '23:00' },
    thursday: { open: '07:00', close: '23:00' },
    friday: { open: '07:00', close: '23:30' },
    saturday: { open: '07:00', close: '23:30' },
    sunday: { open: '07:00', close: '23:00' }
  }
};

// Generate 100 restaurants
function generateRestaurants() {
  const restaurants = [];

  for (let i = 0; i < 100; i++) {
    const location = indianCities[i % indianCities.length];
    const restaurantName = restaurantNames[i % restaurantNames.length];
    const restaurantType = restaurantTypes[i % restaurantTypes.length];
    const cuisineSet = indianCuisines[i % indianCuisines.length];

    // Price ranges
    let priceData;
    if (i < 15) {
      // Luxury (₹3000-₹5000 for two)
      priceData = { range: 'luxury', min: 3000, max: 5000, stars: 4.5 };
    } else if (i < 40) {
      // Upscale (₹1500-₹3000 for two)
      priceData = { range: 'upscale', min: 1500, max: 3000, stars: 4.0 };
    } else if (i < 75) {
      // Moderate (₹600-₹1500 for two)
      priceData = { range: 'moderate', min: 600, max: 1500, stars: 3.5 };
    } else {
      // Budget (₹200-₹600 for two)
      priceData = { range: 'budget', min: 200, max: 600, stars: 3.0 };
    }

    const capacity = Math.floor(Math.random() * 150) + 30; // 30-180 seats
    const avgCost = Math.floor(Math.random() * (priceData.max - priceData.min) + priceData.min);
    const rating = (Math.random() * 0.8 + (priceData.stars - 0.4)).toFixed(1);

    // Select 6-12 random features
    const numFeatures = Math.floor(Math.random() * 7) + 6;
    const selectedFeatures = [];
    const shuffledFeatures = [...features].sort(() => Math.random() - 0.5);
    for (let j = 0; j < numFeatures; j++) {
      selectedFeatures.push(shuffledFeatures[j]);
    }

    // Select 4-6 images
    const numImages = Math.floor(Math.random() * 3) + 4;
    const selectedImages = [];
    for (let j = 0; j < numImages; j++) {
      selectedImages.push(restaurantImages[j % restaurantImages.length]);
    }

    // Select opening hours
    const hoursType = ['allDay', 'lunchDinner', 'breakfast'][i % 3];

    const restaurant = {
      name: `${restaurantName} ${restaurantType}`,
      description: descriptions[i % descriptions.length],
      address: `${Math.floor(Math.random() * 500) + 1}, ${['MG Road', 'Park Street', 'Brigade Road', 'Commercial Street', 'Main Road', 'Market Area'][i % 6]}, ${location.city}`,
      city: location.city,
      state: location.state,
      country: 'India',
      zipCode: `${location.zipPrefix}${String(Math.floor(Math.random() * 100)).padStart(3, '0')}`,
      cuisine: cuisineSet,
      rating: parseFloat(rating),
      priceRange: priceData.range,
      averageCostForTwo: avgCost,
      currency: 'INR',
      images: selectedImages,
      openingHours: openingHours[hoursType],
      capacity: capacity,
      contactEmail: `reservations.${restaurantName.toLowerCase().replace(/\s+/g, '')}@restaurant${i}.com`,
      contactPhone: `+91-${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      features: selectedFeatures,
      dressCode: priceData.range === 'luxury' ? 'Smart Casual' : 'Casual',
      parkingAvailable: Math.random() > 0.5,
      alcoholServed: priceData.range !== 'budget' && Math.random() > 0.4,
      vegetarianOptions: true,
      veganOptions: Math.random() > 0.6,
      featured: i < 15, // First 15 restaurants are featured
      createdAt: new Date(Date.now() - Math.random() * 180 * 24 * 60 * 60 * 1000),
      updatedAt: new Date()
    };

    restaurants.push(restaurant);
  }

  return restaurants;
}

// Connect to MongoDB and seed data
async function seedRestaurants() {
  try {
    // Connect to MongoDB
    const MONGODB_URI = process.env.RESTAURANT_DB_URI || 'mongodb://admin:admin123@localhost:27017/restaurant-service?authSource=admin';
    await mongoose.connect(MONGODB_URI);

    console.log('Connected to MongoDB (Restaurant Service)');

    // Clear existing restaurants
    await Restaurant.deleteMany({});
    console.log('Cleared existing restaurants');

    // Generate and insert restaurants
    const restaurants = generateRestaurants();
    await Restaurant.insertMany(restaurants);

    console.log(`✅ Successfully seeded ${restaurants.length} restaurants for India!`);

    // Display summary
    const luxuryCount = await Restaurant.countDocuments({ priceRange: 'luxury' });
    const upscaleCount = await Restaurant.countDocuments({ priceRange: 'upscale' });
    const moderateCount = await Restaurant.countDocuments({ priceRange: 'moderate' });
    const budgetCount = await Restaurant.countDocuments({ priceRange: 'budget' });

    console.log('\n📊 Summary:');
    console.log(`   Luxury Dining: ${luxuryCount}`);
    console.log(`   Upscale Dining: ${upscaleCount}`);
    console.log(`   Moderate Dining: ${moderateCount}`);
    console.log(`   Budget Dining: ${budgetCount}`);

    const avgCost = await Restaurant.aggregate([
      { $group: { _id: null, avgCost: { $avg: '$averageCostForTwo' } } }
    ]);
    console.log(`   Average Cost for Two: ₹${Math.round(avgCost[0].avgCost)}`);

    const citiesCount = await Restaurant.aggregate([
      { $group: { _id: '$city', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    console.log('\n🏙️  Restaurants by City:');
    citiesCount.forEach(c => {
      console.log(`   ${c._id}: ${c.count} restaurants`);
    });

    const cuisineCount = await Restaurant.aggregate([
      { $unwind: '$cuisine' },
      { $group: { _id: '$cuisine', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);
    console.log('\n🍽️  Top Cuisines:');
    cuisineCount.forEach(c => {
      console.log(`   ${c._id}: ${c.count} restaurants`);
    });

    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding restaurants:', error);
    process.exit(1);
  }
}

// Run the seeding
seedRestaurants();
