import { BasketCalculator } from '../src/services/basketCalculator';
import { ProductCatalog } from '../src/config/productCatalog';
import { ProductName } from '../src/models/item';
import { StandardPricing, BuyOneGetOneFree, ThreeForTwo } from '../src/services/pricingStrategy';

describe('BasketCalculator', () => {
  let calculator: BasketCalculator;

  beforeEach(() => {
    const catalog = new ProductCatalog();
    calculator = new BasketCalculator(catalog);
  });

  describe('Basic Functionality', () => {
    test('should calculate price for single apple', () => {
      const result = calculator.calculateTotal(['Apple']);
      expect(result).toBe(35);
    });

    test('should calculate price for single banana', () => {
      const result = calculator.calculateTotal(['Banana']);
      expect(result).toBe(20);
    });

    test('should calculate price for two apples and one banana', () => {
      const result = calculator.calculateTotal(['Apple', 'Apple', 'Banana']);
      expect(result).toBe(90); // 35 + 35 + 20
    });

    test('should return 0 for empty basket', () => {
      const result = calculator.calculateTotal([]);
      expect(result).toBe(0);
    });

    test('should handle null/undefined basket gracefully', () => {
      expect(calculator.calculateTotal(null as any)).toBe(0);
      expect(calculator.calculateTotal(undefined as any)).toBe(0);
    });
  });

  describe('Buy One Get One Free - Melons', () => {
    test('should apply BOGOF for two melons', () => {
      const result = calculator.calculateTotal(['Melon', 'Melon']);
      expect(result).toBe(50);
    });

    test('should apply BOGOF for three melons', () => {
      const result = calculator.calculateTotal(['Melon', 'Melon', 'Melon']);
      expect(result).toBe(100);
    });

    test('should apply BOGOF for four melons', () => {
      const result = calculator.calculateTotal(['Melon', 'Melon', 'Melon', 'Melon']);
      expect(result).toBe(100);
    });

    test('should charge full price for single melon', () => {
      const result = calculator.calculateTotal(['Melon']);
      expect(result).toBe(50);
    });
  });

  describe('Three for Two - Limes', () => {
    test('should apply 3-for-2 offer for three limes', () => {
      const result = calculator.calculateTotal(['Lime', 'Lime', 'Lime']);
      expect(result).toBe(30);
    });

    test('should apply 3-for-2 offer for six limes', () => {
      const result = calculator.calculateTotal(['Lime', 'Lime', 'Lime', 'Lime', 'Lime', 'Lime']);
      expect(result).toBe(60);
    });

    test('should charge full price for four limes', () => {
      const result = calculator.calculateTotal(['Lime', 'Lime', 'Lime', 'Lime']);
      expect(result).toBe(45);
    });

    test('should charge full price for one lime', () => {
      const result = calculator.calculateTotal(['Lime']);
      expect(result).toBe(15);
    });

    test('should charge full price for two limes', () => {
      const result = calculator.calculateTotal(['Lime', 'Lime']);
      expect(result).toBe(30);
    });
  });

  describe('Mixed Baskets', () => {
    test('should calculate mixed basket with all items', () => {
      const basket = ['Apple', 'Banana', 'Melon', 'Melon', 'Lime', 'Lime', 'Lime'];
      const result = calculator.calculateTotal(basket);
      expect(result).toBe(135);
    });

    test('should handle complex mixed basket', () => {
      const basket = [
        'Apple',
        'Apple',
        'Banana',
        'Melon',
        'Melon',
        'Melon',
        'Lime',
        'Lime',
        'Lime',
        'Lime',
      ];
      const result = calculator.calculateTotal(basket);
      expect(result).toBe(235);
    });

    test('should handle unordered items correctly', () => {
      const basket = ['Lime', 'Apple', 'Lime', 'Banana', 'Lime', 'Apple'];
      const result = calculator.calculateTotal(basket);
      expect(result).toBe(120);
    });
  });

  describe('Calculate With Breakdown', () => {
    test('should return breakdown for basket', () => {
      const basket = ['Apple', 'Apple', 'Banana'];
      const result = calculator.calculateWithBreakdown(basket);

      expect(result.total).toBe(90);
      expect(result.breakdown).toHaveLength(2);
      expect(result.breakdown).toContainEqual({
        item: 'Apple',
        quantity: 2,
        price: 70,
      });
      expect(result.breakdown).toContainEqual({
        item: 'Banana',
        quantity: 1,
        price: 20,
      });
    });

    test('should return empty breakdown for empty basket', () => {
      const result = calculator.calculateWithBreakdown([]);
      expect(result.total).toBe(0);
      expect(result.breakdown).toHaveLength(0);
    });
  });

  describe('Error Handling', () => {
    test('should throw error for unknown product', () => {
      expect(() => {
        calculator.calculateTotal(['Orange']);
      }).toThrow('Unknown product: Orange');
    });

    test('should throw error for invalid product name', () => {
      expect(() => {
        calculator.calculateTotal(['InvalidProduct']);
      }).toThrow('Unknown product: InvalidProduct');
    });
  });

  describe('Edge Cases', () => {
    test('should handle large quantities', () => {
      const basket = Array(100).fill('Apple');
      const result = calculator.calculateTotal(basket);
      expect(result).toBe(3500);
    });

    test('should handle single item multiple times', () => {
      const basket = Array(10).fill('Melon');
      const result = calculator.calculateTotal(basket);
      expect(result).toBe(250);
    });
  });
});

describe('PricingStrategy', () => {
  describe('StandardPricing', () => {
    test('should calculate standard price correctly', () => {
      const strategy = new StandardPricing();
      expect(strategy.calculatePrice(1, 35)).toBe(35);
      expect(strategy.calculatePrice(3, 20)).toBe(60);
      expect(strategy.calculatePrice(0, 50)).toBe(0);
    });
  });

  describe('BuyOneGetOneFree', () => {
    test('should apply BOGOF correctly', () => {
      const strategy = new BuyOneGetOneFree();
      expect(strategy.calculatePrice(1, 50)).toBe(50);
      expect(strategy.calculatePrice(2, 50)).toBe(50);
      expect(strategy.calculatePrice(3, 50)).toBe(100);
      expect(strategy.calculatePrice(4, 50)).toBe(100);
      expect(strategy.calculatePrice(5, 50)).toBe(150);
    });
  });

  describe('ThreeForTwo', () => {
    test('should apply 3-for-2 correctly', () => {
      const strategy = new ThreeForTwo();
      expect(strategy.calculatePrice(1, 15)).toBe(15);
      expect(strategy.calculatePrice(2, 15)).toBe(30);
      expect(strategy.calculatePrice(3, 15)).toBe(30);
      expect(strategy.calculatePrice(4, 15)).toBe(45);
      expect(strategy.calculatePrice(5, 15)).toBe(60);
      expect(strategy.calculatePrice(6, 15)).toBe(60);
      expect(strategy.calculatePrice(7, 15)).toBe(75);
    });
  });
});

describe('ProductCatalog', () => {
  let catalog: ProductCatalog;

  beforeEach(() => {
    catalog = new ProductCatalog();
  });

  test('should retrieve apple configuration', () => {
    const product = catalog.getProduct(ProductName.APPLE);
    expect(product.name).toBe(ProductName.APPLE);
    expect(product.basePrice).toBe(35);
  });

  test('should retrieve banana configuration', () => {
    const product = catalog.getProduct(ProductName.BANANA);
    expect(product.name).toBe(ProductName.BANANA);
    expect(product.basePrice).toBe(20);
  });

  test('should retrieve all products', () => {
    const products = catalog.getAllProducts();
    expect(products).toHaveLength(4);
  });

  test('should throw error for non-existent product', () => {
    expect(() => {
      catalog.getProduct('NonExistent' as ProductName);
    }).toThrow('Product NonExistent not found in catalog');
  });
});
