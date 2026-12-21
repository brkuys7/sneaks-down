export function calculateDiscountRate(oldPrice: number, currentPrice: number): number {
  if (oldPrice <= 0 || currentPrice >= oldPrice) return 0;
  return Math.round(((oldPrice - currentPrice) / oldPrice) * 100);
}
