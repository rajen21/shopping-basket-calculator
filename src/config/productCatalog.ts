import { Item, ProductName } from '../models/item';
import {
  PricingStrategy,
  StandardPricing,
  BuyOneGetOneFree,
  ThreeForTwo,
} from '../services/pricingStrategy';

export interface ProductConfig extends Item {
  pricingStrategy: PricingStrategy;
}

export class ProductCatalog {
  private catalog: Map<ProductName, ProductConfig>;

  constructor() {
    this.catalog = new Map([
      [
        ProductName.APPLE,
        {
          name: ProductName.APPLE,
          basePrice: 35,
          pricingStrategy: new StandardPricing(),
        },
      ],
      [
        ProductName.BANANA,
        {
          name: ProductName.BANANA,
          basePrice: 20,
          pricingStrategy: new StandardPricing(),
        },
      ],
      [
        ProductName.MELON,
        {
          name: ProductName.MELON,
          basePrice: 50,
          pricingStrategy: new BuyOneGetOneFree(),
        },
      ],
      [
        ProductName.LIME,
        {
          name: ProductName.LIME,
          basePrice: 15,
          pricingStrategy: new ThreeForTwo(),
        },
      ],
    ]);
  }

  getProduct(name: ProductName): ProductConfig {
    const product = this.catalog.get(name);
    if (!product) {
      throw new Error(`Product ${name} not found in catalog`);
    }
    return product;
  }

  getAllProducts(): ProductConfig[] {
    return Array.from(this.catalog.values());
  }
}
