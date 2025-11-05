

export type ProductInit = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  discountPercentage?: number; // DummyJSON provides this; default to 0 if missing
};

export class Product {
  // readonly 
  readonly id: number;
  readonly title: string;
  readonly description: string;
  readonly price: number;
  readonly category: string;
  readonly rating: number;
  readonly discountPercentage: number;

  constructor(data: ProductInit) {
    this.id = data.id;
    this.title = data.title;
    this.description = data.description;
    this.price = data.price;
    this.category = data.category;
    this.rating = data.rating;
    this.discountPercentage = data.discountPercentage ?? 0;
  }

  
  displayDetails(): string {
    return `${this.title} — $${this.price.toFixed(2)} | Category: ${this.category} | Rating: ${this.rating}`;
  }

  // Returns the dollar amount OFF (not the final price)
  getPriceWithDiscount(): number {
    const amountOff = this.price * (this.discountPercentage / 100);
    return Number(amountOff.toFixed(2));
  }

  
}