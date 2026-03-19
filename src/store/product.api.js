import { products, getNextId } from './mock-data';

// In-memory product store (replaces Azure Functions API calls)
let localProducts = [...products];

export const deleteProductApi = async (product) => {
  localProducts = localProducts.filter((p) => p.id !== product.id);
  return product;
};

export const updateProductApi = async (product) => {
  const index = localProducts.findIndex((p) => p.id === product.id);
  if (index !== -1) {
    localProducts.splice(index, 1, product);
  }
  return product;
};

export const addProductApi = async (product) => {
  const newProduct = { ...product, id: getNextId() };
  localProducts.unshift(newProduct);
  return newProduct;
};

export const loadProductsApi = async () => {
  return [...localProducts];
};
