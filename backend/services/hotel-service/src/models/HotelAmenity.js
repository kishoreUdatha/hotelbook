const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const HotelAmenity = sequelize.define('HotelAmenity', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  hotelId: {
    type: DataTypes.UUID,
    field: 'hotel_id',
    allowNull: false,
    references: {
      model: 'hotels',
      key: 'id'
    },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
  },
  amenityId: {
    type: DataTypes.UUID,
    field: 'amenity_id',
    allowNull: false,
    references: {
      model: 'amenities',
      key: 'id'
    },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
  },
  isFree: {
    type: DataTypes.BOOLEAN,
    field: 'is_free',
    defaultValue: true,
    comment: 'Whether the amenity is free or paid'
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    validate: {
      min: 0
    },
    comment: 'Price if the amenity is paid'
  },
  availability: {
    type: DataTypes.ENUM('24/7', 'limited', 'on_request'),
    defaultValue: '24/7'
  },
  notes: {
    type: DataTypes.TEXT,
    comment: 'Additional information about the amenity at this hotel'
  }
}, {
  tableName: 'hotel_amenities',
  timestamps: true,
  underscored: true,
  indexes: [
    {
      fields: ['hotel_id', 'amenity_id'],
      unique: true
    },
    {
      fields: ['hotel_id']
    },
    {
      fields: ['amenity_id']
    }
  ]
});

module.exports = HotelAmenity;
