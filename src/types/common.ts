/* Common types */

/**
 * Pagination information for API responses.
 */
export interface Pagination {
  total: number;
  page: number;
  pageSize: number;
}

/**
 * Generic type for a dictionary structure.
 */
export interface Dictionary<T> {
  [key: string]: T;
}