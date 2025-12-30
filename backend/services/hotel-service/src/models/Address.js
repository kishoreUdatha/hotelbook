const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Address = sequelize.define('Address', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  street: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  city: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      len: {
        args: [2, 100],
        msg: 'City name must be between 2 and 100 characters'
      }
    }
  },
  state: {
    type: DataTypes.STRING(100)
  },
  country: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  postalCode: {
    type: DataTypes.STRING(20),
    field: 'postal_code'
  },
  latitude: {
    type: DataTypes.DECIMAL(10, 8),
    validate: {
      min: -90,
      max: 90
    }
  },
  longitude: {
    type: DataTypes.DECIMAL(11, 8),
    validate: {
      min: -180,
      max: 180
    }
  }
}, {
  tableName: 'addresses',
  timestamps: true,
  underscored: true,
  indexes: [
    {
      fields: ['city']
    },
    {
      fields: ['country']
    },
    {
      fields: ['latitude', 'longitude']
    }
  ]
});

module.exports = Address;
