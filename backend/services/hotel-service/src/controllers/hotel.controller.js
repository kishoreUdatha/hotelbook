const { Hotel, Room, Address, Amenity, HotelAmenity, sequelize } = require('../models');
const logger = require('../utils/logger');
const { Op } = require('sequelize');

/**
 * Create a new hotel
 */
exports.createHotel = async (req, res, next) => {
  const transaction = await sequelize.transaction();

  try {
    const { address, amenities, ...hotelData } = req.body;
    hotelData.ownerId = req.user.id;

    // Create address
    const newAddress = await Address.create(address, { transaction });

    // Create hotel
    const hotel = await Hotel.create({
      ...hotelData,
      addressId: newAddress.id
    }, { transaction });

    // Add amenities if provided
    if (amenities && amenities.length > 0) {
      await hotel.setAmenities(amenities, { transaction });
    }

    await transaction.commit();

    // Fetch complete hotel with associations
    const completeHotel = await Hotel.findByPk(hotel.id, {
      include: [
        { model: Address, as: 'address' },
        { model: Amenity, as: 'amenities' }
      ]
    });

    logger.info(`Hotel created: ${hotel.id} by user ${req.user.id}`);

    res.status(201).json({
      success: true,
      data: { hotel: completeHotel }
    });
  } catch (error) {
    await transaction.rollback();
    logger.error('Error creating hotel:', error);
    next(error);
  }
};

/**
 * Get all hotels with filters and pagination
 */
exports.getAllHotels = async (req, res, next) => {
  try {
    const {
      city,
      country,
      starRating,
      priceRange,
      amenities,
      status = 'active',
      sort = 'created_at',
      page = 1,
      limit = 10
    } = req.query;

    const offset = (page - 1) * limit;
    const where = {};
    const addressWhere = {};

    // Apply filters
    if (city) addressWhere.city = { [Op.iLike]: `%${city}%` };
    if (country) addressWhere.country = { [Op.iLike]: `%${country}%` };
    if (starRating) where.starRating = starRating;
    if (priceRange) where.priceRange = priceRange;
    if (status) where.status = status;

    // Sorting
    let order = [['createdAt', 'DESC']];
    if (sort === 'rating_desc') order = [['userRating', 'DESC']];
    else if (sort === 'name_asc') order = [['name', 'ASC']];
    else if (sort === 'name_desc') order = [['name', 'DESC']];

    const queryOptions = {
      where,
      include: [
        {
          model: Address,
          as: 'address',
          where: Object.keys(addressWhere).length > 0 ? addressWhere : undefined
        },
        {
          model: Amenity,
          as: 'amenities',
          through: { attributes: [] }
        }
      ],
      order,
      limit: parseInt(limit),
      offset: parseInt(offset),
      distinct: true
    };

    // Filter by amenities if provided
    if (amenities) {
      const amenityList = Array.isArray(amenities) ? amenities : [amenities];
      queryOptions.include[1].where = {
        id: { [Op.in]: amenityList }
      };
    }

    const { count, rows: hotels } = await Hotel.findAndCountAll(queryOptions);

    res.status(200).json({
      success: true,
      data: {
        hotels,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit)
        }
      }
    });
  } catch (error) {
    logger.error('Error fetching hotels:', error);
    next(error);
  }
};

/**
 * Get hotel by ID or slug
 */
exports.getHotelById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const where = id.match(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i)
      ? { id }
      : { slug: id };

    const hotel = await Hotel.findOne({
      where,
      include: [
        { model: Address, as: 'address' },
        { model: Amenity, as: 'amenities', through: { attributes: ['isFree', 'price', 'availability'] } },
        { model: Room, as: 'rooms' }
      ]
    });

    if (!hotel) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'HOTEL_NOT_FOUND',
          message: 'Hotel not found'
        }
      });
    }

    res.status(200).json({
      success: true,
      data: { hotel }
    });
  } catch (error) {
    logger.error('Error fetching hotel:', error);
    next(error);
  }
};

/**
 * Update hotel
 */
exports.updateHotel = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const hotel = await Hotel.findByPk(id);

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
          message: 'You can only update your own hotels'
        }
      });
    }

    await hotel.update(updateData);

    const updatedHotel = await Hotel.findByPk(id, {
      include: [
        { model: Address, as: 'address' },
        { model: Amenity, as: 'amenities' }
      ]
    });

    logger.info(`Hotel updated: ${id} by user ${req.user.id}`);

    res.status(200).json({
      success: true,
      data: { hotel: updatedHotel }
    });
  } catch (error) {
    logger.error('Error updating hotel:', error);
    next(error);
  }
};

/**
 * Delete hotel
 */
exports.deleteHotel = async (req, res, next) => {
  try {
    const { id } = req.params;

    const hotel = await Hotel.findByPk(id);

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
          message: 'You can only delete your own hotels'
        }
      });
    }

    await hotel.destroy();

    logger.info(`Hotel deleted: ${id} by user ${req.user.id}`);

    res.status(200).json({
      success: true,
      message: 'Hotel deleted successfully'
    });
  } catch (error) {
    logger.error('Error deleting hotel:', error);
    next(error);
  }
};

/**
 * Search hotels with advanced filters
 */
exports.searchHotels = async (req, res, next) => {
  try {
    const {
      query,
      city,
      country,
      starRating,
      minPrice,
      maxPrice,
      amenities,
      checkIn,
      checkOut,
      guests,
      rooms: roomCount,
      sort = 'rating_desc',
      page = 1,
      limit = 10
    } = req.query;

    const offset = (page - 1) * limit;

    // Build search query
    const where = { status: 'active' };
    const addressWhere = {};

    if (query) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${query}%` } },
        { description: { [Op.iLike]: `%${query}%` } }
      ];
    }

    if (city) addressWhere.city = { [Op.iLike]: `%${city}%` };
    if (country) addressWhere.country = { [Op.iLike]: `%${country}%` };
    if (starRating) where.starRating = { [Op.gte]: starRating };

    // Sorting
    let order = [['userRating', 'DESC']];
    if (sort === 'price_asc') order = [[{ model: Room, as: 'rooms' }, 'basePrice', 'ASC']];
    else if (sort === 'price_desc') order = [[{ model: Room, as: 'rooms' }, 'basePrice', 'DESC']];
    else if (sort === 'name_asc') order = [['name', 'ASC']];

    const queryOptions = {
      where,
      include: [
        {
          model: Address,
          as: 'address',
          where: Object.keys(addressWhere).length > 0 ? addressWhere : undefined
        },
        {
          model: Amenity,
          as: 'amenities',
          through: { attributes: [] }
        },
        {
          model: Room,
          as: 'rooms',
          where: { status: 'available' },
          required: false
        }
      ],
      order,
      limit: parseInt(limit),
      offset: parseInt(offset),
      distinct: true,
      subQuery: false
    };

    const { count, rows: hotels } = await Hotel.findAndCountAll(queryOptions);

    res.status(200).json({
      success: true,
      data: {
        hotels,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit)
        }
      }
    });
  } catch (error) {
    logger.error('Error searching hotels:', error);
    next(error);
  }
};

/**
 * Get my hotels (for hotel owners)
 */
exports.getMyHotels = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const { count, rows: hotels } = await Hotel.findAndCountAll({
      where: { ownerId: req.user.id },
      include: [
        { model: Address, as: 'address' },
        { model: Room, as: 'rooms' }
      ],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.status(200).json({
      success: true,
      data: {
        hotels,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit)
        }
      }
    });
  } catch (error) {
    logger.error('Error fetching my hotels:', error);
    next(error);
  }
};
