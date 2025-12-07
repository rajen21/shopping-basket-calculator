export enum ProductName {
  APPLE = 'Apple',
  BANANA = 'Banana',
  MELON = 'Melon',
  LIME = 'Lime',
}

export interface Item {
  name: ProductName;
  basePrice: number;
}
