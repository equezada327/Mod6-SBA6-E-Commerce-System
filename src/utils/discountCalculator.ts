
export function calculateDiscount(price: number, discountPercentage: number): number {
  if (!discountPercentage || discountPercentage <= 0) return 0;
  return Number((price * (discountPercentage / 100)).toFixed(2));
}