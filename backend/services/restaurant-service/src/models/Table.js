const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Table = sequelize.define('Table', {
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
  tableNumber: {
    type: DataTypes.STRING(20),
    field: 'table_number',
    allowNull: false,
    comment: 'Table identifier (e.g., A1, B2, 101)'
  },
  capacity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 20
    },
    comment: 'Maximum number of guests'
  },
  minCapacity: {
    type: DataTypes.INTEGER,
    field: 'min_capacity',
    validate: {
      min: 1
    },
    comment: 'Minimum number of guests (optional)'
  },
  location: {
    type: DataTypes.ENUM('indoor', 'outdoor', 'patio', 'balcony', 'rooftop', 'private_room', 'bar'),
    defaultValue: 'indoor'
  },
  floor: {
    type: DataTypes.INTEGER,
    validate: {
      min: -5,
      max: 200
    }
  },
  shape: {
    type: DataTypes.ENUM('square', 'round', 'rectangular', 'oval', 'booth'),
    defaultValue: 'square'
  },
  isAccessible: {
    type: DataTypes.BOOLEAN,
    field: 'is_accessible',
    defaultValue: true,
    comment: 'Wheelchair accessible'
  },
  isSmokingAllowed: {
    type: DataTypes.BOOLEAN,
    field: 'is_smoking_allowed',
    defaultValue: false
  },
  hasWindowView: {
    type: DataTypes.BOOLEAN,
    field: 'has_window_view',
    defaultValue: false
  },
  isPrivate: {
    type: DataTypes.BOOLEAN,
    field: 'is_private',
    defaultValue: false,
    comment: 'Private dining room'
  },
  features: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: [],
    comment: 'Special features like Power outlet, High chair available, etc.'
  },
  status: {
    type: DataTypes.ENUM('available', 'occupied', 'reserved', 'maintenance', 'inactive'),
    defaultValue: 'available'
  },
  notes: {
    type: DataTypes.TEXT,
    comment: 'Internal notes about the table'
  }
}, {
  tableName: 'tables',
  timestamps: true,
  underscored: true,
  indexes: [
    {
      fields: ['restaurant_id']
    },
    {
      fields: ['restaurant_id', 'table_number'],
      unique: true
    },
    {
      fields: ['status']
    },
    {
      fields: ['capacity']
    },
    {
      fields: ['location']
    }
  ],
  hooks: {
    beforeValidate: (table) => {
      if (table.minCapacity === undefined || table.minCapacity === null) {
        table.minCapacity = 1;
      }
      if (table.minCapacity > table.capacity) {
        throw new Error('Minimum capacity cannot be greater than maximum capacity');
      }
    }
  }
});

module.exports = Table;
