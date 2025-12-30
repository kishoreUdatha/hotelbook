const express = require('express');
const router = express.Router();
const amenityController = require('../controllers/amenity.controller');
const { authenticate, authorize } = require('../middleware/auth');
const { validate } = require('../middleware/validator');
const { createAmenitySchema, updateAmenitySchema } = require('../validators/amenity.validator');

/**
 * Public routes
 */
router.get('/', amenityController.getAllAmenities);
router.get('/grouped', amenityController.getAmenitiesByCategory);
router.get('/:id', amenityController.getAmenityById);

/**
 * Protected routes - Require authentication
 */
router.use(authenticate);

// Hotel amenity management (hotel owners and admins)
router.post(
  '/hotel/:hotelId',
  authorize('hotel_owner', 'admin'),
  amenityController.addAmenitiesToHotel
);

router.delete(
  '/hotel/:hotelId/:amenityId',
  authorize('hotel_owner', 'admin'),
  amenityController.removeAmenityFromHotel
);

// Amenity CRUD (admin only)
router.post('/', authorize('admin'), validate(createAmenitySchema), amenityController.createAmenity);
router.patch('/:id', authorize('admin'), validate(updateAmenitySchema), amenityController.updateAmenity);
router.delete('/:id', authorize('admin'), amenityController.deleteAmenity);

module.exports = router;
