import { createProduct } from '../services/products';

const handleSubmit = async () => {
  try {
    const product = await createProduct({
      name: 'iPhone 16',
      sku: 'IP16-001',
      price: 120000,
      stock: 10,
    });

    console.log(product);
  } catch (error) {
    console.error(error);
  }
};