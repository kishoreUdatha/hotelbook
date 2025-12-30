const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const MenuCategory = sequelize.define('MenuCategory', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  restaurantId: {
    type: DataTypes.UUID,
    field: 'restaurant_id',
    allowNull: false
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      len: {
        args: [2, 100],
        msg: 'Category name must be between 2 and 100 characters'
      }
    }
  },
  slug: {
    type: DataTypes.STRING(120),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT
  },
  displayOrder: {
    type: DataTypes.INTEGER,
    field: 'display_order',
    defaultValue: 0,
    comment: 'Order in which categories appear on menu'
  },
  icon: {
    type: DataTypes.STRING(100),
    comment: 'Icon identifier or emoji'
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    field: 'is_active',
    defaultValue: true
  },
  availability: {
    type: DataTypes.JSONB,
    defaultValue: {},
    comment: 'Time-based availability (breakfast, lunch, dinner, etc.)'
  }
}, {
  tableName: 'menu_categories',
  timestamps: true,
  underscored: true,
  indexes: [
    {
      fields: ['restaurant_id']
    },
    {
      fields: ['restaurant_id', 'slug'],
      unique: true
    },
    {
      fields: ['display_order']
    }
  ],
  hooks: {
    beforeValidate: (category) => {
      if (category.name && !category.slug) {
        category.slug = category.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '');
      }
    }
  }
});

module.exports = MenuCategory;
