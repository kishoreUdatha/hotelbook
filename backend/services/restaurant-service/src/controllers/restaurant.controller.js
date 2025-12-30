const { Restaurant, Table, MenuCategory, MenuItem, OperatingHours, Reservation, sequelize } = require('../models');
const logger = require('../utils/logger');
const { Op } = require('sequelize');

/**
 * Create a new restaurant
 */
exports.createRestaurant = async (req, res, next) => {
  const transaction = await sequelize.transaction();

  try {
    const restaurantData = req.body;
    restaurantData.ownerId = req.user.id;

    const restaurant = await Restaurant.create(restaurantData, { transaction });

    // Create default operating hours if provided
    if (req.body.operatingHours && req.body.operatingHours.length > 0) {
      const hours = req.body.operatingHours.map(h => ({
        ...h,
        restaurantId: restaurant.id
      }));
      await OperatingHours.bulkCreate(hours, { transaction });
    }

    await transaction.commit();

    const completeRestaurant = await Restaurant.findByPk(restaurant.id, {
      include: [{ model: OperatingHours, as: 'operatingHours' }]
    });

    logger.info(`Restaurant created: ${restaurant.id} by user ${req.user.id}`);

    res.status(201).json({
      success: true,
      data: { restaurant: completeRestaurant }
    });
  } catch (error) {
    await transaction.rollback();
    logger.error('Error creating restaurant:', error);
    next(error);
  }
};

/**
 * Get all restaurants with filters
 */
exports.getAllRestaurants = async (req, res, next) => {
  try {
    const {
      cuisineType,
      priceRange,
      city,
      status = 'active',
      isFeatured,
      sort = 'rating',
      page = 1,
      limit = 10
    } = req.query;

    const offset = (page - 1) * limit;
    const where = {};

    if (status) where.status = status;
    if (priceRange) where.priceRange = priceRange;
    if (isFeatured !== undefined) where.isFeatured = isFeatured === 'true';
    if (cuisineType) where.cuisineType = { [Op.contains]: [cuisineType] };
    if (city) where.address = { [Op.contains]: { city } };

    let order = [['rating', 'DESC']];
    if (sort === 'name_asc') order = [['name', 'ASC']];
    else if (sort === 'name_desc') order = [['name', 'DESC']];
    else if (sort === 'price_asc') order = [['priceRange', 'ASC']];

    const { count, rows: restaurants } = await Restaurant.findAndCountAll({
      where,
      order,
      limit: parseInt(limit),
      offset: parseInt(offset),
      include: [
        { model: OperatingHours, as: 'operatingHours' }
      ]
    });

    res.status(200).json({
      success: true,
      data: {
        restaurants,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit)
        }
      }
    });
  } catch (error) {
    logger.error('Error fetching restaurants:', error);
    next(error);
  }
};

/**
 * Search restaurants
 */
exports.searchRestaurants = async (req, res, next) => {
  try {
    const {
      query,
      cuisineType,
      city,
      priceRange,
      minRating,
      date,
      time,
      guests,
      page = 1,
      limit = 10
    } = req.query;

    const offset = (page - 1) * limit;
    const where = { status: 'active' };

    if (query) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${query}%` } },
        { description: { [Op.iLike]: `%${query}%` } }
      ];
    }

    if (cuisineType) where.cuisineType = { [Op.contains]: [cuisineType] };
    if (city) where.address = { [Op.contains]: { city } };
    if (priceRange) where.priceRange = priceRange;
    if (minRating) where.rating = { [Op.gte]: parseFloat(minRating) };

    const { count, rows: restaurants } = await Restaurant.findAndCountAll({
      where,
      order: [['rating', 'DESC'], ['reviewCount', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset),
      include: [
        { model: OperatingHours, as: 'operatingHours' }
      ]
    });

    res.status(200).json({
      success: true,
      data: {
        restaurants,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit)
        }
      }
    });
  } catch (error) {
    logger.error('Error searching restaurants:', error);
    next(error);
  }
};

/**
 * Get restaurant by ID or slug
 */
exports.getRestaurantById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const where = id.match(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i)
      ? { id }
      : { slug: id };

    const restaurant = await Restaurant.findOne({
      where,
      include: [
        { model: OperatingHours, as: 'operatingHours', order: [['dayOfWeek', 'ASC']] },
        { model: Table, as: 'tables', where: { status: { [Op.ne]: 'inactive' } }, required: false },
        {
          model: MenuCategory,
          as: 'menuCategories',
          where: { isActive: true },
          required: false,
          include: [
            { model: MenuItem, as: 'items', where: { isAvailable: true }, required: false }
          ]
        }
      ]
    });

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'RESTAURANT_NOT_FOUND',
          message: 'Restaurant not found'
        }
      });
    }

    res.status(200).json({
      success: true,
      data: { restaurant }
    });
  } catch (error) {
    logger.error('Error fetching restaurant:', error);
    next(error);
  }
};

/**
 * Update restaurant
 */
exports.updateRestaurant = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const restaurant = await Restaurant.findByPk(id);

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
          message: 'You can only update your own restaurants'
        }
      });
    }

    await restaurant.update(updateData);

    const updatedRestaurant = await Restaurant.findByPk(id, {
      include: [{ model: OperatingHours, as: 'operatingHours' }]
    });

    logger.info(`Restaurant updated: ${id} by user ${req.user.id}`);

    res.status(200).json({
      success: true,
      data: { restaurant: updatedRestaurant }
    });
  } catch (error) {
    logger.error('Error updating restaurant:', error);
    next(error);
  }
};

/**
 * Delete restaurant
 */
exports.deleteRestaurant = async (req, res, next) => {
  try {
    const { id } = req.params;

    const restaurant = await Restaurant.findByPk(id);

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
          message: 'You can only delete your own restaurants'
        }
      });
    }

    await restaurant.destroy();

    logger.info(`Restaurant deleted: ${id} by user ${req.user.id}`);

    res.status(200).json({
      success: true,
      message: 'Restaurant deleted successfully'
    });
  } catch (error) {
    logger.error('Error deleting restaurant:', error);
    next(error);
  }
};

/**
 * Get my restaurants
 */
exports.getMyRestaurants = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const { count, rows: restaurants } = await Restaurant.findAndCountAll({
      where: { ownerId: req.user.id },
      include: [
        { model: OperatingHours, as: 'operatingHours' },
        { model: Table, as: 'tables' }
      ],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.status(200).json({
      success: true,
      data: {
        restaurants,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit)
        }
      }
    });
  } catch (error) {
    logger.error('Error fetching my restaurants:', error);
    next(error);
  }
};

/**
 * Get restaurant statistics (for owner)
 */
exports.getRestaurantStats = async (req, res, next) => {
  try {
    const { id } = req.params;

    const restaurant = await Restaurant.findByPk(id);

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

    // Get statistics
    const totalTables = await Table.count({ where: { restaurantId: id } });
    const availableTables = await Table.count({ where: { restaurantId: id, status: 'available' } });

    const today = new Date();
    const todayReservations = await Reservation.count({
      where: {
        restaurantId: id,
        reservationDate: today.toISOString().split('T')[0]
      }
    });

    const upcomingReservations = await Reservation.count({
      where: {
        restaurantId: id,
        reservationDate: { [Op.gte]: today.toISOString().split('T')[0] },
        status: { [Op.in]: ['pending', 'confirmed'] }
      }
    });

    const totalMenuItems = await MenuItem.count({
      include: [{
        model: MenuCategory,
        as: 'category',
        where: { restaurantId: id }
      }]
    });

    res.status(200).json({
      success: true,
      data: {
        statistics: {
          totalTables,
          availableTables,
          occupiedTables: totalTables - availableTables,
          todayReservations,
          upcomingReservations,
          totalMenuItems,
          rating: restaurant.rating,
          reviewCount: restaurant.reviewCount
        }
      }
    });
  } catch (error) {
    logger.error('Error fetching restaurant stats:', error);
    next(error);
  }
};
