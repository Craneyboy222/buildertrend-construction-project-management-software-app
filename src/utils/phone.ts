/* Phone utilities */
import phone from 'phone';

export function formatPhoneNumber(phoneNumber: string, country: string = 'US'): string {
  const [formattedNumber] = phone(phoneNumber, { country });
  if (!formattedNumber) {
    throw new Error('Invalid phone number');
  }
  return formattedNumber;
}