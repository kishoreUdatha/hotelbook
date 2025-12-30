const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Restaurant = sequelize.define('Restaurant', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING(200),
    allowNull: false,
    validate: {
      len: {
        args: [3, 200],
        msg: 'Restaurant name must be between 3 and 200 characters'
      }
    }
  },
  slug: {
    type: DataTypes.STRING(250),
    allowNull: false,
    unique: true,
    validate: {
      is: {
        args: /^[a-z0-9-]+$/,
        msg: 'Slug must contain only lowercase letters, numbers, and hyphens'
      }
    }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  shortDescription: {
    type: DataTypes.STRING(500),
    field: 'short_description'
  },
  cuisineType: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    field: 'cuisine_type',
    defaultValue: [],
    comment: 'Array of cuisine types: Italian, Chinese, Mexican, etc.'
  },
  priceRange: {
    type: DataTypes.ENUM('$', '$$', '$$$', '$$$$'),
    field: 'price_range',
    allowNull: false
  },
  rating: {
    type: DataTypes.DECIMAL(3, 2),
    defaultValue: 0,
    validate: {
      min: 0,
      max: 5
    }
  },
  reviewCount: {
    type: DataTypes.INTEGER,
    field: 'review_count',
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  capacity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1
    },
    comment: 'Total seating capacity'
  },
  phoneNumber: {
    type: DataTypes.STRING(20),
    field: 'phone_number'
  },
  email: {
    type: DataTypes.STRING(255),
    validate: {
      isEmail: true
    }
  },
  website: {
    type: DataTypes.STRING(255),
    validate: {
      isUrl: true
    }
  },
  address: {
    type: DataTypes.JSONB,
    allowNull: false,
    comment: 'Address object with street, city, state, country, postal code, lat, lng'
  },
  images: {
    type: DataTypes.JSONB,
    defaultValue: [],
    comment: 'Array of image URLs'
  },
  amenities: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: [],
    comment: 'Amenities like WiFi, Parking, Outdoor seating, etc.'
  },
  diningOptions: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    field: 'dining_options',
    defaultValue: [],
    comment: 'Dine-in, Takeout, Delivery, etc.'
  },
  dresscode: {
    type: DataTypes.ENUM('casual', 'smart_casual', 'business_casual', 'formal'),
    defaultValue: 'casual',
    field: 'dress_code'
  },
  specialFeatures: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    field: 'special_features',
    defaultValue: [],
    comment: 'Live music, Private dining, Chef\'s table, etc.'
  },
  paymentMethods: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    field: 'payment_methods',
    defaultValue: ['cash', 'credit_card', 'debit_card'],
    comment: 'Accepted payment methods'
  },
  reservationPolicy: {
    type: DataTypes.TEXT,
    field: 'reservation_policy'
  },
  cancellationPolicy: {
    type: DataTypes.TEXT,
    field: 'cancellation_policy'
  },
  status: {
    type: DataTypes.ENUM('active', 'inactive', 'pending', 'suspended'),
    defaultValue: 'pending'
  },
  isFeatured: {
    type: DataTypes.BOOLEAN,
    field: 'is_featured',
    defaultValue: false
  },
  acceptsReservations: {
    type: DataTypes.BOOLEAN,
    field: 'accepts_reservations',
    defaultValue: true
  },
  ownerId: {
    type: DataTypes.UUID,
    field: 'owner_id',
    allowNull: false,
    comment: 'Reference to user who owns the restaurant'
  }
}, {
  tableName: 'restaurants',
  timestamps: true,
  underscored: true,
  indexes: [
    {
      fields: ['slug'],
      unique: true
    },
    {
      fields: ['status']
    },
    {
      fields: ['rating']
    },
    {
      fields: ['is_featured']
    },
    {
      fields: ['owner_id']
    },
    {
      fields: ['cuisine_type'],
      using: 'gin'
    },
    {
      name: 'restaurant_search_idx',
      fields: ['name', 'slug'],
      using: 'gin',
      operator: 'gin_trgm_ops'
    }
  ],
  hooks: {
    beforeValidate: (restaurant) => {
      if (restaurant.name && !restaurant.slug) {
        restaurant.slug = restaurant.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '');
      }
    }
  }
});

module.exports = Restaurant;
