import { api } from './api';

export interface ProductPayload {
  name: string;
  sku: string;
  price: number;
  stock: number;
}

export async function createProduct(payload: ProductPayload) {
  try {
    const response = await api.post('/products', payload);

    return response.data;
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    throw {
      message: 'Unable to connect to the server.',
    };
  }
}