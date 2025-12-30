const { sequelize } = require('../config/database');
const Restaurant = require('./Restaurant');
const Table = require('./Table');
const MenuItem = require('./MenuItem');
const MenuCategory = require('./MenuCategory');
const Reservation = require('./Reservation');
const OperatingHours = require('./OperatingHours');

// Define associations

// Restaurant has many Tables
Restaurant.hasMany(Table, { foreignKey: 'restaurantId', as: 'tables' });
Table.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

// Restaurant has many MenuCategories
Restaurant.hasMany(MenuCategory, { foreignKey: 'restaurantId', as: 'menuCategories' });
MenuCategory.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

// MenuCategory has many MenuItems
MenuCategory.hasMany(MenuItem, { foreignKey: 'categoryId', as: 'items' });
MenuItem.belongsTo(MenuCategory, { foreignKey: 'categoryId', as: 'category' });

// Restaurant has many Reservations
Restaurant.hasMany(Reservation, { foreignKey: 'restaurantId', as: 'reservations' });
Reservation.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

// Table has many Reservations
Table.hasMany(Reservation, { foreignKey: 'tableId', as: 'reservations' });
Reservation.belongsTo(Table, { foreignKey: 'tableId', as: 'table' });

// Restaurant has many OperatingHours
Restaurant.hasMany(OperatingHours, { foreignKey: 'restaurantId', as: 'operatingHours' });
OperatingHours.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

module.exports = {
  sequelize,
  Restaurant,
  Table,
  MenuItem,
  MenuCategory,
  Reservation,
  OperatingHours
};
