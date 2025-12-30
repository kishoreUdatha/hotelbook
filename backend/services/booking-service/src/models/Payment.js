const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  paymentId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  bookingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    required: true,
    index: true
  },
  bookingNumber: {
    type: String,
    required: true,
    index: true
  },
  userId: {
    type: String,
    required: true,
    index: true
  },

  // Payment Details
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  currency: {
    type: String,
    default: 'USD',
    uppercase: true
  },
  status: {
    type: String,
    enum: ['pending', 'processing', 'succeeded', 'failed', 'cancelled', 'refunded', 'partially_refunded'],
    default: 'pending',
    index: true
  },

  // Payment Method
  paymentMethod: {
    type: {
      type: String,
      enum: ['card', 'bank_transfer', 'wallet', 'cash'],
      required: true
    },
    last4: String,
    brand: String,
    expiryMonth: Number,
    expiryYear: Number,
    cardholderName: String
  },

  // Stripe Integration
  stripe: {
    paymentIntentId: { type: String, index: true },
    clientSecret: String,
    chargeId: String,
    customerId: String,
    paymentMethodId: String,
    receiptUrl: String
  },

  // Transaction Details
  transactionId: {
    type: String,
    unique: true,
    sparse: true
  },
  transactionDate: Date,

  // Billing Address
  billingAddress: {
    line1: String,
    line2: String,
    city: String,
    state: String,
    postalCode: String,
    country: String
  },

  // Refund Information
  refund: {
    isRefunded: { type: Boolean, default: false },
    refundAmount: { type: Number, default: 0 },
    refundedAt: Date,
    refundReason: String,
    refundId: String,
    refundStatus: {
      type: String,
      enum: ['pending', 'succeeded', 'failed', 'cancelled']
    }
  },

  // Payment Attempts
  attempts: {
    type: Number,
    default: 1
  },
  lastAttemptAt: Date,

  // Error Tracking
  errors: [{
    code: String,
    message: String,
    timestamp: { type: Date, default: Date.now }
  }],

  // Metadata
  metadata: {
    type: Map,
    of: String
  },
  description: String,
  receiptEmail: String,

  // Webhook Events
  webhookEvents: [{
    eventId: String,
    eventType: String,
    receivedAt: { type: Date, default: Date.now },
    processed: { type: Boolean, default: false }
  }]

}, {
  timestamps: true
});

// Indexes
paymentSchema.index({ userId: 1, status: 1 });
paymentSchema.index({ bookingId: 1, status: 1 });
paymentSchema.index({ 'stripe.paymentIntentId': 1 });
paymentSchema.index({ createdAt: -1 });

// Pre-save hook to generate payment ID
paymentSchema.pre('save', function(next) {
  if (!this.paymentId) {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    this.paymentId = `PAY${timestamp}${random}`;
  }

  if (!this.transactionId && this.status === 'succeeded') {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 10).toUpperCase();
    this.transactionId = `TXN${timestamp}${random}`;
  }

  next();
});

// Method to check if payment can be refunded
paymentSchema.methods.canRefund = function() {
  return this.status === 'succeeded' && !this.refund.isRefunded;
};

// Method to calculate refundable amount
paymentSchema.methods.getRefundableAmount = function() {
  if (!this.canRefund()) return 0;
  return this.amount - this.refund.refundAmount;
};

// Static method to find payments by booking
paymentSchema.statics.findByBooking = function(bookingId) {
  return this.find({ bookingId }).sort({ createdAt: -1 });
};

// Static method to find successful payments by user
paymentSchema.statics.findSuccessfulByUser = function(userId) {
  return this.find({
    userId,
    status: 'succeeded'
  }).sort({ createdAt: -1 });
};

const Payment = mongoose.model('Payment', paymentSchema);

module.exports = Payment;
