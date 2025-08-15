/* Validation types */

/**
 * Describes the structure of a field validation error.
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Response format for validation errors.
 */
export interface ValidationErrors {
  errors: ValidationError[];
}