const mongoose = require('mongoose');

// Hotel Schema
const hotelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  country: { type: String, default: 'India' },
  zipCode: { type: String },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  amenities: [String],
  images: [String],
  pricePerNight: { type: Number, required: true },
  currency: { type: String, default: 'INR' },
  availableRooms: { type: Number, default: 0 },
  totalRooms: { type: Number, required: true },
  contactEmail: { type: String, required: true },
  contactPhone: { type: String, required: true },
  checkInTime: { type: String, default: '14:00' },
  checkOutTime: { type: String, default: '11:00' },
  cancellationPolicy: { type: String },
  starRating: { type: Number, min: 1, max: 5 },
  featured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const Hotel = mongoose.model('Hotel', hotelSchema);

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

const hotelNames = [
  'Grand Palace', 'Royal Residency', 'Taj Mahal Hotel', 'Heritage Inn', 'Crown Plaza',
  'Golden Gateway', 'Pearl Continental', 'Oberoi Towers', 'ITC Grand', 'The Leela',
  'Radisson Blu', 'Hyatt Regency', 'Marriott Suites', 'Sheraton Grand', 'Hilton Garden',
  'Fortune Select', 'Novotel Suites', 'Ramada Plaza', 'Holiday Inn', 'Park Plaza',
  'JW Marriott', 'Four Seasons', 'Ritz Carlton', 'Westin Grand', 'Renaissance Hotel',
  'DoubleTree Suites', 'Crowne Plaza', 'Courtyard Marriott', 'Fairfield Inn', 'SpringHill Suites',
  'Lemon Tree', 'Ginger Hotel', 'Red Fox', 'Keys Select', 'Treebo Trend',
  'OYO Flagship', 'FabHotel Prime', 'Capital O', 'Collection O', 'Townhouse'
];

const hotelTypes = [
  'Hotel & Resort', 'Business Hotel', 'Boutique Hotel', 'Heritage Hotel', 'Beach Resort',
  'Palace Hotel', 'City Hotel', 'Airport Hotel', 'Budget Hotel', 'Luxury Resort'
];

const amenities = [
  'wifi', 'parking', 'pool', 'gym', 'spa', 'restaurant', 'bar', 'room-service',
  'concierge', 'laundry', 'airport-shuttle', 'business-center', 'conference-rooms',
  'breakfast', '24-hour-front-desk', 'air-conditioning', 'heater', 'pet-friendly',
  'family-rooms', 'non-smoking-rooms', 'lift', 'wheelchair-accessible', 'minibar',
  'safe', 'coffee-maker', 'tv', 'balcony', 'garden', 'terrace'
];

const hotelImages = [
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
  'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80',
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
  'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80',
  'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
  'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80',
  'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80'
];

const descriptions = [
  'Experience luxury and comfort in the heart of the city with world-class amenities and services.',
  'A perfect blend of traditional hospitality and modern facilities for business and leisure travelers.',
  'Enjoy stunning views, spacious rooms, and exceptional dining experiences at our premier property.',
  'Your home away from home with elegant interiors and personalized service.',
  'Discover the essence of Indian hospitality with contemporary comforts and amenities.',
  'Located in the prime area with easy access to major attractions and business districts.',
  'Indulge in luxury accommodations with state-of-the-art facilities and fine dining.',
  'Experience unparalleled comfort and convenience at our centrally located property.',
  'A landmark destination offering exceptional service and memorable experiences.',
  'Perfect for both business and leisure with modern amenities and traditional charm.'
];

// Generate 100 hotels
function generateHotels() {
  const hotels = [];

  for (let i = 0; i < 100; i++) {
    const location = indianCities[i % indianCities.length];
    const hotelName = hotelNames[i % hotelNames.length];
    const hotelType = hotelTypes[i % hotelTypes.length];

    // Price ranges based on hotel category
    let priceRange;
    if (i < 20) {
      // Luxury hotels (₹8000-₹25000)
      priceRange = { min: 8000, max: 25000, stars: 5 };
    } else if (i < 50) {
      // Premium hotels (₹4000-₹10000)
      priceRange = { min: 4000, max: 10000, stars: 4 };
    } else if (i < 80) {
      // Mid-range hotels (₹2000-₹5000)
      priceRange = { min: 2000, max: 5000, stars: 3 };
    } else {
      // Budget hotels (₹800-₹2500)
      priceRange = { min: 800, max: 2500, stars: 2 };
    }

    const totalRooms = Math.floor(Math.random() * 150) + 50; // 50-200 rooms
    const occupancyRate = Math.random() * 0.4 + 0.3; // 30-70% occupancy
    const availableRooms = Math.floor(totalRooms * (1 - occupancyRate));

    // Select 8-15 random amenities
    const numAmenities = Math.floor(Math.random() * 8) + 8;
    const selectedAmenities = [];
    const shuffledAmenities = [...amenities].sort(() => Math.random() - 0.5);
    for (let j = 0; j < numAmenities; j++) {
      selectedAmenities.push(shuffledAmenities[j]);
    }

    // Select 4-6 images
    const numImages = Math.floor(Math.random() * 3) + 4;
    const selectedImages = [];
    for (let j = 0; j < numImages; j++) {
      selectedImages.push(hotelImages[j % hotelImages.length]);
    }

    const price = Math.floor(Math.random() * (priceRange.max - priceRange.min) + priceRange.min);
    const rating = (Math.random() * 1.5 + (priceRange.stars - 1.5)).toFixed(1);

    const hotel = {
      name: `${hotelName} ${hotelType} ${location.city}`,
      description: descriptions[i % descriptions.length],
      address: `${Math.floor(Math.random() * 500) + 1}, ${['MG Road', 'Park Street', 'Brigade Road', 'Residency Road', 'Church Street', 'Commercial Street'][i % 6]}, ${location.city}`,
      city: location.city,
      state: location.state,
      country: 'India',
      zipCode: `${location.zipPrefix}${String(Math.floor(Math.random() * 100)).padStart(3, '0')}`,
      rating: parseFloat(rating),
      amenities: selectedAmenities,
      images: selectedImages,
      pricePerNight: price,
      currency: 'INR',
      availableRooms: availableRooms,
      totalRooms: totalRooms,
      contactEmail: `reservations.${hotelName.toLowerCase().replace(/\s+/g, '')}@hotel${i}.com`,
      contactPhone: `+91-${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      checkInTime: '14:00',
      checkOutTime: '11:00',
      cancellationPolicy: 'Free cancellation up to 24 hours before check-in. No refund for cancellations made within 24 hours of check-in.',
      starRating: priceRange.stars,
      featured: i < 20, // First 20 hotels are featured
      createdAt: new Date(Date.now() - Math.random() * 180 * 24 * 60 * 60 * 1000), // Random date within last 6 months
      updatedAt: new Date()
    };

    hotels.push(hotel);
  }

  return hotels;
}

// Connect to MongoDB and seed data
async function seedHotels() {
  try {
    // Connect to MongoDB
    const MONGODB_URI = process.env.HOTEL_DB_URI || 'mongodb://admin:admin123@localhost:27017/hotel-service?authSource=admin';
    await mongoose.connect(MONGODB_URI);

    console.log('Connected to MongoDB (Hotel Service)');

    // Clear existing hotels
    await Hotel.deleteMany({});
    console.log('Cleared existing hotels');

    // Generate and insert hotels
    const hotels = generateHotels();
    await Hotel.insertMany(hotels);

    console.log(`✅ Successfully seeded ${hotels.length} hotels for India!`);

    // Display summary
    const luxuryCount = await Hotel.countDocuments({ starRating: 5 });
    const premiumCount = await Hotel.countDocuments({ starRating: 4 });
    const midRangeCount = await Hotel.countDocuments({ starRating: 3 });
    const budgetCount = await Hotel.countDocuments({ starRating: 2 });

    console.log('\n📊 Summary:');
    console.log(`   Luxury Hotels (5⭐): ${luxuryCount}`);
    console.log(`   Premium Hotels (4⭐): ${premiumCount}`);
    console.log(`   Mid-Range Hotels (3⭐): ${midRangeCount}`);
    console.log(`   Budget Hotels (2⭐): ${budgetCount}`);

    const avgPrice = await Hotel.aggregate([
      { $group: { _id: null, avgPrice: { $avg: '$pricePerNight' } } }
    ]);
    console.log(`   Average Price: ₹${Math.round(avgPrice[0].avgPrice)}/night`);

    const citiesCount = await Hotel.aggregate([
      { $group: { _id: '$city', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    console.log('\n🏙️  Hotels by City:');
    citiesCount.forEach(c => {
      console.log(`   ${c._id}: ${c.count} hotels`);
    });

    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding hotels:', error);
    process.exit(1);
  }
}

// Run the seeding
seedHotels();
