const { Amenity, Hotel, HotelAmenity } = require('../models');
const logger = require('../utils/logger');

/**
 * Create a new amenity (admin only)
 */
exports.createAmenity = async (req, res, next) => {
  try {
    const amenityData = req.body;

    const amenity = await Amenity.create(amenityData);

    logger.info(`Amenity created: ${amenity.id} by user ${req.user.id}`);

    res.status(201).json({
      success: true,
      data: { amenity }
    });
  } catch (error) {
    logger.error('Error creating amenity:', error);
    next(error);
  }
};

/**
 * Get all amenities
 */
exports.getAllAmenities = async (req, res, next) => {
  try {
    const { category, isPopular, status = 'active', page = 1, limit = 50 } = req.query;

    const where = {};
    if (category) where.category = category;
    if (isPopular !== undefined) where.isPopular = isPopular === 'true';
    if (status) where.status = status;

    const offset = (page - 1) * limit;

    const { count, rows: amenities } = await Amenity.findAndCountAll({
      where,
      order: [['sortOrder', 'ASC'], ['name', 'ASC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.status(200).json({
      success: true,
      data: {
        amenities,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit)
        }
      }
    });
  } catch (error) {
    logger.error('Error fetching amenities:', error);
    next(error);
  }
};

/**
 * Get amenities by category
 */
exports.getAmenitiesByCategory = async (req, res, next) => {
  try {
    const amenities = await Amenity.findAll({
      where: { status: 'active' },
      order: [['sortOrder', 'ASC'], ['name', 'ASC']],
      attributes: ['id', 'name', 'slug', 'icon', 'category', 'isPopular']
    });

    // Group by category
    const groupedAmenities = amenities.reduce((acc, amenity) => {
      const category = amenity.category;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(amenity);
      return acc;
    }, {});

    res.status(200).json({
      success: true,
      data: { amenities: groupedAmenities }
    });
  } catch (error) {
    logger.error('Error fetching amenities by category:', error);
    next(error);
  }
};

/**
 * Get amenity by ID
 */
exports.getAmenityById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const amenity = await Amenity.findByPk(id);

    if (!amenity) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'AMENITY_NOT_FOUND',
          message: 'Amenity not found'
        }
      });
    }

    res.status(200).json({
      success: true,
      data: { amenity }
    });
  } catch (error) {
    logger.error('Error fetching amenity:', error);
    next(error);
  }
};

/**
 * Update amenity (admin only)
 */
exports.updateAmenity = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const amenity = await Amenity.findByPk(id);

    if (!amenity) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'AMENITY_NOT_FOUND',
          message: 'Amenity not found'
        }
      });
    }

    await amenity.update(updateData);

    logger.info(`Amenity updated: ${id} by user ${req.user.id}`);

    res.status(200).json({
      success: true,
      data: { amenity }
    });
  } catch (error) {
    logger.error('Error updating amenity:', error);
    next(error);
  }
};

/**
 * Delete amenity (admin only)
 */
exports.deleteAmenity = async (req, res, next) => {
  try {
    const { id } = req.params;

    const amenity = await Amenity.findByPk(id);

    if (!amenity) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'AMENITY_NOT_FOUND',
          message: 'Amenity not found'
        }
      });
    }

    await amenity.destroy();

    logger.info(`Amenity deleted: ${id} by user ${req.user.id}`);

    res.status(200).json({
      success: true,
      message: 'Amenity deleted successfully'
    });
  } catch (error) {
    logger.error('Error deleting amenity:', error);
    next(error);
  }
};

/**
 * Add amenities to hotel
 */
exports.addAmenitiesToHotel = async (req, res, next) => {
  try {
    const { hotelId } = req.params;
    const { amenities } = req.body; // Array of { amenityId, isFree, price, availability, notes }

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
          message: 'You can only add amenities to your own hotels'
        }
      });
    }

    // Add amenities with additional properties
    for (const amenityData of amenities) {
      const { amenityId, ...properties } = amenityData;

      await HotelAmenity.findOrCreate({
        where: { hotelId, amenityId },
        defaults: { hotelId, amenityId, ...properties }
      });
    }

    const updatedHotel = await Hotel.findByPk(hotelId, {
      include: [
        {
          model: Amenity,
          as: 'amenities',
          through: { attributes: ['isFree', 'price', 'availability', 'notes'] }
        }
      ]
    });

    logger.info(`Amenities added to hotel: ${hotelId} by user ${req.user.id}`);

    res.status(200).json({
      success: true,
      data: { hotel: updatedHotel }
    });
  } catch (error) {
    logger.error('Error adding amenities to hotel:', error);
    next(error);
  }
};

/**
 * Remove amenity from hotel
 */
exports.removeAmenityFromHotel = async (req, res, next) => {
  try {
    const { hotelId, amenityId } = req.params;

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
          message: 'You can only remove amenities from your own hotels'
        }
      });
    }

    await HotelAmenity.destroy({
      where: { hotelId, amenityId }
    });

    logger.info(`Amenity ${amenityId} removed from hotel ${hotelId} by user ${req.user.id}`);

    res.status(200).json({
      success: true,
      message: 'Amenity removed from hotel successfully'
    });
  } catch (error) {
    logger.error('Error removing amenity from hotel:', error);
    next(error);
  }
};
