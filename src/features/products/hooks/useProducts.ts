import { useState, useCallback } from 'react';
import apiClient from '../../../api/client';
import { ENDPOINTS } from '../../../api/constants';
import { Product } from '../types';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiClient.get<Product[]>(ENDPOINTS.PRODUCT_LIST);
      // The API might return a single product or an array depending on how it's called, 
      // but the list endpoint should be an array.
      setProducts(Array.isArray(response.data) ? response.data : []);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch products');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addProduct = async (product: Omit<Product, 'id'>) => {
    setIsLoading(true);
    try {
      const response = await apiClient.post<Product>(ENDPOINTS.CREATE_PRODUCT, product);
      setProducts((prev) => [...prev, response.data]);
      return response.data;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to add product';
      setError(msg);
      throw new Error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteProduct = async (product: Product) => {
    setIsLoading(true);
    try {
      await apiClient.delete(ENDPOINTS.DELETE_PRODUCT, { data: product });
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to delete product';
      setError(msg);
      throw new Error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    products,
    isLoading,
    error,
    fetchProducts,
    addProduct,
    deleteProduct,
  };
};
