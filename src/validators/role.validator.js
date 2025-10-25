const Joi = require('joi');

const createRole = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  description: Joi.string().optional()
});

const updateRole = Joi.object({
  name: Joi.string().min(2).max(50).optional(),
  description: Joi.string().optional()
});

module.exports = { createRole, updateRole };
