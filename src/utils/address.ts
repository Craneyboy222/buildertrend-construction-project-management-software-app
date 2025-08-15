/* Address utilities */
export function formatAddress(address: { street: string; city: string; state: string; zip: string; country: string }): string {
  return `${address.street}, ${address.city}, ${address.state} ${address.zip}, ${address.country}`;
}