// Load environment variables FIRST before anything else
require('dotenv').config();

const app = require('./app');
const logger = require('./utils/logger');

const PORT = process.env.PORT || 3001;

const server = app.listen(PORT, () => {
  logger.info(`🚀 User Service running on port ${PORT}`);
  logger.info(`📝 Environment: ${process.env.NODE_ENV}`);
  logger.info(`🔗 Service URL: http://localhost:${PORT}`);
  logger.info(`🌐 CORS enabled for: ${process.env.CORS_ORIGINS || 'http://localhost:3000,http://localhost:5000'}`);
});

// Graceful shutdown
const gracefulShutdown = () => {
  logger.info('🔄 Received shutdown signal, closing server gracefully...');
  server.close(() => {
    logger.info('✅ Server closed');
    process.exit(0);
  });

  // Force shutdown after 10 seconds
  setTimeout(() => {
    logger.error('❌ Forced shutdown after timeout');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);

// Handle unhandled rejections
process.on('unhandledRejection', (err) => {
  logger.error('UNHANDLED REJECTION! 💥 Shutting down...');
  logger.error(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});

module.exports = server;
