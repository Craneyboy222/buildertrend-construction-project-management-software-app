/* Connection pool configuration */

export const CONNECTION_POOL_CONFIG = {
  max: 20, // Maximum number of connections in the pool
  min: 5, // Minimum number of connections in the pool
  idleTimeoutMillis: 30000, // Time in milliseconds before an idle connection is closed
  connectionTimeoutMillis: 10000 // Time in milliseconds to wait for a connection to be established
};
