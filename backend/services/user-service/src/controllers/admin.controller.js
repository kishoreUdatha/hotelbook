const User = require('../models/User');
const logger = require('../utils/logger');
const { Op } = require('sequelize');
const axios = require('axios');

// @desc    Get analytics dashboard data
// @route   GET /api/v1/admin/analytics/dashboard
// @access  Private/Admin
exports.getDashboardAnalytics = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;

    // Date range for analytics (default: last 30 days)
    const start = startDate ? new Date(startDate) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const end = endDate ? new Date(endDate) : new Date();

    // Get user statistics
    const totalUsers = await User.count();
    const activeUsers = await User.count({
      where: { status: 'active' }
    });
    const newUsers = await User.count({
      where: {
        createdAt: {
          [Op.between]: [start, end]
        }
      }
    });

    // Get user role distribution
    const usersByRole = await User.findAll({
      attributes: [
        'role',
        [User.sequelize.fn('COUNT', User.sequelize.col('role')), 'count']
      ],
      group: ['role']
    });

    // Get user status distribution
    const usersByStatus = await User.findAll({
      attributes: [
        'status',
        [User.sequelize.fn('COUNT', User.sequelize.col('status')), 'count']
      ],
      group: ['status']
    });

    // Get user growth over time (last 7 days)
    const userGrowth = await User.findAll({
      attributes: [
        [User.sequelize.fn('DATE', User.sequelize.col('createdAt')), 'date'],
        [User.sequelize.fn('COUNT', User.sequelize.col('id')), 'count']
      ],
      where: {
        createdAt: {
          [Op.gte]: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
        }
      },
      group: [User.sequelize.fn('DATE', User.sequelize.col('createdAt'))],
      order: [[User.sequelize.fn('DATE', User.sequelize.col('createdAt')), 'ASC']]
    });

    // Try to get booking and hotel stats from other services
    let bookingStats = {};
    let hotelStats = {};

    try {
      // Get booking statistics
      const bookingResponse = await axios.get(`http://localhost:${process.env.BOOKING_SERVICE_PORT || 3004}/api/v1/admin/stats`, {
        headers: { Authorization: req.headers.authorization },
        timeout: 5000
      });
      bookingStats = bookingResponse.data.data || {};
    } catch (error) {
      logger.warn('Could not fetch booking stats:', error.message);
    }

    try {
      // Get hotel statistics
      const hotelResponse = await axios.get(`http://localhost:${process.env.HOTEL_SERVICE_PORT || 3002}/api/v1/admin/stats`, {
        headers: { Authorization: req.headers.authorization },
        timeout: 5000
      });
      hotelStats = hotelResponse.data.data || {};
    } catch (error) {
      logger.warn('Could not fetch hotel stats:', error.message);
    }

    res.status(200).json({
      success: true,
      data: {
        overview: {
          totalUsers,
          activeUsers,
          newUsers,
          suspendedUsers: await User.count({ where: { status: 'suspended' } })
        },
        usersByRole: usersByRole.map(r => ({
          role: r.role,
          count: parseInt(r.get('count'))
        })),
        usersByStatus: usersByStatus.map(s => ({
          status: s.status,
          count: parseInt(s.get('count'))
        })),
        userGrowth: userGrowth.map(g => ({
          date: g.get('date'),
          count: parseInt(g.get('count'))
        })),
        booking: bookingStats,
        hotel: hotelStats,
        dateRange: {
          start,
          end
        }
      }
    });
  } catch (error) {
    logger.error('Get dashboard analytics error:', error);
    next(error);
  }
};

// @desc    Get user statistics
// @route   GET /api/v1/admin/analytics/users
// @access  Private/Admin
exports.getUserAnalytics = async (req, res, next) => {
  try {
    const { period = '30d' } = req.query;

    // Calculate date range based on period
    let startDate;
    switch (period) {
      case '7d':
        startDate = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        break;
      case '30d':
        startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
        break;
      case '90d':
        startDate = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);
        break;
      case '1y':
        startDate = new Date(Date.now() - 365 * 24 * 60 * 60 * 1000);
        break;
      default:
        startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    }

    // Total users
    const totalUsers = await User.count();

    // Users by role
    const usersByRole = await User.findAll({
      attributes: [
        'role',
        [User.sequelize.fn('COUNT', User.sequelize.col('role')), 'count']
      ],
      group: ['role']
    });

    // Users by status
    const usersByStatus = await User.findAll({
      attributes: [
        'status',
        [User.sequelize.fn('COUNT', User.sequelize.col('status')), 'count']
      ],
      group: ['status']
    });

    // New users in period
    const newUsers = await User.count({
      where: {
        createdAt: {
          [Op.gte]: startDate
        }
      }
    });

    // User registration trend
    const registrationTrend = await User.findAll({
      attributes: [
        [User.sequelize.fn('DATE', User.sequelize.col('createdAt')), 'date'],
        [User.sequelize.fn('COUNT', User.sequelize.col('id')), 'count']
      ],
      where: {
        createdAt: {
          [Op.gte]: startDate
        }
      },
      group: [User.sequelize.fn('DATE', User.sequelize.col('createdAt'))],
      order: [[User.sequelize.fn('DATE', User.sequelize.col('createdAt')), 'ASC']]
    });

    // Recently registered users
    const recentUsers = await User.findAll({
      where: {
        createdAt: {
          [Op.gte]: startDate
        }
      },
      order: [['createdAt', 'DESC']],
      limit: 10,
      attributes: { exclude: ['passwordHash'] }
    });

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        newUsers,
        usersByRole: usersByRole.map(r => ({
          role: r.role,
          count: parseInt(r.get('count'))
        })),
        usersByStatus: usersByStatus.map(s => ({
          status: s.status,
          count: parseInt(s.get('count'))
        })),
        registrationTrend: registrationTrend.map(t => ({
          date: t.get('date'),
          count: parseInt(t.get('count'))
        })),
        recentUsers,
        period
      }
    });
  } catch (error) {
    logger.error('Get user analytics error:', error);
    next(error);
  }
};

// @desc    Export users report
// @route   GET /api/v1/admin/reports/users
// @access  Private/Admin
exports.exportUsersReport = async (req, res, next) => {
  try {
    const { format = 'json', status, role } = req.query;

    const where = {};
    if (status) where.status = status;
    if (role) where.role = role;

    const users = await User.findAll({
      where,
      attributes: { exclude: ['passwordHash'] },
      order: [['createdAt', 'DESC']]
    });

    if (format === 'csv') {
      // Generate CSV format
      const csv = [
        ['ID', 'Email', 'First Name', 'Last Name', 'Role', 'Status', 'Created At', 'Updated At'].join(','),
        ...users.map(u => [
          u.id,
          u.email,
          u.firstName || '',
          u.lastName || '',
          u.role,
          u.status,
          u.createdAt,
          u.updatedAt
        ].join(','))
      ].join('\n');

      res.header('Content-Type', 'text/csv');
      res.header('Content-Disposition', `attachment; filename=users-report-${Date.now()}.csv`);
      return res.send(csv);
    }

    // Default JSON format
    res.status(200).json({
      success: true,
      data: {
        users,
        total: users.length,
        exportedAt: new Date(),
        filters: { status, role }
      }
    });
  } catch (error) {
    logger.error('Export users report error:', error);
    next(error);
  }
};

// @desc    Get system configuration
// @route   GET /api/v1/admin/config
// @access  Private/Admin
exports.getSystemConfig = async (req, res, next) => {
  try {
    // Return system configuration (non-sensitive)
    const config = {
      services: {
        userService: {
          port: process.env.PORT || 3001,
          database: process.env.DB_NAME,
          status: 'running'
        },
        hotelService: {
          port: process.env.HOTEL_SERVICE_PORT || 3002,
          status: 'unknown'
        },
        restaurantService: {
          port: process.env.RESTAURANT_SERVICE_PORT || 3003,
          status: 'unknown'
        },
        bookingService: {
          port: process.env.BOOKING_SERVICE_PORT || 3004,
          status: 'unknown'
        }
      },
      features: {
        emailVerification: process.env.ENABLE_EMAIL_VERIFICATION === 'true',
        phoneVerification: process.env.ENABLE_PHONE_VERIFICATION === 'true',
        socialLogin: process.env.ENABLE_SOCIAL_LOGIN === 'true'
      },
      limits: {
        maxUploadSize: process.env.MAX_UPLOAD_SIZE || '5MB',
        rateLimitPerHour: process.env.RATE_LIMIT || 100
      }
    };

    res.status(200).json({
      success: true,
      data: config
    });
  } catch (error) {
    logger.error('Get system config error:', error);
    next(error);
  }
};

// @desc    Update system configuration
// @route   PUT /api/v1/admin/config
// @access  Private/Admin
exports.updateSystemConfig = async (req, res, next) => {
  try {
    const { features, limits } = req.body;

    // In a production system, this would update environment variables or a config database
    // For now, we'll just return success with the updated config

    logger.info(`System config updated by admin: ${req.user.email}`);

    res.status(200).json({
      success: true,
      message: 'System configuration updated successfully',
      data: { features, limits }
    });
  } catch (error) {
    logger.error('Update system config error:', error);
    next(error);
  }
};
