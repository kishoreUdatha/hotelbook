const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Reservation = sequelize.define('Reservation', {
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
  tableId: {
    type: DataTypes.UUID,
    field: 'table_id',
    allowNull: false
  },
  userId: {
    type: DataTypes.UUID,
    field: 'user_id',
    allowNull: false,
    comment: 'User who made the reservation'
  },
  reservationNumber: {
    type: DataTypes.STRING(20),
    field: 'reservation_number',
    unique: true,
    allowNull: false,
    comment: 'Unique reservation identifier'
  },
  guestName: {
    type: DataTypes.STRING(200),
    field: 'guest_name',
    allowNull: false
  },
  guestEmail: {
    type: DataTypes.STRING(255),
    field: 'guest_email',
    allowNull: false,
    validate: {
      isEmail: true
    }
  },
  guestPhone: {
    type: DataTypes.STRING(20),
    field: 'guest_phone',
    allowNull: false
  },
  numberOfGuests: {
    type: DataTypes.INTEGER,
    field: 'number_of_guests',
    allowNull: false,
    validate: {
      min: 1,
      max: 20
    }
  },
  reservationDate: {
    type: DataTypes.DATEONLY,
    field: 'reservation_date',
    allowNull: false
  },
  reservationTime: {
    type: DataTypes.TIME,
    field: 'reservation_time',
    allowNull: false
  },
  duration: {
    type: DataTypes.INTEGER,
    defaultValue: 120,
    comment: 'Duration in minutes'
  },
  status: {
    type: DataTypes.ENUM('pending', 'confirmed', 'seated', 'completed', 'cancelled', 'no_show'),
    defaultValue: 'pending'
  },
  specialRequests: {
    type: DataTypes.TEXT,
    field: 'special_requests'
  },
  occasion: {
    type: DataTypes.STRING(100),
    comment: 'Birthday, Anniversary, Business, etc.'
  },
  seatingPreference: {
    type: DataTypes.ENUM('indoor', 'outdoor', 'window', 'quiet', 'no_preference'),
    field: 'seating_preference',
    defaultValue: 'no_preference'
  },
  isHighChairNeeded: {
    type: DataTypes.BOOLEAN,
    field: 'is_high_chair_needed',
    defaultValue: false
  },
  isWheelchairAccessible: {
    type: DataTypes.BOOLEAN,
    field: 'is_wheelchair_accessible',
    defaultValue: false
  },
  depositAmount: {
    type: DataTypes.DECIMAL(10, 2),
    field: 'deposit_amount',
    defaultValue: 0,
    comment: 'Deposit paid for reservation'
  },
  depositPaid: {
    type: DataTypes.BOOLEAN,
    field: 'deposit_paid',
    defaultValue: false
  },
  cancellationReason: {
    type: DataTypes.TEXT,
    field: 'cancellation_reason'
  },
  cancelledAt: {
    type: DataTypes.DATE,
    field: 'cancelled_at'
  },
  confirmedAt: {
    type: DataTypes.DATE,
    field: 'confirmed_at'
  },
  seatedAt: {
    type: DataTypes.DATE,
    field: 'seated_at'
  },
  completedAt: {
    type: DataTypes.DATE,
    field: 'completed_at'
  },
  reminderSent: {
    type: DataTypes.BOOLEAN,
    field: 'reminder_sent',
    defaultValue: false
  },
  notes: {
    type: DataTypes.TEXT,
    comment: 'Internal notes from restaurant staff'
  }
}, {
  tableName: 'reservations',
  timestamps: true,
  underscored: true,
  indexes: [
    {
      fields: ['reservation_number'],
      unique: true
    },
    {
      fields: ['restaurant_id']
    },
    {
      fields: ['table_id']
    },
    {
      fields: ['user_id']
    },
    {
      fields: ['status']
    },
    {
      fields: ['reservation_date']
    },
    {
      fields: ['restaurant_id', 'reservation_date', 'reservation_time']
    },
    {
      fields: ['guest_email']
    }
  ],
  hooks: {
    beforeCreate: (reservation) => {
      if (!reservation.reservationNumber) {
        const timestamp = Date.now().toString(36).toUpperCase();
        const random = Math.random().toString(36).substring(2, 6).toUpperCase();
        reservation.reservationNumber = `RSV${timestamp}${random}`;
      }
    }
  }
});

module.exports = Reservation;
