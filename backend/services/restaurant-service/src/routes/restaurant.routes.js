const express = require('express');
const router = express.Router();
const restaurantController = require('../controllers/restaurant.controller.mongoose');
// const { authenticate, authorize } = require('../middleware/auth');
// const { validate } = require('../middleware/validator');

/**
 * Public routes - using Mongoose controller for MongoDB
 */
router.get('/search', restaurantController.searchRestaurants);
router.get('/featured', restaurantController.getFeaturedRestaurants);
router.get('/cities', restaurantController.getAvailableCities);
router.get('/cuisines', restaurantController.getAvailableCuisines);
router.get('/city/:city', restaurantController.getRestaurantsByCity);
router.get('/cuisine/:cuisine', restaurantController.getRestaurantsByCuisine);
router.get('/', restaurantController.getAllRestaurants);
router.get('/:id', restaurantController.getRestaurantById);

/**
 * Protected routes - Commented out for now (authentication required)
 */
// router.use(authenticate);
// router.get('/my/restaurants', restaurantController.getMyRestaurants);
// router.post('/', authorize('restaurant_owner', 'admin'), restaurantController.createRestaurant);
// router.patch('/:id', authorize('restaurant_owner', 'admin'), restaurantController.updateRestaurant);
// router.delete('/:id', authorize('restaurant_owner', 'admin'), restaurantController.deleteRestaurant);

module.exports = router;
