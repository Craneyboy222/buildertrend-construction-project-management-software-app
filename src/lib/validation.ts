import Joi from 'joi';

const schemas: { [key: string]: Joi.ObjectSchema } = {
  Users: Joi.object({
    id: Joi.number().optional(),
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().required(),
    role: Joi.string().valid('admin', 'user').required(),
  }),
  Projects: Joi.object({
    id: Joi.number().optional(),
    name: Joi.string().required(),
    description: Joi.string().optional(),
    start_date: Joi.date().required(),
    end_date: Joi.date().required(),
    budget: Joi.number().required(),
    status: Joi.string().valid('planned', 'active', 'completed').required(),
  }),
  // More schemas for other tables...
};

export const validateData = (table: string, data: any): void => {
  const schema = schemas[table];
  if (!schema) {
    throw new Error(`No validation schema for table: ${table}`);
  }

  const { error } = schema.validate(data);
  if (error) {
    throw new ValidationError(error.details[0].message);
  }
};

export class ValidationError extends Error {}