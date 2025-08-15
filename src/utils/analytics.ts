/* Analytics utilities */
import { Analytics } from 'analytics-node';

const analytics = new Analytics('YOUR_WRITE_KEY');

export function trackEvent(event: string, properties: object, userId?: string): void {
  try {
    analytics.track({
      userId: userId || 'anonymous',
      event,
      properties
    });
  } catch (error) {
    console.error('Error tracking event:', error);
  }
}