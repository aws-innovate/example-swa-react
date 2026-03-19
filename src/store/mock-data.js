// Mock data - replaces Azure Functions API backend
// Original data sourced from api/shared/product-data.js and api/shared/discount-data.js

const products = [
  {
    id: 10,
    name: 'Strawberries',
    description: '16oz package of fresh organic strawberries',
    quantity: 1,
  },
  {
    id: 20,
    name: 'Sliced bread',
    description: 'Loaf of fresh sliced wheat bread',
    quantity: 1,
  },
  {
    id: 30,
    name: 'Apples',
    description: 'Bag of 7 fresh McIntosh apples',
    quantity: 1,
  },
];

const discounts = [
  {
    id: 10,
    store: 'Contoso Market',
    percentage: 30,
    code: 'contoso30',
  },
  {
    id: 20,
    store: 'Tailwind Trader',
    percentage: 20,
    code: 'tailwind20',
  },
  {
    id: 30,
    store: 'Northwind-Mart',
    percentage: 10,
    code: 'northwind10',
  },
];

let nextId = 100;
const getNextId = () => nextId++;

export { products, discounts, getNextId };
