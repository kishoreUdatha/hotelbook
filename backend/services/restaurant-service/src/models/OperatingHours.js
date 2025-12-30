const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const OperatingHours = sequelize.define('OperatingHours', {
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
  dayOfWeek: {
    type: DataTypes.ENUM('monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'),
    field: 'day_of_week',
    allowNull: false
  },
  openTime: {
    type: DataTypes.TIME,
    field: 'open_time',
    allowNull: false
  },
  closeTime: {
    type: DataTypes.TIME,
    field: 'close_time',
    allowNull: false
  },
  isClosed: {
    type: DataTypes.BOOLEAN,
    field: 'is_closed',
    defaultValue: false,
    comment: 'Restaurant is closed on this day'
  },
  specialHours: {
    type: DataTypes.BOOLEAN,
    field: 'special_hours',
    defaultValue: false,
    comment: 'Indicates special hours for holidays, events, etc.'
  },
  notes: {
    type: DataTypes.STRING(255),
    comment: 'Additional notes about operating hours'
  }
}, {
  tableName: 'operating_hours',
  timestamps: true,
  underscored: true,
  indexes: [
    {
      fields: ['restaurant_id']
    },
    {
      fields: ['restaurant_id', 'day_of_week'],
      unique: true
    },
    {
      fields: ['day_of_week']
    }
  ],
  hooks: {
    beforeValidate: (hours) => {
      if (hours.isClosed) {
        hours.openTime = '00:00:00';
        hours.closeTime = '00:00:00';
      }
    }
  }
});

module.exports = OperatingHours;
