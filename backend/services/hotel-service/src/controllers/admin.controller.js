const { Hotel, Room, Amenity } = require('../models');
const logger = require('../utils/logger');
const { Op } = require('sequelize');

// @desc    Get hotel service statistics (Admin)
// @route   GET /api/v1/admin/stats
// @access  Private/Admin
exports.getStats = async (req, res, next) => {
  try {
    const totalHotels = await Hotel.count();
    const activeHotels = await Hotel.count({
      where: { status: 'active' }
    });
    const totalRooms = await Room.count();
    const availableRooms = await Room.count({
      where: { isAvailable: true }
    });
    const totalAmenities = await Amenity.count();

    // Hotels by status
    const hotelsByStatus = await Hotel.findAll({
      attributes: [
        'status',
        [Hotel.sequelize.fn('COUNT', Hotel.sequelize.col('status')), 'count']
      ],
      group: ['status']
    });

    // Hotels by star rating
    const hotelsByRating = await Hotel.findAll({
      attributes: [
        'starRating',
        [Hotel.sequelize.fn('COUNT', Hotel.sequelize.col('starRating')), 'count']
      ],
      group: ['starRating'],
      order: [['starRating', 'ASC']]
    });

    // Rooms by type
    const roomsByType = await Room.findAll({
      attributes: [
        'type',
        [Room.sequelize.fn('COUNT', Room.sequelize.col('type')), 'count']
      ],
      group: ['type']
    });

    res.status(200).json({
      success: true,
      data: {
        overview: {
          totalHotels,
          activeHotels,
          totalRooms,
          availableRooms,
          totalAmenities,
          occupancyRate: totalRooms > 0 ? ((totalRooms - availableRooms) / totalRooms * 100).toFixed(2) : 0
        },
        hotelsByStatus: hotelsByStatus.map(h => ({
          status: h.status,
          count: parseInt(h.get('count'))
        })),
        hotelsByRating: hotelsByRating.map(h => ({
          rating: h.starRating,
          count: parseInt(h.get('count'))
        })),
        roomsByType: roomsByType.map(r => ({
          type: r.type,
          count: parseInt(r.get('count'))
        }))
      }
    });
  } catch (error) {
    logger.error('Get hotel stats error:', error);
    next(error);
  }
};

// @desc    Get all hotels for admin (with filters)
// @route   GET /api/v1/admin/hotels
// @access  Private/Admin
exports.getAllHotels = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 20,
      status,
      starRating,
      search,
      sortBy = 'createdAt',
      order = 'DESC'
    } = req.query;

    const offset = (page - 1) * limit;
    const where = {};

    if (status) {
      where.status = status;
    }

    if (starRating) {
      where.starRating = parseInt(starRating);
    }

    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } }
      ];
    }

    const { count, rows: hotels } = await Hotel.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [[sortBy, order.toUpperCase()]],
      include: [
        {
          model: Room,
          as: 'rooms',
          attributes: ['id', 'type', 'isAvailable']
        }
      ]
    });

    const totalPages = Math.ceil(count / limit);

    res.status(200).json({
      success: true,
      data: {
        hotels,
        pagination: {
          currentPage: parseInt(page),
          totalPages,
          totalResults: count,
          limit: parseInt(limit),
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1
        }
      }
    });
  } catch (error) {
    logger.error('Get all hotels (admin) error:', error);
    next(error);
  }
};
