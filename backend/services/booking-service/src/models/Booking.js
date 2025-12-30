const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  bookingNumber: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  bookingType: {
    type: String,
    enum: ['hotel', 'restaurant'],
    required: true,
    index: true
  },
  userId: {
    type: String,
    required: true,
    index: true
  },

  // Guest Information
  guestInfo: {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    specialRequests: String
  },

  // Hotel Booking Details
  hotelBooking: {
    hotelId: String,
    hotelName: String,
    roomId: String,
    roomType: String,
    roomName: String,
    numberOfRooms: { type: Number, min: 1 },
    checkInDate: Date,
    checkOutDate: Date,
    numberOfNights: Number,
    numberOfGuests: { type: Number, min: 1 },
    adults: Number,
    children: Number
  },

  // Restaurant Booking Details
  restaurantBooking: {
    restaurantId: String,
    restaurantName: String,
    tableId: String,
    tableNumber: String,
    reservationDate: Date,
    reservationTime: String,
    numberOfGuests: { type: Number, min: 1 },
    occasion: String,
    seatingPreference: String
  },

  // Pricing
  pricing: {
    subtotal: { type: Number, required: true, min: 0 },
    taxAmount: { type: Number, default: 0 },
    serviceFee: { type: Number, default: 0 },
    discountAmount: { type: Number, default: 0 },
    total: { type: Number, required: true, min: 0 },
    currency: { type: String, default: 'USD' },
    priceBreakdown: [{
      description: String,
      amount: Number
    }]
  },

  // Payment Information
  payment: {
    paymentIntentId: String,
    paymentMethod: {
      type: String,
      enum: ['card', 'cash', 'bank_transfer', 'wallet'],
      default: 'card'
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'processing', 'succeeded', 'failed', 'refunded', 'partially_refunded'],
      default: 'pending',
      index: true
    },
    paidAmount: { type: Number, default: 0 },
    refundedAmount: { type: Number, default: 0 },
    transactionId: String,
    paymentDate: Date,
    refundDate: Date
  },

  // Booking Status
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'checked_in', 'checked_out', 'completed', 'cancelled', 'no_show'],
    default: 'pending',
    index: true
  },

  // Cancellation
  cancellation: {
    isCancelled: { type: Boolean, default: false },
    cancelledAt: Date,
    cancelledBy: String,
    cancellationReason: String,
    refundEligible: { type: Boolean, default: false },
    refundAmount: Number,
    cancellationFee: Number
  },

  // Confirmation
  confirmation: {
    isConfirmed: { type: Boolean, default: false },
    confirmedAt: Date,
    confirmationEmailSent: { type: Boolean, default: false },
    reminderEmailSent: { type: Boolean, default: false }
  },

  // Check-in/Check-out (for hotels)
  checkIn: {
    checkedIn: { type: Boolean, default: false },
    checkInTime: Date,
    actualCheckInDate: Date
  },

  checkOut: {
    checkedOut: { type: Boolean, default: false },
    checkOutTime: Date,
    actualCheckOutDate: Date
  },

  // Reviews
  review: {
    hasReview: { type: Boolean, default: false },
    reviewId: String,
    rating: { type: Number, min: 1, max: 5 }
  },

  // Metadata
  source: {
    type: String,
    enum: ['web', 'mobile', 'api', 'admin'],
    default: 'web'
  },
  ipAddress: String,
  userAgent: String,
  notes: String,

  // Expiration (for pending bookings)
  expiresAt: {
    type: Date,
    index: true
  }

}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
bookingSchema.index({ userId: 1, status: 1 });
bookingSchema.index({ bookingType: 1, status: 1 });
bookingSchema.index({ 'hotelBooking.hotelId': 1 });
bookingSchema.index({ 'restaurantBooking.restaurantId': 1 });
bookingSchema.index({ 'hotelBooking.checkInDate': 1 });
bookingSchema.index({ 'restaurantBooking.reservationDate': 1 });
bookingSchema.index({ createdAt: -1 });
bookingSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// Virtual for duration (hotel bookings)
bookingSchema.virtual('duration').get(function() {
  if (this.bookingType === 'hotel' && this.hotelBooking.checkInDate && this.hotelBooking.checkOutDate) {
    const diffTime = Math.abs(this.hotelBooking.checkOutDate - this.hotelBooking.checkInDate);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
  return null;
});

// Pre-save hook to generate booking number
bookingSchema.pre('save', function(next) {
  if (!this.bookingNumber) {
    const prefix = this.bookingType === 'hotel' ? 'HTL' : 'RST';
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    this.bookingNumber = `${prefix}${timestamp}${random}`;
  }

  // Calculate numberOfNights for hotel bookings
  if (this.bookingType === 'hotel' && this.hotelBooking.checkInDate && this.hotelBooking.checkOutDate) {
    const diffTime = Math.abs(this.hotelBooking.checkOutDate - this.hotelBooking.checkInDate);
    this.hotelBooking.numberOfNights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  next();
});

// Method to check if booking is expired
bookingSchema.methods.isExpired = function() {
  return this.expiresAt && new Date() > this.expiresAt && this.status === 'pending';
};

// Method to check if cancellation is allowed
bookingSchema.methods.canCancel = function() {
  if (['completed', 'cancelled', 'no_show'].includes(this.status)) {
    return false;
  }

  if (this.bookingType === 'hotel') {
    const now = new Date();
    const checkInDate = new Date(this.hotelBooking.checkInDate);
    const hoursUntilCheckIn = (checkInDate - now) / (1000 * 60 * 60);
    const cancellationWindowHours = parseInt(process.env.CANCELLATION_WINDOW_HOURS) || 24;
    return hoursUntilCheckIn >= cancellationWindowHours;
  }

  return true;
};

// Static method to find bookings for a specific hotel
bookingSchema.statics.findByHotel = function(hotelId, options = {}) {
  return this.find({
    bookingType: 'hotel',
    'hotelBooking.hotelId': hotelId,
    ...options
  });
};

// Static method to find bookings for a specific restaurant
bookingSchema.statics.findByRestaurant = function(restaurantId, options = {}) {
  return this.find({
    bookingType: 'restaurant',
    'restaurantBooking.restaurantId': restaurantId,
    ...options
  });
};

const Booking = mongoose.model('Booking', bookingSchema);

module.exports = Booking;
