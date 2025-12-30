const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Amenity = sequelize.define('Amenity', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
    validate: {
      len: {
        args: [2, 100],
        msg: 'Amenity name must be between 2 and 100 characters'
      }
    }
  },
  slug: {
    type: DataTypes.STRING(120),
    allowNull: false,
    unique: true
  },
  icon: {
    type: DataTypes.STRING(100),
    comment: 'Icon class or emoji for the amenity'
  },
  category: {
    type: DataTypes.ENUM(
      'general',
      'internet',
      'parking',
      'food_drink',
      'services',
      'entertainment',
      'family',
      'accessibility',
      'safety_security',
      'business',
      'wellness',
      'outdoor'
    ),
    allowNull: false,
    defaultValue: 'general'
  },
  description: {
    type: DataTypes.TEXT
  },
  isPopular: {
    type: DataTypes.BOOLEAN,
    field: 'is_popular',
    defaultValue: false,
    comment: 'Frequently searched or important amenity'
  },
  sortOrder: {
    type: DataTypes.INTEGER,
    field: 'sort_order',
    defaultValue: 0,
    comment: 'Display order in lists'
  },
  status: {
    type: DataTypes.ENUM('active', 'inactive'),
    defaultValue: 'active'
  }
}, {
  tableName: 'amenities',
  timestamps: true,
  underscored: true,
  indexes: [
    {
      fields: ['slug'],
      unique: true
    },
    {
      fields: ['category']
    },
    {
      fields: ['is_popular']
    },
    {
      fields: ['status']
    },
    {
      fields: ['sort_order']
    }
  ],
  hooks: {
    beforeValidate: (amenity) => {
      if (amenity.name && !amenity.slug) {
        amenity.slug = amenity.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '');
      }
    }
  }
});

module.exports = Amenity;
