const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Room = sequelize.define('Room', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  hotelId: {
    type: DataTypes.UUID,
    field: 'hotel_id',
    allowNull: false
  },
  name: {
    type: DataTypes.STRING(200),
    allowNull: false,
    validate: {
      len: {
        args: [3, 200],
        msg: 'Room name must be between 3 and 200 characters'
      }
    }
  },
  roomType: {
    type: DataTypes.ENUM('single', 'double', 'twin', 'suite', 'deluxe', 'executive', 'presidential', 'family', 'accessible'),
    field: 'room_type',
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT
  },
  capacity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 20
    }
  },
  adults: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1
    }
  },
  children: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  bedType: {
    type: DataTypes.ENUM('single', 'double', 'queen', 'king', 'twin', 'sofa_bed', 'bunk_bed'),
    field: 'bed_type',
    allowNull: false
  },
  bedCount: {
    type: DataTypes.INTEGER,
    field: 'bed_count',
    allowNull: false,
    validate: {
      min: 1
    }
  },
  size: {
    type: DataTypes.DECIMAL(6, 2),
    comment: 'Room size in square meters'
  },
  basePrice: {
    type: DataTypes.DECIMAL(10, 2),
    field: 'base_price',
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
  taxPercentage: {
    type: DataTypes.DECIMAL(5, 2),
    field: 'tax_percentage',
    defaultValue: 0,
    validate: {
      min: 0,
      max: 100
    }
  },
  amenities: {
    type: DataTypes.JSONB,
    defaultValue: [],
    comment: 'Room-specific amenities like AC, TV, WiFi, etc.'
  },
  images: {
    type: DataTypes.JSONB,
    defaultValue: [],
    comment: 'Array of image URLs'
  },
  totalRooms: {
    type: DataTypes.INTEGER,
    field: 'total_rooms',
    allowNull: false,
    validate: {
      min: 1
    },
    comment: 'Total number of rooms of this type'
  },
  availableRooms: {
    type: DataTypes.INTEGER,
    field: 'available_rooms',
    allowNull: false,
    validate: {
      min: 0
    },
    comment: 'Currently available rooms'
  },
  status: {
    type: DataTypes.ENUM('available', 'occupied', 'maintenance', 'inactive'),
    defaultValue: 'available'
  },
  isRefundable: {
    type: DataTypes.BOOLEAN,
    field: 'is_refundable',
    defaultValue: true
  },
  maxOccupancy: {
    type: DataTypes.INTEGER,
    field: 'max_occupancy',
    allowNull: false,
    validate: {
      min: 1
    }
  },
  viewType: {
    type: DataTypes.ENUM('city', 'ocean', 'mountain', 'garden', 'pool', 'street', 'courtyard', 'no_view'),
    field: 'view_type'
  },
  floor: {
    type: DataTypes.INTEGER,
    validate: {
      min: -5,
      max: 200
    }
  },
  smokingAllowed: {
    type: DataTypes.BOOLEAN,
    field: 'smoking_allowed',
    defaultValue: false
  }
}, {
  tableName: 'rooms',
  timestamps: true,
  underscored: true,
  indexes: [
    {
      fields: ['hotel_id']
    },
    {
      fields: ['room_type']
    },
    {
      fields: ['status']
    },
    {
      fields: ['base_price']
    },
    {
      fields: ['capacity']
    },
    {
      fields: ['available_rooms']
    },
    {
      fields: ['hotel_id', 'status']
    },
    {
      fields: ['hotel_id', 'room_type']
    }
  ],
  hooks: {
    beforeCreate: (room) => {
      if (room.availableRooms === undefined) {
        room.availableRooms = room.totalRooms;
      }
    },
    beforeValidate: (room) => {
      if (room.availableRooms > room.totalRooms) {
        throw new Error('Available rooms cannot exceed total rooms');
      }
    }
  }
});

module.exports = Room;
