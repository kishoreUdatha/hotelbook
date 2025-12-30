const { Room, Hotel } = require('../models');
const logger = require('../utils/logger');
const { Op } = require('sequelize');

/**
 * Create a new room
 */
exports.createRoom = async (req, res, next) => {
  try {
    const { hotelId } = req.params;
    const roomData = req.body;

    // Check if hotel exists
    const hotel = await Hotel.findByPk(hotelId);

    if (!hotel) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'HOTEL_NOT_FOUND',
          message: 'Hotel not found'
        }
      });
    }

    // Check ownership (unless admin)
    if (req.user.role !== 'admin' && hotel.ownerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'You can only add rooms to your own hotels'
        }
      });
    }

    const room = await Room.create({
      ...roomData,
      hotelId
    });

    logger.info(`Room created: ${room.id} for hotel ${hotelId} by user ${req.user.id}`);

    res.status(201).json({
      success: true,
      data: { room }
    });
  } catch (error) {
    logger.error('Error creating room:', error);
    next(error);
  }
};

/**
 * Get all rooms for a hotel
 */
exports.getRoomsByHotel = async (req, res, next) => {
  try {
    const { hotelId } = req.params;
    const { status, roomType, page = 1, limit = 20 } = req.query;

    const where = { hotelId };
    if (status) where.status = status;
    if (roomType) where.roomType = roomType;

    const offset = (page - 1) * limit;

    const { count, rows: rooms } = await Room.findAndCountAll({
      where,
      include: [{ model: Hotel, as: 'hotel', attributes: ['id', 'name', 'slug'] }],
      order: [['basePrice', 'ASC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.status(200).json({
      success: true,
      data: {
        rooms,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit)
        }
      }
    });
  } catch (error) {
    logger.error('Error fetching rooms:', error);
    next(error);
  }
};

/**
 * Get room by ID
 */
exports.getRoomById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const room = await Room.findByPk(id, {
      include: [{ model: Hotel, as: 'hotel' }]
    });

    if (!room) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'ROOM_NOT_FOUND',
          message: 'Room not found'
        }
      });
    }

    res.status(200).json({
      success: true,
      data: { room }
    });
  } catch (error) {
    logger.error('Error fetching room:', error);
    next(error);
  }
};

/**
 * Update room
 */
exports.updateRoom = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const room = await Room.findByPk(id, {
      include: [{ model: Hotel, as: 'hotel' }]
    });

    if (!room) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'ROOM_NOT_FOUND',
          message: 'Room not found'
        }
      });
    }

    // Check ownership (unless admin)
    if (req.user.role !== 'admin' && room.hotel.ownerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'You can only update rooms in your own hotels'
        }
      });
    }

    await room.update(updateData);

    logger.info(`Room updated: ${id} by user ${req.user.id}`);

    res.status(200).json({
      success: true,
      data: { room }
    });
  } catch (error) {
    logger.error('Error updating room:', error);
    next(error);
  }
};

/**
 * Delete room
 */
exports.deleteRoom = async (req, res, next) => {
  try {
    const { id } = req.params;

    const room = await Room.findByPk(id, {
      include: [{ model: Hotel, as: 'hotel' }]
    });

    if (!room) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'ROOM_NOT_FOUND',
          message: 'Room not found'
        }
      });
    }

    // Check ownership (unless admin)
    if (req.user.role !== 'admin' && room.hotel.ownerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'You can only delete rooms in your own hotels'
        }
      });
    }

    await room.destroy();

    logger.info(`Room deleted: ${id} by user ${req.user.id}`);

    res.status(200).json({
      success: true,
      message: 'Room deleted successfully'
    });
  } catch (error) {
    logger.error('Error deleting room:', error);
    next(error);
  }
};

/**
 * Search available rooms
 */
exports.searchRooms = async (req, res, next) => {
  try {
    const {
      hotelId,
      roomType,
      minPrice,
      maxPrice,
      capacity,
      checkIn,
      checkOut,
      viewType,
      smokingAllowed,
      sort = 'price_asc',
      page = 1,
      limit = 20
    } = req.query;

    const where = { status: 'available' };

    if (hotelId) where.hotelId = hotelId;
    if (roomType) where.roomType = roomType;
    if (capacity) where.capacity = { [Op.gte]: capacity };
    if (viewType) where.viewType = viewType;
    if (smokingAllowed !== undefined) where.smokingAllowed = smokingAllowed === 'true';

    // Price range filter
    if (minPrice || maxPrice) {
      where.basePrice = {};
      if (minPrice) where.basePrice[Op.gte] = minPrice;
      if (maxPrice) where.basePrice[Op.lte] = maxPrice;
    }

    // Sorting
    let order = [['basePrice', 'ASC']];
    if (sort === 'price_desc') order = [['basePrice', 'DESC']];
    else if (sort === 'capacity_asc') order = [['capacity', 'ASC']];
    else if (sort === 'capacity_desc') order = [['capacity', 'DESC']];

    const offset = (page - 1) * limit;

    const { count, rows: rooms } = await Room.findAndCountAll({
      where,
      include: [{ model: Hotel, as: 'hotel', attributes: ['id', 'name', 'slug', 'starRating'] }],
      order,
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.status(200).json({
      success: true,
      data: {
        rooms,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit)
        }
      }
    });
  } catch (error) {
    logger.error('Error searching rooms:', error);
    next(error);
  }
};

/**
 * Check room availability
 */
exports.checkAvailability = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { checkIn, checkOut, rooms = 1 } = req.query;

    const room = await Room.findByPk(id);

    if (!room) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'ROOM_NOT_FOUND',
          message: 'Room not found'
        }
      });
    }

    // Check if enough rooms are available
    const isAvailable = room.availableRooms >= parseInt(rooms) && room.status === 'available';

    res.status(200).json({
      success: true,
      data: {
        roomId: room.id,
        roomType: room.roomType,
        requestedRooms: parseInt(rooms),
        availableRooms: room.availableRooms,
        isAvailable,
        checkIn,
        checkOut
      }
    });
  } catch (error) {
    logger.error('Error checking room availability:', error);
    next(error);
  }
};

/**
 * Update room availability (for booking service)
 */
exports.updateAvailability = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { action, count = 1 } = req.body; // action: 'reserve' or 'release'

    const room = await Room.findByPk(id);

    if (!room) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'ROOM_NOT_FOUND',
          message: 'Room not found'
        }
      });
    }

    if (action === 'reserve') {
      if (room.availableRooms < count) {
        return res.status(400).json({
          success: false,
          error: {
            code: 'INSUFFICIENT_ROOMS',
            message: 'Not enough rooms available'
          }
        });
      }
      room.availableRooms -= count;
    } else if (action === 'release') {
      if (room.availableRooms + count > room.totalRooms) {
        return res.status(400).json({
          success: false,
          error: {
            code: 'INVALID_OPERATION',
            message: 'Cannot release more rooms than total'
          }
        });
      }
      room.availableRooms += count;
    } else {
      return res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_ACTION',
          message: 'Action must be either "reserve" or "release"'
        }
      });
    }

    await room.save();

    logger.info(`Room availability updated: ${id} - ${action} ${count} rooms`);

    res.status(200).json({
      success: true,
      data: {
        roomId: room.id,
        totalRooms: room.totalRooms,
        availableRooms: room.availableRooms
      }
    });
  } catch (error) {
    logger.error('Error updating room availability:', error);
    next(error);
  }
};
