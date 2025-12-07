Shopping Basket Calculator
A TypeScript implementation of a shopping basket price calculator with promotional offers, following SOLID principles and best practices.

Product Pricing

Product         Base price            Promotional Offer
Apple           35p                   None
Banana          20p                   None  
Melon           50p                   Buy One Get One Free
Lime            15p                   Three for the Price of Two

Setup
Install dependencies
npm install

Build the project
npm run build

Running Tests
npm run test

Adding New Products
Add to ProductName enum at (src/models/item.ts)

Add to ProductCatalog like below
[ProductName.ORANGE, {
  name: ProductName.ORANGE,
  basePrice: 25,
  pricingStrategy: new StandardPricing()
}]

Adding New Pricing Strategies
Create new strategy class at (src/services/pricingStrategy.ts)

Apply to products in ProductCatalog