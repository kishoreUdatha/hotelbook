const express = require('express');
const router = express.Router();
const roomController = require('../controllers/room.controller');
const { authenticate, authorize } = require('../middleware/auth');
const { validate } = require('../middleware/validator');
const { createRoomSchema, updateRoomSchema, searchRoomsSchema } = require('../validators/room.validator');

/**
 * Public routes
 */
router.get('/search', validate(searchRoomsSchema, 'query'), roomController.searchRooms);
router.get('/:id', roomController.getRoomById);
router.get('/:id/availability', roomController.checkAvailability);

/**
 * Protected routes - Require authentication
 */
router.use(authenticate);

// Get rooms by hotel
router.get('/hotel/:hotelId', roomController.getRoomsByHotel);

// Create room (hotel owners and admins)
router.post(
  '/hotel/:hotelId',
  authorize('hotel_owner', 'admin'),
  validate(createRoomSchema),
  roomController.createRoom
);

// Update room (hotel owners and admins)
router.patch(
  '/:id',
  authorize('hotel_owner', 'admin'),
  validate(updateRoomSchema),
  roomController.updateRoom
);

// Delete room (hotel owners and admins)
router.delete('/:id', authorize('hotel_owner', 'admin'), roomController.deleteRoom);

// Update room availability (for booking service or admins)
router.patch('/:id/availability', authorize('admin', 'service'), roomController.updateAvailability);

module.exports = router;
