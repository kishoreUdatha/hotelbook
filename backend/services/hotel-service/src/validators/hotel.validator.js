const Joi = require('joi');

exports.createHotelSchema = Joi.object({
  name: Joi.string()
    .min(3)
    .max(200)
    .required()
    .messages({
      'string.empty': 'Hotel name is required',
      'string.min': 'Hotel name must be at least 3 characters long',
      'string.max': 'Hotel name cannot exceed 200 characters'
    }),

  description: Joi.string()
    .min(50)
    .required()
    .messages({
      'string.empty': 'Description is required',
      'string.min': 'Description must be at least 50 characters long'
    }),

  shortDescription: Joi.string()
    .max(500)
    .optional(),

  starRating: Joi.number()
    .integer()
    .min(1)
    .max(5)
    .required()
    .messages({
      'number.base': 'Star rating must be a number',
      'number.min': 'Star rating must be between 1 and 5',
      'number.max': 'Star rating must be between 1 and 5'
    }),

  priceRange: Joi.string()
    .valid('$', '$$', '$$$', '$$$$')
    .required()
    .messages({
      'any.only': 'Price range must be $, $$, $$$, or $$$$'
    }),

  checkInTime: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/)
    .optional()
    .messages({
      'string.pattern.base': 'Check-in time must be in HH:MM:SS format'
    }),

  checkOutTime: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/)
    .optional()
    .messages({
      'string.pattern.base': 'Check-out time must be in HH:MM:SS format'
    }),

  cancellationPolicy: Joi.string()
    .optional(),

  totalRooms: Joi.number()
    .integer()
    .min(1)
    .required()
    .messages({
      'number.base': 'Total rooms must be a number',
      'number.min': 'Hotel must have at least 1 room'
    }),

  images: Joi.array()
    .items(Joi.string().uri())
    .optional(),

  policies: Joi.object()
    .optional(),

  contactInfo: Joi.object({
    phone: Joi.string().optional(),
    email: Joi.string().email().optional(),
    website: Joi.string().uri().optional()
  }).optional(),

  address: Joi.object({
    street: Joi.string().required(),
    city: Joi.string().min(2).max(100).required(),
    state: Joi.string().optional(),
    country: Joi.string().required(),
    postalCode: Joi.string().optional(),
    latitude: Joi.number().min(-90).max(90).optional(),
    longitude: Joi.number().min(-180).max(180).optional()
  }).required(),

  amenities: Joi.array()
    .items(Joi.string().uuid())
    .optional()
});

exports.updateHotelSchema = Joi.object({
  name: Joi.string()
    .min(3)
    .max(200)
    .optional(),

  description: Joi.string()
    .min(50)
    .optional(),

  shortDescription: Joi.string()
    .max(500)
    .optional(),

  starRating: Joi.number()
    .integer()
    .min(1)
    .max(5)
    .optional(),

  priceRange: Joi.string()
    .valid('$', '$$', '$$$', '$$$$')
    .optional(),

  checkInTime: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/)
    .optional(),

  checkOutTime: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/)
    .optional(),

  cancellationPolicy: Joi.string()
    .optional(),

  totalRooms: Joi.number()
    .integer()
    .min(1)
    .optional(),

  status: Joi.string()
    .valid('active', 'inactive', 'pending', 'suspended')
    .optional(),

  isFeatured: Joi.boolean()
    .optional(),

  images: Joi.array()
    .items(Joi.string().uri())
    .optional(),

  policies: Joi.object()
    .optional(),

  contactInfo: Joi.object({
    phone: Joi.string().optional(),
    email: Joi.string().email().optional(),
    website: Joi.string().uri().optional()
  }).optional()
}).min(1);

exports.searchHotelsSchema = Joi.object({
  city: Joi.string().optional(),
  country: Joi.string().optional(),
  starRating: Joi.number().integer().min(1).max(5).optional(),
  priceRange: Joi.string().valid('$', '$$', '$$$', '$$$$').optional(),
  minPrice: Joi.number().min(0).optional(),
  maxPrice: Joi.number().min(0).optional(),
  amenities: Joi.alternatives().try(
    Joi.string(),
    Joi.array().items(Joi.string())
  ).optional(),
  checkIn: Joi.date().iso().optional(),
  checkOut: Joi.date().iso().greater(Joi.ref('checkIn')).optional(),
  guests: Joi.number().integer().min(1).optional(),
  rooms: Joi.number().integer().min(1).optional(),
  sort: Joi.string().valid('price_asc', 'price_desc', 'rating_desc', 'name_asc', 'name_desc').optional(),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10)
});
