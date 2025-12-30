const Restaurant = require('../models/Restaurant.mongoose');
const logger = require('../utils/logger');

/**
 * Get all restaurants with filters and pagination
 */
exports.getAllRestaurants = async (req, res, next) => {
  try {
    const {
      city,
      cuisine,
      priceRange,
      minRating = 0,
      maxRating = 5,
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

    if (cuisine) {
      filter.cuisine = { $regex: cuisine, $options: 'i' };
    }

    if (priceRange) {
      filter.priceRange = priceRange.toLowerCase();
    }

    if (minRating || maxRating) {
      filter.rating = {
        $gte: parseFloat(minRating),
        $lte: parseFloat(maxRating)
      };
    }

    if (featured !== undefined) {
      filter.featured = featured === 'true';
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const [restaurants, total] = await Promise.all([
      Restaurant.find(filter)
        .sort(sort)
        .limit(parseInt(limit))
        .skip(skip)
        .lean(),
      Restaurant.countDocuments(filter)
    ]);

    res.status(200).json({
      success: true,
      data: {
        restaurants,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    logger.error('Error fetching restaurants:', error);
    next(error);
  }
};

/**
 * Get restaurant by ID
 */
exports.getRestaurantById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const restaurant = await Restaurant.findById(id).lean();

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
 * Search restaurants with advanced filters
 */
exports.searchRestaurants = async (req, res, next) => {
  try {
    const {
      query,
      city,
      state,
      cuisine,
      priceRange,
      minRating = 0,
      minCost,
      maxCost,
      features,
      vegetarianOptions,
      veganOptions,
      servesAlcohol,
      acceptsReservations,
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
        { cuisine: { $regex: query, $options: 'i' } },
        { city: { $regex: query, $options: 'i' } }
      ];
    }

    if (city) {
      filter.city = { $regex: city, $options: 'i' };
    }

    if (state) {
      filter.state = { $regex: state, $options: 'i' };
    }

    if (cuisine) {
      filter.cuisine = { $regex: cuisine, $options: 'i' };
    }

    if (priceRange) {
      filter.priceRange = priceRange.toLowerCase();
    }

    if (minRating) {
      filter.rating = { $gte: parseFloat(minRating) };
    }

    if (minCost || maxCost) {
      filter.costForTwo = {};
      if (minCost) filter.costForTwo.$gte = parseFloat(minCost);
      if (maxCost) filter.costForTwo.$lte = parseFloat(maxCost);
    }

    if (features) {
      const featureList = Array.isArray(features) ? features : [features];
      filter.features = { $all: featureList };
    }

    if (vegetarianOptions !== undefined) {
      filter.vegetarianOptions = vegetarianOptions === 'true';
    }

    if (veganOptions !== undefined) {
      filter.veganOptions = veganOptions === 'true';
    }

    if (servesAlcohol !== undefined) {
      filter.servesAlcohol = servesAlcohol === 'true';
    }

    if (acceptsReservations !== undefined) {
      filter.acceptsReservations = acceptsReservations === 'true';
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const [restaurants, total] = await Promise.all([
      Restaurant.find(filter)
        .sort(sort)
        .limit(parseInt(limit))
        .skip(skip)
        .lean(),
      Restaurant.countDocuments(filter)
    ]);

    res.status(200).json({
      success: true,
      data: {
        restaurants,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    logger.error('Error searching restaurants:', error);
    next(error);
  }
};

/**
 * Get featured restaurants
 */
exports.getFeaturedRestaurants = async (req, res, next) => {
  try {
    const { limit = 10 } = req.query;

    const restaurants = await Restaurant.find({ featured: true })
      .sort('-rating')
      .limit(parseInt(limit))
      .lean();

    res.status(200).json({
      success: true,
      data: { restaurants }
    });
  } catch (error) {
    logger.error('Error fetching featured restaurants:', error);
    next(error);
  }
};

/**
 * Get restaurants by city
 */
exports.getRestaurantsByCity = async (req, res, next) => {
  try {
    const { city } = req.params;
    const { page = 1, limit = 12, sort = '-rating' } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [restaurants, total] = await Promise.all([
      Restaurant.find({ city: { $regex: city, $options: 'i' } })
        .sort(sort)
        .limit(parseInt(limit))
        .skip(skip)
        .lean(),
      Restaurant.countDocuments({ city: { $regex: city, $options: 'i' } })
    ]);

    res.status(200).json({
      success: true,
      data: {
        restaurants,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    logger.error('Error fetching restaurants by city:', error);
    next(error);
  }
};

/**
 * Get restaurants by cuisine
 */
exports.getRestaurantsByCuisine = async (req, res, next) => {
  try {
    const { cuisine } = req.params;
    const { page = 1, limit = 12, sort = '-rating' } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [restaurants, total] = await Promise.all([
      Restaurant.find({ cuisine: { $regex: cuisine, $options: 'i' } })
        .sort(sort)
        .limit(parseInt(limit))
        .skip(skip)
        .lean(),
      Restaurant.countDocuments({ cuisine: { $regex: cuisine, $options: 'i' } })
    ]);

    res.status(200).json({
      success: true,
      data: {
        restaurants,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    logger.error('Error fetching restaurants by cuisine:', error);
    next(error);
  }
};

/**
 * Get available cities
 */
exports.getAvailableCities = async (req, res, next) => {
  try {
    const cities = await Restaurant.distinct('city');

    res.status(200).json({
      success: true,
      data: { cities: cities.sort() }
    });
  } catch (error) {
    logger.error('Error fetching cities:', error);
    next(error);
  }
};

/**
 * Get available cuisines
 */
exports.getAvailableCuisines = async (req, res, next) => {
  try {
    const cuisines = await Restaurant.distinct('cuisine');

    res.status(200).json({
      success: true,
      data: { cuisines: cuisines.sort() }
    });
  } catch (error) {
    logger.error('Error fetching cuisines:', error);
    next(error);
  }
};
