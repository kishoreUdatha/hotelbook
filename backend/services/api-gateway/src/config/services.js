require('dotenv').config();

module.exports = {
  user: {
    url: process.env.USER_SERVICE_URL || 'http://localhost:3001',
    prefix: '/api/v1/users',
  },
  hotel: {
    url: process.env.HOTEL_SERVICE_URL || 'http://localhost:3002',
    prefix: '/api/v1/hotels',
  },
  restaurant: {
    url: process.env.RESTAURANT_SERVICE_URL || 'http://localhost:3003',
    prefix: '/api/v1/restaurants',
  },
  booking: {
    url: process.env.BOOKING_SERVICE_URL || 'http://localhost:3004',
    prefix: '/api/v1/bookings',
  },
  payment: {
    url: process.env.PAYMENT_SERVICE_URL || 'http://localhost:3005',
    prefix: '/api/v1/payments',
  },
};
