const mongoose = require('mongoose');
const logger = require('../utils/logger');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://admin:admin123@mongodb:27017/restaurant-service?authSource=admin';

// MongoDB connection options
const options = {
  maxPoolSize: 10,
  minPoolSize: 0,
  serverSelectionTimeoutMS: 30000,
  socketTimeoutMS: 45000,
};

// Test database connection
const testConnection = async () => {
  try {
    await mongoose.connect(MONGODB_URI, options);
    logger.info('✅ MongoDB connection established successfully');
    return true;
  } catch (error) {
    logger.error('❌ Unable to connect to MongoDB:', error);
    return false;
  }
};

// Connection event handlers
mongoose.connection.on('connected', () => {
  logger.info('MongoDB connected successfully');
});

mongoose.connection.on('error', (err) => {
  logger.error('MongoDB connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  logger.warn('MongoDB disconnected');
});

// Graceful shutdown
process.on('SIGINT', async () => {
  try {
    await mongoose.connection.close();
    logger.info('MongoDB connection closed through app termination');
    process.exit(0);
  } catch (err) {
    logger.error('Error closing MongoDB connection:', err);
    process.exit(1);
  }
});

// Sync database (no-op for MongoDB, kept for compatibility)
const syncDatabase = async (force = false) => {
  try {
    // MongoDB doesn't need sync like Sequelize, just ensure connection
    if (mongoose.connection.readyState !== 1) {
      await testConnection();
    }
    logger.info('✅ MongoDB ready');
  } catch (error) {
    logger.error('❌ MongoDB initialization failed:', error);
    throw error;
  }
};

module.exports = {
  mongoose,
  testConnection,
  syncDatabase
};
