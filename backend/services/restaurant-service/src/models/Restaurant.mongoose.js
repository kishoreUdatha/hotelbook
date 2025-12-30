const mongoose = require('mongoose');

// Restaurant Schema matching the seeded data structure
const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  cuisine: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  country: { type: String, default: 'India' },
  zipCode: { type: String },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  priceRange: { type: String, enum: ['budget', 'moderate', 'upscale', 'luxury'] },
  costForTwo: { type: Number, required: true },
  currency: { type: String, default: 'INR' },
  features: [String],
  images: [String],
  openingHours: { type: String },
  contactEmail: { type: String, required: true },
  contactPhone: { type: String, required: true },
  seatingCapacity: { type: Number, required: true },
  acceptsReservations: { type: Boolean, default: true },
  hasParking: { type: Boolean, default: false },
  servesAlcohol: { type: Boolean, default: false },
  vegetarianOptions: { type: Boolean, default: true },
  veganOptions: { type: Boolean, default: false },
  featured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true,
  collection: 'restaurants'
});

// Indexes for better query performance
restaurantSchema.index({ city: 1 });
restaurantSchema.index({ cuisine: 1 });
restaurantSchema.index({ rating: -1 });
restaurantSchema.index({ priceRange: 1 });
restaurantSchema.index({ costForTwo: 1 });
restaurantSchema.index({ featured: -1 });
restaurantSchema.index({ name: 'text', description: 'text' });

const Restaurant = mongoose.model('Restaurant', restaurantSchema);

module.exports = Restaurant;
