export class TestData {

  // Random Card Number Generator
  static generateUniqueCardNumber(): string {
  const prefixes = ['4', '5', '3'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)] ?? '4';
  return (prefix + Date.now() + Math.random()).replace('.', '').slice(0, 16);
}
  // Random Name with Time Stamp
  static generateCardHolderName(): string {
    return `Test User ${Date.now()}`;
  }
}
