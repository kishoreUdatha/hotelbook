const { Reservation, Restaurant, Table, sequelize } = require('../models');
const logger = require('../utils/logger');
const { Op } = require('sequelize');
const moment = require('moment-timezone');

/**
 * Create a reservation
 */
exports.createReservation = async (req, res, next) => {
  const transaction = await sequelize.transaction();

  try {
    const reservationData = req.body;
    reservationData.userId = req.user.id;
    reservationData.guestEmail = req.user.email;

    // Validate restaurant exists
    const restaurant = await Restaurant.findByPk(reservationData.restaurantId);
    if (!restaurant) {
      await transaction.rollback();
      return res.status(404).json({
        success: false,
        error: {
          code: 'RESTAURANT_NOT_FOUND',
          message: 'Restaurant not found'
        }
      });
    }

    // Check if restaurant accepts reservations
    if (!restaurant.acceptsReservations) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        error: {
          code: 'RESERVATIONS_NOT_ACCEPTED',
          message: 'This restaurant does not accept reservations'
        }
      });
    }

    // Validate table exists and has sufficient capacity
    const table = await Table.findByPk(reservationData.tableId);
    if (!table) {
      await transaction.rollback();
      return res.status(404).json({
        success: false,
        error: {
          code: 'TABLE_NOT_FOUND',
          message: 'Table not found'
        }
      });
    }

    if (table.restaurantId !== reservationData.restaurantId) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        error: {
          code: 'TABLE_RESTAURANT_MISMATCH',
          message: 'Table does not belong to this restaurant'
        }
      });
    }

    if (reservationData.numberOfGuests > table.capacity) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        error: {
          code: 'CAPACITY_EXCEEDED',
          message: `Table capacity is ${table.capacity} guests`
        }
      });
    }

    // Check for conflicting reservations
    const conflicts = await Reservation.count({
      where: {
        tableId: reservationData.tableId,
        reservationDate: reservationData.reservationDate,
        status: { [Op.in]: ['pending', 'confirmed', 'seated'] },
        reservationTime: reservationData.reservationTime
      }
    });

    if (conflicts > 0) {
      await transaction.rollback();
      return res.status(409).json({
        success: false,
        error: {
          code: 'TABLE_NOT_AVAILABLE',
          message: 'Table is not available at the requested time'
        }
      });
    }

    // Create reservation
    const reservation = await Reservation.create(reservationData, { transaction });

    // Update table status
    await table.update({ status: 'reserved' }, { transaction });

    await transaction.commit();

    const completeReservation = await Reservation.findByPk(reservation.id, {
      include: [
        { model: Restaurant, as: 'restaurant', attributes: ['id', 'name', 'slug', 'phoneNumber', 'email'] },
        { model: Table, as: 'table', attributes: ['id', 'tableNumber', 'capacity', 'location'] }
      ]
    });

    logger.info(`Reservation created: ${reservation.id} by user ${req.user.id}`);

    res.status(201).json({
      success: true,
      data: { reservation: completeReservation }
    });
  } catch (error) {
    await transaction.rollback();
    logger.error('Error creating reservation:', error);
    next(error);
  }
};

/**
 * Get all reservations for a restaurant
 */
exports.getRestaurantReservations = async (req, res, next) => {
  try {
    const { restaurantId } = req.params;
    const { status, date, page = 1, limit = 20 } = req.query;

    const restaurant = await Restaurant.findByPk(restaurantId);
    if (!restaurant) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'RESTAURANT_NOT_FOUND',
          message: 'Restaurant not found'
        }
      });
    }

    // Check ownership
    if (req.user.role !== 'admin' && restaurant.ownerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'Access denied'
        }
      });
    }

    const where = { restaurantId };
    if (status) where.status = status;
    if (date) where.reservationDate = date;

    const offset = (page - 1) * limit;

    const { count, rows: reservations } = await Reservation.findAndCountAll({
      where,
      include: [
        { model: Table, as: 'table', attributes: ['id', 'tableNumber', 'capacity', 'location'] }
      ],
      order: [['reservationDate', 'DESC'], ['reservationTime', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.status(200).json({
      success: true,
      data: {
        reservations,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit)
        }
      }
    });
  } catch (error) {
    logger.error('Error fetching restaurant reservations:', error);
    next(error);
  }
};

/**
 * Get user's reservations
 */
exports.getMyReservations = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    const where = { userId: req.user.id };
    if (status) where.status = status;

    const offset = (page - 1) * limit;

    const { count, rows: reservations } = await Reservation.findAndCountAll({
      where,
      include: [
        { model: Restaurant, as: 'restaurant', attributes: ['id', 'name', 'slug', 'address', 'phoneNumber'] },
        { model: Table, as: 'table', attributes: ['id', 'tableNumber', 'capacity', 'location'] }
      ],
      order: [['reservationDate', 'DESC'], ['reservationTime', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.status(200).json({
      success: true,
      data: {
        reservations,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit)
        }
      }
    });
  } catch (error) {
    logger.error('Error fetching user reservations:', error);
    next(error);
  }
};

/**
 * Get reservation by ID
 */
exports.getReservationById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const reservation = await Reservation.findByPk(id, {
      include: [
        { model: Restaurant, as: 'restaurant' },
        { model: Table, as: 'table' }
      ]
    });

    if (!reservation) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'RESERVATION_NOT_FOUND',
          message: 'Reservation not found'
        }
      });
    }

    // Check access
    if (req.user.role !== 'admin' &&
        reservation.userId !== req.user.id &&
        reservation.restaurant.ownerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'Access denied'
        }
      });
    }

    res.status(200).json({
      success: true,
      data: { reservation }
    });
  } catch (error) {
    logger.error('Error fetching reservation:', error);
    next(error);
  }
};

/**
 * Get reservation by reservation number
 */
exports.getReservationByNumber = async (req, res, next) => {
  try {
    const { reservationNumber } = req.params;

    const reservation = await Reservation.findOne({
      where: { reservationNumber },
      include: [
        { model: Restaurant, as: 'restaurant' },
        { model: Table, as: 'table' }
      ]
    });

    if (!reservation) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'RESERVATION_NOT_FOUND',
          message: 'Reservation not found'
        }
      });
    }

    // Allow access with just reservation number (for confirmation emails)
    res.status(200).json({
      success: true,
      data: { reservation }
    });
  } catch (error) {
    logger.error('Error fetching reservation by number:', error);
    next(error);
  }
};

/**
 * Update reservation status
 */
exports.updateReservationStatus = async (req, res, next) => {
  const transaction = await sequelize.transaction();

  try {
    const { id } = req.params;
    const { status } = req.body;

    const reservation = await Reservation.findByPk(id, {
      include: [
        { model: Restaurant, as: 'restaurant' },
        { model: Table, as: 'table' }
      ]
    });

    if (!reservation) {
      await transaction.rollback();
      return res.status(404).json({
        success: false,
        error: {
          code: 'RESERVATION_NOT_FOUND',
          message: 'Reservation not found'
        }
      });
    }

    // Check ownership for restaurant owner actions
    if (req.user.role !== 'admin' && reservation.restaurant.ownerId !== req.user.id) {
      await transaction.rollback();
      return res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'Access denied'
        }
      });
    }

    const now = new Date();

    // Update reservation status
    reservation.status = status;

    if (status === 'confirmed') {
      reservation.confirmedAt = now;
    } else if (status === 'seated') {
      reservation.seatedAt = now;
      await reservation.table.update({ status: 'occupied' }, { transaction });
    } else if (status === 'completed') {
      reservation.completedAt = now;
      await reservation.table.update({ status: 'available' }, { transaction });
    } else if (status === 'cancelled') {
      reservation.cancelledAt = now;
      await reservation.table.update({ status: 'available' }, { transaction });
    } else if (status === 'no_show') {
      await reservation.table.update({ status: 'available' }, { transaction });
    }

    await reservation.save({ transaction });
    await transaction.commit();

    logger.info(`Reservation ${id} status updated to ${status}`);

    res.status(200).json({
      success: true,
      data: { reservation }
    });
  } catch (error) {
    await transaction.rollback();
    logger.error('Error updating reservation status:', error);
    next(error);
  }
};

/**
 * Cancel reservation (by customer)
 */
exports.cancelReservation = async (req, res, next) => {
  const transaction = await sequelize.transaction();

  try {
    const { id } = req.params;
    const { cancellationReason } = req.body;

    const reservation = await Reservation.findByPk(id, {
      include: [{ model: Table, as: 'table' }]
    });

    if (!reservation) {
      await transaction.rollback();
      return res.status(404).json({
        success: false,
        error: {
          code: 'RESERVATION_NOT_FOUND',
          message: 'Reservation not found'
        }
      });
    }

    // Check ownership
    if (reservation.userId !== req.user.id) {
      await transaction.rollback();
      return res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'You can only cancel your own reservations'
        }
      });
    }

    // Check if already cancelled or completed
    if (['cancelled', 'completed', 'no_show'].includes(reservation.status)) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        error: {
          code: 'CANNOT_CANCEL',
          message: 'This reservation cannot be cancelled'
        }
      });
    }

    // Update reservation
    reservation.status = 'cancelled';
    reservation.cancelledAt = new Date();
    reservation.cancellationReason = cancellationReason;
    await reservation.save({ transaction });

    // Update table status
    await reservation.table.update({ status: 'available' }, { transaction });

    await transaction.commit();

    logger.info(`Reservation cancelled: ${id} by user ${req.user.id}`);

    res.status(200).json({
      success: true,
      message: 'Reservation cancelled successfully',
      data: { reservation }
    });
  } catch (error) {
    await transaction.rollback();
    logger.error('Error cancelling reservation:', error);
    next(error);
  }
};

/**
 * Update reservation details
 */
exports.updateReservation = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const reservation = await Reservation.findByPk(id);

    if (!reservation) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'RESERVATION_NOT_FOUND',
          message: 'Reservation not found'
        }
      });
    }

    // Check ownership
    if (reservation.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'Access denied'
        }
      });
    }

    // Only allow updates to pending or confirmed reservations
    if (!['pending', 'confirmed'].includes(reservation.status)) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'CANNOT_UPDATE',
          message: 'This reservation cannot be updated'
        }
      });
    }

    // Prevent changing critical fields
    delete updateData.userId;
    delete updateData.restaurantId;
    delete updateData.status;
    delete updateData.reservationNumber;

    await reservation.update(updateData);

    logger.info(`Reservation updated: ${id}`);

    res.status(200).json({
      success: true,
      data: { reservation }
    });
  } catch (error) {
    logger.error('Error updating reservation:', error);
    next(error);
  }
};
