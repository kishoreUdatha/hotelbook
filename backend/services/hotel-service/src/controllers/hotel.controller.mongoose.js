const Hotel = require('../models/Hotel.mongoose');
const logger = require('../utils/logger');

/**
 * Get all hotels with filters and pagination
 */
exports.getAllHotels = async (req, res, next) => {
  try {
    const {
      city,
      minRating = 0,
      maxRating = 5,
      minPrice = 0,
      maxPrice = 999999,
      starRating,
      featured,
      page = 1,
      limit = 12,
      sort = '-rating'
    } = req.query;

    // Build filter
    const filter = {};

    if (city) {
      filter.city = { $regex: city, $options: 'i' };
    }

    if (minRating || maxRating) {
      filter.rating = {
        $gte: parseFloat(minRating),
        $lte: parseFloat(maxRating)
      };
    }

    if (minPrice || maxPrice) {
      filter.pricePerNight = {
        $gte: parseFloat(minPrice),
        $lte: parseFloat(maxPrice)
      };
    }

    if (starRating) {
      filter.starRating = parseInt(starRating);
    }

    if (featured !== undefined) {
      filter.featured = featured === 'true';
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const [hotels, total] = await Promise.all([
      Hotel.find(filter)
        .sort(sort)
        .limit(parseInt(limit))
        .skip(skip)
        .lean(),
      Hotel.countDocuments(filter)
    ]);

    res.status(200).json({
      success: true,
      data: {
        hotels,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    logger.error('Error fetching hotels:', error);
    next(error);
  }
};

/**
 * Get hotel by ID
 */
exports.getHotelById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const hotel = await Hotel.findById(id).lean();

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
 * Search hotels with advanced filters
 */
exports.searchHotels = async (req, res, next) => {
  try {
    const {
      query,
      city,
      state,
      minRating = 0,
      minPrice = 0,
      maxPrice = 999999,
      starRating,
      amenities,
      sort = '-rating',
      page = 1,
      limit = 12
    } = req.query;

    // Build search filter
    const filter = {};

    // Text search
    if (query) {
      filter.$or = [
        { name: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
        { city: { $regex: query, $options: 'i' } }
      ];
    }

    if (city) {
      filter.city = { $regex: city, $options: 'i' };
    }

    if (state) {
      filter.state = { $regex: state, $options: 'i' };
    }

    if (minRating) {
      filter.rating = { $gte: parseFloat(minRating) };
    }

    if (minPrice || maxPrice) {
      filter.pricePerNight = {
        $gte: parseFloat(minPrice),
        $lte: parseFloat(maxPrice)
      };
    }

    if (starRating) {
      filter.starRating = { $gte: parseInt(starRating) };
    }

    if (amenities) {
      const amenityList = Array.isArray(amenities) ? amenities : [amenities];
      filter.amenities = { $all: amenityList };
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const [hotels, total] = await Promise.all([
      Hotel.find(filter)
        .sort(sort)
        .limit(parseInt(limit))
        .skip(skip)
        .lean(),
      Hotel.countDocuments(filter)
    ]);

    res.status(200).json({
      success: true,
      data: {
        hotels,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    logger.error('Error searching hotels:', error);
    next(error);
  }
};

/**
 * Get featured hotels
 */
exports.getFeaturedHotels = async (req, res, next) => {
  try {
    const { limit = 10 } = req.query;

    const hotels = await Hotel.find({ featured: true })
      .sort('-rating')
      .limit(parseInt(limit))
      .lean();

    res.status(200).json({
      success: true,
      data: { hotels }
    });
  } catch (error) {
    logger.error('Error fetching featured hotels:', error);
    next(error);
  }
};

/**
 * Get hotels by city
 */
exports.getHotelsByCity = async (req, res, next) => {
  try {
    const { city } = req.params;
    const { page = 1, limit = 12, sort = '-rating' } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [hotels, total] = await Promise.all([
      Hotel.find({ city: { $regex: city, $options: 'i' } })
        .sort(sort)
        .limit(parseInt(limit))
        .skip(skip)
        .lean(),
      Hotel.countDocuments({ city: { $regex: city, $options: 'i' } })
    ]);

    res.status(200).json({
      success: true,
      data: {
        hotels,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    logger.error('Error fetching hotels by city:', error);
    next(error);
  }
};

/**
 * Get available cities
 */
exports.getAvailableCities = async (req, res, next) => {
  try {
    const cities = await Hotel.distinct('city');

    res.status(200).json({
      success: true,
      data: { cities: cities.sort() }
    });
  } catch (error) {
    logger.error('Error fetching cities:', error);
    next(error);
  }
};
