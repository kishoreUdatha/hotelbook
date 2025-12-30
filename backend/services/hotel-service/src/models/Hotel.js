const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Hotel = sequelize.define('Hotel', {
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
        msg: 'Hotel name must be between 3 and 200 characters'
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
  starRating: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'star_rating',
    validate: {
      min: 1,
      max: 5
    }
  },
  userRating: {
    type: DataTypes.DECIMAL(3, 2),
    field: 'user_rating',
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
  priceRange: {
    type: DataTypes.ENUM('$', '$$', '$$$', '$$$$'),
    field: 'price_range',
    allowNull: false
  },
  checkInTime: {
    type: DataTypes.TIME,
    field: 'check_in_time',
    defaultValue: '14:00:00'
  },
  checkOutTime: {
    type: DataTypes.TIME,
    field: 'check_out_time',
    defaultValue: '11:00:00'
  },
  cancellationPolicy: {
    type: DataTypes.TEXT,
    field: 'cancellation_policy'
  },
  totalRooms: {
    type: DataTypes.INTEGER,
    field: 'total_rooms',
    allowNull: false,
    validate: {
      min: 1
    }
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
  images: {
    type: DataTypes.JSONB,
    defaultValue: []
  },
  policies: {
    type: DataTypes.JSONB,
    defaultValue: {}
  },
  contactInfo: {
    type: DataTypes.JSONB,
    field: 'contact_info',
    defaultValue: {}
  },
  ownerId: {
    type: DataTypes.UUID,
    field: 'owner_id',
    allowNull: false
  },
  addressId: {
    type: DataTypes.UUID,
    field: 'address_id',
    allowNull: false
  }
}, {
  tableName: 'hotels',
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
      fields: ['star_rating']
    },
    {
      fields: ['user_rating']
    },
    {
      fields: ['is_featured']
    },
    {
      fields: ['owner_id']
    },
    {
      fields: ['address_id']
    },
    {
      fields: ['created_at']
    },
    {
      name: 'hotel_search_idx',
      fields: ['name', 'slug'],
      using: 'gin',
      operator: 'gin_trgm_ops'
    }
  ],
  hooks: {
    beforeValidate: (hotel) => {
      if (hotel.name && !hotel.slug) {
        hotel.slug = hotel.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '');
      }
    }
  }
});

module.exports = Hotel;
