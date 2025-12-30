const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const createServiceProxy = require('./middleware/proxyMiddleware');
const errorHandler = require('./middleware/errorHandler');
const services = require('./config/services');
const logger = require('./utils/logger');
require('dotenv').config();

const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
const corsOptions = {
  origin: process.env.CORS_ORIGINS?.split(',') || ['http://localhost:3000', 'http://localhost:5000'],
  credentials: true,
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));

// Request logging
app.use(morgan('combined', {
  stream: {
    write: (message) => logger.info(message.trim()),
  },
}));

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
  message: {
    success: false,
    error: {
      code: 'RATE_LIMIT_EXCEEDED',
      message: 'Too many requests, please try again later.',
    },
  },
});
app.use(limiter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    success: true,
    data: {
      status: 'healthy',
      service: 'api-gateway',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    },
  });
});

// API Gateway routes - proxy to microservices
app.use(services.user.prefix, createServiceProxy('User Service', services.user));
app.use(services.hotel.prefix, createServiceProxy('Hotel Service', services.hotel));
app.use(services.restaurant.prefix, createServiceProxy('Restaurant Service', services.restaurant));
app.use(services.booking.prefix, createServiceProxy('Booking Service', services.booking));
app.use(services.payment.prefix, createServiceProxy('Payment Service', services.payment));

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    data: {
      message: 'Hotel & Restaurant Booking API Gateway',
      version: '1.0.0',
      endpoints: {
        users: services.user.prefix,
        hotels: services.hotel.prefix,
        restaurants: services.restaurant.prefix,
        bookings: services.booking.prefix,
        payments: services.payment.prefix,
      },
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: {
      code: 'ROUTE_NOT_FOUND',
      message: `Cannot ${req.method} ${req.path}`,
    },
  });
});

// Error handler
app.use(errorHandler);

module.exports = app;
