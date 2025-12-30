const { MenuCategory, MenuItem, Restaurant } = require('../models');
const logger = require('../utils/logger');
const { Op } = require('sequelize');

/**
 * Create menu category
 */
exports.createCategory = async (req, res, next) => {
  try {
    const { restaurantId } = req.params;
    const categoryData = req.body;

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

    const category = await MenuCategory.create({
      ...categoryData,
      restaurantId
    });

    logger.info(`Menu category created: ${category.id}`);

    res.status(201).json({
      success: true,
      data: { category }
    });
  } catch (error) {
    logger.error('Error creating category:', error);
    next(error);
  }
};

/**
 * Get menu by restaurant
 */
exports.getMenuByRestaurant = async (req, res, next) => {
  try {
    const { restaurantId } = req.params;

    const categories = await MenuCategory.findAll({
      where: { restaurantId, isActive: true },
      include: [{
        model: MenuItem,
        as: 'items',
        where: { isAvailable: true },
        required: false,
        order: [['displayOrder', 'ASC'], ['name', 'ASC']]
      }],
      order: [['displayOrder', 'ASC'], ['name', 'ASC']]
    });

    res.status(200).json({
      success: true,
      data: { menu: categories }
    });
  } catch (error) {
    logger.error('Error fetching menu:', error);
    next(error);
  }
};

/**
 * Create menu item
 */
exports.createMenuItem = async (req, res, next) => {
  try {
    const { categoryId } = req.params;
    const itemData = req.body;

    const category = await MenuCategory.findByPk(categoryId, {
      include: [{ model: Restaurant, as: 'restaurant' }]
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'CATEGORY_NOT_FOUND',
          message: 'Menu category not found'
        }
      });
    }

    // Check ownership
    if (req.user.role !== 'admin' && category.restaurant.ownerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'Access denied'
        }
      });
    }

    const item = await MenuItem.create({
      ...itemData,
      categoryId
    });

    logger.info(`Menu item created: ${item.id}`);

    res.status(201).json({
      success: true,
      data: { item }
    });
  } catch (error) {
    logger.error('Error creating menu item:', error);
    next(error);
  }
};

/**
 * Get menu item by ID
 */
exports.getMenuItemById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const item = await MenuItem.findByPk(id, {
      include: [{
        model: MenuCategory,
        as: 'category',
        include: [{ model: Restaurant, as: 'restaurant', attributes: ['id', 'name', 'slug'] }]
      }]
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'ITEM_NOT_FOUND',
          message: 'Menu item not found'
        }
      });
    }

    res.status(200).json({
      success: true,
      data: { item }
    });
  } catch (error) {
    logger.error('Error fetching menu item:', error);
    next(error);
  }
};

/**
 * Update menu category
 */
exports.updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const category = await MenuCategory.findByPk(id, {
      include: [{ model: Restaurant, as: 'restaurant' }]
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'CATEGORY_NOT_FOUND',
          message: 'Category not found'
        }
      });
    }

    // Check ownership
    if (req.user.role !== 'admin' && category.restaurant.ownerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'Access denied'
        }
      });
    }

    await category.update(updateData);

    logger.info(`Category updated: ${id}`);

    res.status(200).json({
      success: true,
      data: { category }
    });
  } catch (error) {
    logger.error('Error updating category:', error);
    next(error);
  }
};

/**
 * Update menu item
 */
exports.updateMenuItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const item = await MenuItem.findByPk(id, {
      include: [{
        model: MenuCategory,
        as: 'category',
        include: [{ model: Restaurant, as: 'restaurant' }]
      }]
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'ITEM_NOT_FOUND',
          message: 'Menu item not found'
        }
      });
    }

    // Check ownership
    if (req.user.role !== 'admin' && item.category.restaurant.ownerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'Access denied'
        }
      });
    }

    await item.update(updateData);

    logger.info(`Menu item updated: ${id}`);

    res.status(200).json({
      success: true,
      data: { item }
    });
  } catch (error) {
    logger.error('Error updating menu item:', error);
    next(error);
  }
};

/**
 * Delete menu category
 */
exports.deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;

    const category = await MenuCategory.findByPk(id, {
      include: [{ model: Restaurant, as: 'restaurant' }]
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'CATEGORY_NOT_FOUND',
          message: 'Category not found'
        }
      });
    }

    // Check ownership
    if (req.user.role !== 'admin' && category.restaurant.ownerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'Access denied'
        }
      });
    }

    await category.destroy();

    logger.info(`Category deleted: ${id}`);

    res.status(200).json({
      success: true,
      message: 'Category deleted successfully'
    });
  } catch (error) {
    logger.error('Error deleting category:', error);
    next(error);
  }
};

/**
 * Delete menu item
 */
exports.deleteMenuItem = async (req, res, next) => {
  try {
    const { id } = req.params;

    const item = await MenuItem.findByPk(id, {
      include: [{
        model: MenuCategory,
        as: 'category',
        include: [{ model: Restaurant, as: 'restaurant' }]
      }]
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'ITEM_NOT_FOUND',
          message: 'Menu item not found'
        }
      });
    }

    // Check ownership
    if (req.user.role !== 'admin' && item.category.restaurant.ownerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'Access denied'
        }
      });
    }

    await item.destroy();

    logger.info(`Menu item deleted: ${id}`);

    res.status(200).json({
      success: true,
      message: 'Menu item deleted successfully'
    });
  } catch (error) {
    logger.error('Error deleting menu item:', error);
    next(error);
  }
};

/**
 * Search menu items
 */
exports.searchMenuItems = async (req, res, next) => {
  try {
    const { query, restaurantId, categoryId, dietaryInfo, maxPrice, page = 1, limit = 20 } = req.query;

    const where = { isAvailable: true };
    const categoryWhere = {};

    if (query) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${query}%` } },
        { description: { [Op.iLike]: `%${query}%` } }
      ];
    }

    if (categoryId) where.categoryId = categoryId;
    if (dietaryInfo) where.dietaryInfo = { [Op.contains]: [dietaryInfo] };
    if (maxPrice) where.price = { [Op.lte]: parseFloat(maxPrice) };
    if (restaurantId) categoryWhere.restaurantId = restaurantId;

    const offset = (page - 1) * limit;

    const { count, rows: items } = await MenuItem.findAndCountAll({
      where,
      include: [{
        model: MenuCategory,
        as: 'category',
        where: Object.keys(categoryWhere).length > 0 ? categoryWhere : undefined,
        include: [{ model: Restaurant, as: 'restaurant', attributes: ['id', 'name', 'slug'] }]
      }],
      order: [['isPopular', 'DESC'], ['name', 'ASC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.status(200).json({
      success: true,
      data: {
        items,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit)
        }
      }
    });
  } catch (error) {
    logger.error('Error searching menu items:', error);
    next(error);
  }
};
