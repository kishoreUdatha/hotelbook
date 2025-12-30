const logger = require('../utils/logger');

/**
 * Global error handler middleware
 */
const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // Log error
  logger.error('Error:', {
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method
  });

  // Sequelize validation error
  if (err.name === 'SequelizeValidationError') {
    const message = err.errors.map(e => e.message).join(', ');
    error = {
      code: 'VALIDATION_ERROR',
      message,
      details: err.errors.map(e => ({
        field: e.path,
        message: e.message
      }))
    };
    return res.status(400).json({
      success: false,
      error
    });
  }

  // Sequelize unique constraint error
  if (err.name === 'SequelizeUniqueConstraintError') {
    const field = err.errors[0].path;
    error = {
      code: 'DUPLICATE_ENTRY',
      message: `${field} already exists`,
      field
    };
    return res.status(409).json({
      success: false,
      error
    });
  }

  // Sequelize foreign key constraint error
  if (err.name === 'SequelizeForeignKeyConstraintError') {
    error = {
      code: 'REFERENCE_ERROR',
      message: 'Referenced resource does not exist'
    };
    return res.status(400).json({
      success: false,
      error
    });
  }

  // Sequelize database connection error
  if (err.name === 'SequelizeConnectionError') {
    error = {
      code: 'DATABASE_ERROR',
      message: 'Database connection error'
    };
    return res.status(503).json({
      success: false,
      error
    });
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    error = {
      code: 'INVALID_TOKEN',
      message: 'Invalid authentication token'
    };
    return res.status(401).json({
      success: false,
      error
    });
  }

  if (err.name === 'TokenExpiredError') {
    error = {
      code: 'TOKEN_EXPIRED',
      message: 'Authentication token has expired'
    };
    return res.status(401).json({
      success: false,
      error
    });
  }

  // Default error
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';

  res.status(statusCode).json({
    success: false,
    error: {
      code: error.code || 'INTERNAL_SERVER_ERROR',
      message,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    },
    timestamp: new Date().toISOString()
  });
};

module.exports = errorHandler;
