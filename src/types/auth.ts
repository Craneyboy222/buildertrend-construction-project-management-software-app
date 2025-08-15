/* Authentication types */

/**
 * Payload required for user login.
 */
export interface LoginPayload {
  email: string;
  password: string;
}

/**
 * Response format for successful login.
 */
export interface LoginResponse {
  token: string;
  user: User;
}

/**
 * Payload required for user registration.
 */
export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

/**
 * Response format for successful registration.
 */
export interface RegisterResponse {
  token: string;
  user: User;
}