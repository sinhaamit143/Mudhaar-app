export interface Product {
  id?: number;
  name: string;
  price: number;
  isActive: boolean;
  createdBy?: number;
  updatedBy?: number;
  createdDate?: string;
  updatedDate?: string;
}

export interface ProductState {
  products: Product[];
  isLoading: boolean;
  error: string | null;
}
