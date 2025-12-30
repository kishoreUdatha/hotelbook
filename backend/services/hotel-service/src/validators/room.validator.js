const Joi = require('joi');

exports.createRoomSchema = Joi.object({
  name: Joi.string()
    .min(3)
    .max(200)
    .required()
    .messages({
      'string.empty': 'Room name is required',
      'string.min': 'Room name must be at least 3 characters long'
    }),

  roomType: Joi.string()
    .valid('single', 'double', 'twin', 'suite', 'deluxe', 'executive', 'presidential', 'family', 'accessible')
    .required()
    .messages({
      'any.only': 'Invalid room type'
    }),

  description: Joi.string()
    .optional(),

  capacity: Joi.number()
    .integer()
    .min(1)
    .max(20)
    .required(),

  adults: Joi.number()
    .integer()
    .min(1)
    .required(),

  children: Joi.number()
    .integer()
    .min(0)
    .default(0),

  bedType: Joi.string()
    .valid('single', 'double', 'queen', 'king', 'twin', 'sofa_bed', 'bunk_bed')
    .required(),

  bedCount: Joi.number()
    .integer()
    .min(1)
    .required(),

  size: Joi.number()
    .positive()
    .optional()
    .messages({
      'number.positive': 'Room size must be a positive number'
    }),

  basePrice: Joi.number()
    .positive()
    .required()
    .messages({
      'number.positive': 'Base price must be greater than 0'
    }),

  currency: Joi.string()
    .length(3)
    .uppercase()
    .default('USD'),

  discountedPrice: Joi.number()
    .positive()
    .less(Joi.ref('basePrice'))
    .optional()
    .messages({
      'number.less': 'Discounted price must be less than base price'
    }),

  taxPercentage: Joi.number()
    .min(0)
    .max(100)
    .default(0),

  amenities: Joi.array()
    .items(Joi.string())
    .optional(),

  images: Joi.array()
    .items(Joi.string().uri())
    .optional(),

  totalRooms: Joi.number()
    .integer()
    .min(1)
    .required(),

  isRefundable: Joi.boolean()
    .default(true),

  maxOccupancy: Joi.number()
    .integer()
    .min(1)
    .required(),

  viewType: Joi.string()
    .valid('city', 'ocean', 'mountain', 'garden', 'pool', 'street', 'courtyard', 'no_view')
    .optional(),

  floor: Joi.number()
    .integer()
    .min(-5)
    .max(200)
    .optional(),

  smokingAllowed: Joi.boolean()
    .default(false)
});

exports.updateRoomSchema = Joi.object({
  name: Joi.string()
    .min(3)
    .max(200)
    .optional(),

  roomType: Joi.string()
    .valid('single', 'double', 'twin', 'suite', 'deluxe', 'executive', 'presidential', 'family', 'accessible')
    .optional(),

  description: Joi.string()
    .optional(),

  capacity: Joi.number()
    .integer()
    .min(1)
    .max(20)
    .optional(),

  adults: Joi.number()
    .integer()
    .min(1)
    .optional(),

  children: Joi.number()
    .integer()
    .min(0)
    .optional(),

  bedType: Joi.string()
    .valid('single', 'double', 'queen', 'king', 'twin', 'sofa_bed', 'bunk_bed')
    .optional(),

  bedCount: Joi.number()
    .integer()
    .min(1)
    .optional(),

  size: Joi.number()
    .positive()
    .optional(),

  basePrice: Joi.number()
    .positive()
    .optional(),

  currency: Joi.string()
    .length(3)
    .uppercase()
    .optional(),

  discountedPrice: Joi.number()
    .positive()
    .optional(),

  taxPercentage: Joi.number()
    .min(0)
    .max(100)
    .optional(),

  amenities: Joi.array()
    .items(Joi.string())
    .optional(),

  images: Joi.array()
    .items(Joi.string().uri())
    .optional(),

  totalRooms: Joi.number()
    .integer()
    .min(1)
    .optional(),

  availableRooms: Joi.number()
    .integer()
    .min(0)
    .optional(),

  status: Joi.string()
    .valid('available', 'occupied', 'maintenance', 'inactive')
    .optional(),

  isRefundable: Joi.boolean()
    .optional(),

  maxOccupancy: Joi.number()
    .integer()
    .min(1)
    .optional(),

  viewType: Joi.string()
    .valid('city', 'ocean', 'mountain', 'garden', 'pool', 'street', 'courtyard', 'no_view')
    .optional(),

  floor: Joi.number()
    .integer()
    .min(-5)
    .max(200)
    .optional(),

  smokingAllowed: Joi.boolean()
    .optional()
}).min(1);

exports.searchRoomsSchema = Joi.object({
  hotelId: Joi.string().uuid().optional(),
  roomType: Joi.string()
    .valid('single', 'double', 'twin', 'suite', 'deluxe', 'executive', 'presidential', 'family', 'accessible')
    .optional(),
  minPrice: Joi.number().min(0).optional(),
  maxPrice: Joi.number().min(0).optional(),
  capacity: Joi.number().integer().min(1).optional(),
  checkIn: Joi.date().iso().optional(),
  checkOut: Joi.date().iso().greater(Joi.ref('checkIn')).optional(),
  status: Joi.string().valid('available', 'occupied', 'maintenance', 'inactive').optional(),
  viewType: Joi.string()
    .valid('city', 'ocean', 'mountain', 'garden', 'pool', 'street', 'courtyard', 'no_view')
    .optional(),
  smokingAllowed: Joi.boolean().optional(),
  sort: Joi.string().valid('price_asc', 'price_desc', 'capacity_asc', 'capacity_desc').optional(),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10)
});
