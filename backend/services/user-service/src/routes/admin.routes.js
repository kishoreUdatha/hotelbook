const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const {
  getDashboardAnalytics,
  getUserAnalytics,
  exportUsersReport,
  getSystemConfig,
  updateSystemConfig
} = require('../controllers/admin.controller');

// All routes require authentication and admin role
router.use(authenticate);
router.use(authorize('admin'));

// Analytics routes
router.get('/analytics/dashboard', getDashboardAnalytics);
router.get('/analytics/users', getUserAnalytics);

// Reports routes
router.get('/reports/users', exportUsersReport);

// System configuration routes
router.get('/config', getSystemConfig);
router.put('/config', updateSystemConfig);

module.exports = router;
