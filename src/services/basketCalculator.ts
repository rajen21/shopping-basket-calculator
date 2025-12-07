import { ProductName } from '../models/item';
import { ProductCatalog } from '../config/productCatalog';

export class BasketCalculator {
  constructor(private catalog: ProductCatalog) {}
  calculateTotal(items: string[]): number {
    if (!items || items.length === 0) {
      return 0;
    }

    const itemCounts = this.groupItemsByName(items);
    let total = 0;

    for (const [productName, quantity] of itemCounts.entries()) {
      const product = this.catalog.getProduct(productName);
      const price = product.pricingStrategy.calculatePrice(quantity, product.basePrice);
      total += price;
    }

    return total;
  }
  calculateWithBreakdown(items: string[]): {
    total: number;
    breakdown: Array<{ item: string; quantity: number; price: number }>;
  } {
    if (!items || items.length === 0) {
      return { total: 0, breakdown: [] };
    }

    const itemCounts = this.groupItemsByName(items);
    const breakdown: Array<{ item: string; quantity: number; price: number }> = [];
    let total = 0;

    for (const [productName, quantity] of itemCounts.entries()) {
      const product = this.catalog.getProduct(productName);
      const price = product.pricingStrategy.calculatePrice(quantity, product.basePrice);

      breakdown.push({
        item: productName,
        quantity,
        price,
      });

      total += price;
    }

    return { total, breakdown };
  }
  private groupItemsByName(items: string[]): Map<ProductName, number> {
    const counts = new Map<ProductName, number>();

    for (const item of items) {
      if (!Object.values(ProductName).includes(item as ProductName)) {
        throw new Error(`Unknown product: ${item}`);
      }

      const productName = item as ProductName;
      counts.set(productName, (counts.get(productName) || 0) + 1);
    }

    return counts;
  }
}
