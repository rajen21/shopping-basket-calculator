import { BasketCalculator } from './services/basketCalculator';
import { ProductCatalog } from './config/productCatalog';

export function createBasketCalculator(): BasketCalculator {
  const catalog = new ProductCatalog();
  return new BasketCalculator(catalog);
}

export function main(): void {
  const calculator = createBasketCalculator();

  const basket1 = ['Apple', 'Apple', 'Banana'];
  console.log(`Basket: [${basket1.join(', ')}]`);
  console.log(`Total: ${calculator.calculateTotal(basket1)}p`);
  console.log();

  const basket2 = ['Melon', 'Melon', 'Lime', 'Lime', 'Lime'];
  const result = calculator.calculateWithBreakdown(basket2);
  console.log(`Basket: [${basket2.join(', ')}]`);
  console.log('Breakdown:');
  result.breakdown.forEach(item => {
    console.log(`  ${item.item} x${item.quantity}: ${item.price}p`);
  });
  console.log(`Total: ${result.total}p`);
}
main()

export { BasketCalculator } from './services/basketCalculator';
export { ProductCatalog } from './config/productCatalog';
export { ProductName } from './models/item';
export * from './models/item';
export * from './services/pricingStrategy';