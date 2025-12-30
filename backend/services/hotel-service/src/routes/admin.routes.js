const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { getStats, getAllHotels } = require('../controllers/admin.controller');

// All routes require authentication and admin role
router.use(protect);
router.use(authorize('admin'));

// Admin routes
router.get('/stats', getStats);
router.get('/hotels', getAllHotels);

module.exports = router;
