const Joi = require('joi');

exports.createAmenitySchema = Joi.object({
  name: Joi.string()
    .min(2)
    .max(100)
    .required()
    .messages({
      'string.empty': 'Amenity name is required',
      'string.min': 'Amenity name must be at least 2 characters long',
      'string.max': 'Amenity name cannot exceed 100 characters'
    }),

  icon: Joi.string()
    .max(100)
    .optional(),

  category: Joi.string()
    .valid(
      'general',
      'internet',
      'parking',
      'food_drink',
      'services',
      'entertainment',
      'family',
      'accessibility',
      'safety_security',
      'business',
      'wellness',
      'outdoor'
    )
    .default('general')
    .messages({
      'any.only': 'Invalid amenity category'
    }),

  description: Joi.string()
    .optional(),

  isPopular: Joi.boolean()
    .default(false),

  sortOrder: Joi.number()
    .integer()
    .default(0)
});

exports.updateAmenitySchema = Joi.object({
  name: Joi.string()
    .min(2)
    .max(100)
    .optional(),

  icon: Joi.string()
    .max(100)
    .optional(),

  category: Joi.string()
    .valid(
      'general',
      'internet',
      'parking',
      'food_drink',
      'services',
      'entertainment',
      'family',
      'accessibility',
      'safety_security',
      'business',
      'wellness',
      'outdoor'
    )
    .optional(),

  description: Joi.string()
    .optional(),

  isPopular: Joi.boolean()
    .optional(),

  sortOrder: Joi.number()
    .integer()
    .optional(),

  status: Joi.string()
    .valid('active', 'inactive')
    .optional()
}).min(1);
