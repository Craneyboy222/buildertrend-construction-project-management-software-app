/* API types */

/**
 * Describes the API response structure.
 */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: ApiError;
}

/**
 * Represents an error returned by the API.
 */
export interface ApiError {
  code: string;
  message: string;
}