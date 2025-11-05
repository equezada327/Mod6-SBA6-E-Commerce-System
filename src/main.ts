// src/main.ts
import { Product } from './models/Product';
import { fetchProducts } from './services/apiService';
import { calculateDiscount } from './utils/discountCalculator';
import { calculateTax } from './utils/taxCalculator';
import { AppError, logError, showUserError } from './utils/errorHandler';

function render(products: Product[]): void {
  const list = document.getElementById('products') as HTMLUListElement | null;
  if (!list) return;
  list.innerHTML = '';

  products.forEach(p => {
    const discountAmount = calculateDiscount(p.price, p.discountPercentage);
    const taxAmount = calculateTax(p.price, p.category);

    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${p.title}</strong>
      <div>${p.description}</div>
      <div>Category: ${p.category} | Rating: ${p.rating}</div>
      <div>Price: $${p.price.toFixed(2)}</div>
      <div>Discount: $${discountAmount.toFixed(2)} (${p.discountPercentage}% off)</div>
      <div>Estimated Tax: $${taxAmount.toFixed(2)}</div>
      <div class="small">Details(): ${p.displayDetails()}</div>
      <div class="small">getPriceWithDiscount(): $${p.getPriceWithDiscount().toFixed(2)}</div>
      <div class="small">ID: ${p.id}</div>
    `;
    list.appendChild(li);
  });

  const heading = document.querySelector('h1');
  if (heading) heading.textContent = `DummyJSON Products (${products.length})`;
}

async function init() {
  const list = document.getElementById('products') as HTMLUListElement | null;
  try {
    const raw = await fetchProducts(30);
    const products = raw.map(p => new Product(p));
    render(products);
  } catch (err) {
    logError(err);
    const msg =
      err instanceof AppError
        ? `Error: ${err.message} (${err.code ?? 'unknown'})`
        : 'Unexpected error loading products.';
    showUserError(list, msg);
  }
}

init();