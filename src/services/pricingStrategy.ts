export interface PricingStrategy {
  calculatePrice(quantity: number, basePrice: number): number;
}

export class StandardPricing implements PricingStrategy {
  calculatePrice(quantity: number, basePrice: number): number {
    return quantity * basePrice;
  }
}

export class BuyOneGetOneFree implements PricingStrategy {
  calculatePrice(quantity: number, basePrice: number): number {
    const chargeableItems = Math.ceil(quantity / 2);
    return chargeableItems * basePrice;
  }
}

export class ThreeForTwo implements PricingStrategy {
  calculatePrice(quantity: number, basePrice: number): number {
    const fullPriceGroups = Math.floor(quantity / 3);
    const remainder = quantity % 3;
    return fullPriceGroups * 2 * basePrice + remainder * basePrice;
  }
}
