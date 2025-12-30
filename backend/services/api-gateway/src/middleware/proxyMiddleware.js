const { createProxyMiddleware } = require('http-proxy-middleware');
const logger = require('../utils/logger');

const createServiceProxy = (serviceName, serviceConfig) => {
  return createProxyMiddleware({
    target: serviceConfig.url,
    changeOrigin: true,
    pathRewrite: (path, req) => {
      // Remove the gateway prefix and keep the service path
      const newPath = path.replace(serviceConfig.prefix, '/api/v1');
      logger.info(`Proxying ${serviceName}: ${path} -> ${serviceConfig.url}${newPath}`);
      return newPath;
    },
    onProxyReq: (proxyReq, req, res) => {
      // Forward original headers
      logger.debug(`Forwarding ${req.method} request to ${serviceName}`, {
        path: req.path,
        headers: req.headers,
      });
    },
    onProxyRes: (proxyRes, req, res) => {
      logger.debug(`Received response from ${serviceName}`, {
        statusCode: proxyRes.statusCode,
        path: req.path,
      });
    },
    onError: (err, req, res) => {
      logger.error(`Proxy error for ${serviceName}:`, {
        message: err.message,
        path: req.path,
      });
      res.status(503).json({
        success: false,
        error: {
          code: 'SERVICE_UNAVAILABLE',
          message: `${serviceName} service is currently unavailable`,
        },
      });
    },
  });
};

module.exports = createServiceProxy;
