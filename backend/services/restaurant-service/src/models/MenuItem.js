const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const MenuItem = sequelize.define('MenuItem', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  categoryId: {
    type: DataTypes.UUID,
    field: 'category_id',
    allowNull: false
  },
  name: {
    type: DataTypes.STRING(200),
    allowNull: false,
    validate: {
      len: {
        args: [2, 200],
        msg: 'Item name must be between 2 and 200 characters'
      }
    }
  },
  slug: {
    type: DataTypes.STRING(220),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: 0
    }
  },
  currency: {
    type: DataTypes.STRING(3),
    defaultValue: 'USD',
    validate: {
      len: 3
    }
  },
  discountedPrice: {
    type: DataTypes.DECIMAL(10, 2),
    field: 'discounted_price',
    validate: {
      min: 0
    }
  },
  calories: {
    type: DataTypes.INTEGER,
    validate: {
      min: 0
    },
    comment: 'Calorie count'
  },
  preparationTime: {
    type: DataTypes.INTEGER,
    field: 'preparation_time',
    comment: 'Estimated preparation time in minutes'
  },
  portionSize: {
    type: DataTypes.STRING(100),
    field: 'portion_size',
    comment: 'Serving size description'
  },
  images: {
    type: DataTypes.JSONB,
    defaultValue: [],
    comment: 'Array of image URLs'
  },
  ingredients: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: [],
    comment: 'List of main ingredients'
  },
  allergens: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: [],
    comment: 'Allergen information: nuts, dairy, gluten, etc.'
  },
  dietaryInfo: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    field: 'dietary_info',
    defaultValue: [],
    comment: 'Vegetarian, Vegan, Gluten-free, etc.'
  },
  spiceLevel: {
    type: DataTypes.ENUM('none', 'mild', 'medium', 'hot', 'extra_hot'),
    field: 'spice_level',
    defaultValue: 'none'
  },
  isAvailable: {
    type: DataTypes.BOOLEAN,
    field: 'is_available',
    defaultValue: true
  },
  isPopular: {
    type: DataTypes.BOOLEAN,
    field: 'is_popular',
    defaultValue: false
  },
  isSpecial: {
    type: DataTypes.BOOLEAN,
    field: 'is_special',
    defaultValue: false,
    comment: 'Chef\'s special or daily special'
  },
  tags: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: [],
    comment: 'Tags like Bestseller, New, Seasonal'
  },
  customizations: {
    type: DataTypes.JSONB,
    defaultValue: [],
    comment: 'Available customizations and add-ons'
  },
  displayOrder: {
    type: DataTypes.INTEGER,
    field: 'display_order',
    defaultValue: 0
  }
}, {
  tableName: 'menu_items',
  timestamps: true,
  underscored: true,
  indexes: [
    {
      fields: ['category_id']
    },
    {
      fields: ['category_id', 'slug'],
      unique: true
    },
    {
      fields: ['is_available']
    },
    {
      fields: ['is_popular']
    },
    {
      fields: ['price']
    }
  ],
  hooks: {
    beforeValidate: (item) => {
      if (item.name && !item.slug) {
        item.slug = item.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '');
      }
    }
  }
});

module.exports = MenuItem;
