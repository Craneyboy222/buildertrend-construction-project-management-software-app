import Stripe from 'stripe';
import { logError } from '../utils/logger';

/* Payment service with Stripe integration */
class PaymentService {
  private stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: '2020-08-27',
  });

  async createCharge(amount: number, currency: string, source: string) {
    try {
      const charge = await this.stripe.charges.create({
        amount,
        currency,
        source,
      });
      return charge;
    } catch (error) {
      logError('PaymentService - createCharge', error);
      throw error;
    }
  }
}

export default new PaymentService();