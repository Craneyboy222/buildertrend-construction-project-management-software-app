/* Event configuration */

export const EVENT_CONFIG = {
  logging: {
    level: 'info', // Options: 'error', 'warn', 'info', 'debug'
    logFile: '/var/log/enterprise-app/events.log', // File path for logging events
  },
  security: {
    enableXSSProtection: true, // Enable XSS protection
    enableCSRFProtection: true, // Enable CSRF protection
    contentSecurityPolicy: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; object-src 'none';"
  },
  errorHandling: {
    captureUnhandledRejections: true, // Capture unhandled promise rejections
    captureUncaughtExceptions: true // Capture uncaught exceptions
  }
};
