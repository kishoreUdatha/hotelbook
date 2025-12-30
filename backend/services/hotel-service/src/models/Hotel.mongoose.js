const mongoose = require('mongoose');

// Hotel Schema matching the seeded data structure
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
}, {
  timestamps: true,
  collection: 'hotels'
});

// Indexes for better query performance
hotelSchema.index({ city: 1 });
hotelSchema.index({ rating: -1 });
hotelSchema.index({ pricePerNight: 1 });
hotelSchema.index({ starRating: -1 });
hotelSchema.index({ featured: -1 });
hotelSchema.index({ name: 'text', description: 'text' });

const Hotel = mongoose.model('Hotel', hotelSchema);

module.exports = Hotel;
