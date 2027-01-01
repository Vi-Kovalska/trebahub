export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  image: string;
  category: string;
  subcategory?: string;
  brand?: string;
  inStock: boolean;
  isNew?: boolean;
  rating?: number;
  createdAt?: string;
}