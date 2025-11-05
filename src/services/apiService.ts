
import { AppError } from '../utils/errorHandler';

type RawProduct = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  discountPercentage?: number;
};

const LIMIT = 30;
const FIELDS = [
  'id',
  'title',
  'description',
  'price',
  'category',
  'rating',
  'discountPercentage'
] as const;

export async function fetchProducts(limit: number = LIMIT): Promise<RawProduct[]> {
  const selectParam = encodeURIComponent(FIELDS.join(','));
  const url = `https://dummyjson.com/products?limit=${limit}&select=${selectParam}`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new AppError('Failed to fetch products', res.status);
    const data = (await res.json()) as { products: RawProduct[] };
    return data.products;
  } catch (err) {
    
    throw err;
  }
}