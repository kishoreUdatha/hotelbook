const { Table, Restaurant, Reservation } = require('../models');
const logger = require('../utils/logger');
const { Op } = require('sequelize');

/**
 * Create a new table
 */
exports.createTable = async (req, res, next) => {
  try {
    const { restaurantId } = req.params;
    const tableData = req.body;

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
          message: 'You can only add tables to your own restaurants'
        }
      });
    }

    const table = await Table.create({
      ...tableData,
      restaurantId
    });

    logger.info(`Table created: ${table.id} for restaurant ${restaurantId}`);

    res.status(201).json({
      success: true,
      data: { table }
    });
  } catch (error) {
    logger.error('Error creating table:', error);
    next(error);
  }
};

/**
 * Get all tables for a restaurant
 */
exports.getTablesByRestaurant = async (req, res, next) => {
  try {
    const { restaurantId } = req.params;
    const { status, location, capacity, page = 1, limit = 50 } = req.query;

    const where = { restaurantId };
    if (status) where.status = status;
    if (location) where.location = location;
    if (capacity) where.capacity = { [Op.gte]: parseInt(capacity) };

    const offset = (page - 1) * limit;

    const { count, rows: tables } = await Table.findAndCountAll({
      where,
      order: [['tableNumber', 'ASC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.status(200).json({
      success: true,
      data: {
        tables,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit)
        }
      }
    });
  } catch (error) {
    logger.error('Error fetching tables:', error);
    next(error);
  }
};

/**
 * Get table by ID
 */
exports.getTableById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const table = await Table.findByPk(id, {
      include: [{ model: Restaurant, as: 'restaurant', attributes: ['id', 'name', 'slug'] }]
    });

    if (!table) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'TABLE_NOT_FOUND',
          message: 'Table not found'
        }
      });
    }

    res.status(200).json({
      success: true,
      data: { table }
    });
  } catch (error) {
    logger.error('Error fetching table:', error);
    next(error);
  }
};

/**
 * Update table
 */
exports.updateTable = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const table = await Table.findByPk(id, {
      include: [{ model: Restaurant, as: 'restaurant' }]
    });

    if (!table) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'TABLE_NOT_FOUND',
          message: 'Table not found'
        }
      });
    }

    // Check ownership
    if (req.user.role !== 'admin' && table.restaurant.ownerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'Access denied'
        }
      });
    }

    await table.update(updateData);

    logger.info(`Table updated: ${id}`);

    res.status(200).json({
      success: true,
      data: { table }
    });
  } catch (error) {
    logger.error('Error updating table:', error);
    next(error);
  }
};

/**
 * Delete table
 */
exports.deleteTable = async (req, res, next) => {
  try {
    const { id } = req.params;

    const table = await Table.findByPk(id, {
      include: [{ model: Restaurant, as: 'restaurant' }]
    });

    if (!table) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'TABLE_NOT_FOUND',
          message: 'Table not found'
        }
      });
    }

    // Check ownership
    if (req.user.role !== 'admin' && table.restaurant.ownerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'Access denied'
        }
      });
    }

    await table.destroy();

    logger.info(`Table deleted: ${id}`);

    res.status(200).json({
      success: true,
      message: 'Table deleted successfully'
    });
  } catch (error) {
    logger.error('Error deleting table:', error);
    next(error);
  }
};

/**
 * Check table availability
 */
exports.checkAvailability = async (req, res, next) => {
  try {
    const { restaurantId } = req.params;
    const { date, time, guests, duration = 120 } = req.query;

    if (!date || !time || !guests) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'MISSING_PARAMETERS',
          message: 'Date, time, and guests are required'
        }
      });
    }

    // Find tables with sufficient capacity
    const tables = await Table.findAll({
      where: {
        restaurantId,
        status: 'available',
        capacity: { [Op.gte]: parseInt(guests) },
        minCapacity: { [Op.lte]: parseInt(guests) }
      }
    });

    // Check for conflicting reservations
    const availableTables = [];
    for (const table of tables) {
      const conflicts = await Reservation.count({
        where: {
          tableId: table.id,
          reservationDate: date,
          status: { [Op.in]: ['pending', 'confirmed', 'seated'] },
          [Op.or]: [
            {
              reservationTime: {
                [Op.between]: [time, time] // Simplified - should calculate time range
              }
            }
          ]
        }
      });

      if (conflicts === 0) {
        availableTables.push(table);
      }
    }

    res.status(200).json({
      success: true,
      data: {
        availableTables,
        totalAvailable: availableTables.length,
        requestedGuests: parseInt(guests),
        date,
        time
      }
    });
  } catch (error) {
    logger.error('Error checking table availability:', error);
    next(error);
  }
};

/**
 * Update table status
 */
exports.updateTableStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['available', 'occupied', 'reserved', 'maintenance', 'inactive'].includes(status)) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_STATUS',
          message: 'Invalid table status'
        }
      });
    }

    const table = await Table.findByPk(id, {
      include: [{ model: Restaurant, as: 'restaurant' }]
    });

    if (!table) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'TABLE_NOT_FOUND',
          message: 'Table not found'
        }
      });
    }

    // Check ownership
    if (req.user.role !== 'admin' && table.restaurant.ownerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'Access denied'
        }
      });
    }

    table.status = status;
    await table.save();

    logger.info(`Table status updated: ${id} to ${status}`);

    res.status(200).json({
      success: true,
      data: { table }
    });
  } catch (error) {
    logger.error('Error updating table status:', error);
    next(error);
  }
};
