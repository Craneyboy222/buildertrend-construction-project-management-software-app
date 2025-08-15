import { body, param } from 'express-validator';

export const projectValidationRules = [
  body('name').isString().notEmpty(),
  body('description').isString().optional(),
  body('start_date').isISO8601().toDate(),
  body('end_date').isISO8601().toDate().optional(),
  body('budget').isFloat({ gt: 0 }).optional()
];

export const userValidationRules = [
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
];