// Default 4.75%; groceries: 3%

export function calculateTax(price: number, category: string): number {
  const rate = category.toLowerCase() === 'groceries' ? 3 : 4.75;
  return Number((price * (rate / 100)).toFixed(2));
}