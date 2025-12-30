const express = require('express');
const router = express.Router();
const hotelController = require('../controllers/hotel.controller.mongoose');
// const { authenticate, authorize } = require('../middleware/auth');
// const { validate } = require('../middleware/validator');
// const { createHotelSchema, updateHotelSchema, searchHotelsSchema } = require('../validators/hotel.validator');

/**
 * Public routes - using Mongoose controller for MongoDB
 */
router.get('/search', hotelController.searchHotels);
router.get('/featured', hotelController.getFeaturedHotels);
router.get('/cities', hotelController.getAvailableCities);
router.get('/city/:city', hotelController.getHotelsByCity);
router.get('/', hotelController.getAllHotels);
router.get('/:id', hotelController.getHotelById);

/**
 * Protected routes - Commented out for now (authentication required)
 */
// router.use(authenticate);
// router.get('/my/hotels', hotelController.getMyHotels);
// router.post('/', authorize('hotel_owner', 'admin'), validate(createHotelSchema), hotelController.createHotel);
// router.patch('/:id', authorize('hotel_owner', 'admin'), validate(updateHotelSchema), hotelController.updateHotel);
// router.delete('/:id', authorize('hotel_owner', 'admin'), hotelController.deleteHotel);

module.exports = router;
