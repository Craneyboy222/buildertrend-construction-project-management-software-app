/* Error types */

/**
 * Represents a standard error structure.
 */
export interface StandardError {
  code: string;
  message: string;
  details?: string;
}

/**
 * Error thrown when a resource is not found.
 */
export class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}

/**
 * Error thrown when access is unauthorized.
 */
export class UnauthorizedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'UnauthorizedError';
  }
}

/**
 * Error thrown for validation failures.
 */
export class ValidationError extends Error {
  constructor(public errors: ValidationErrors) {
    super('Validation Error');
    this.name = 'ValidationError';
  }
}