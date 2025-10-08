import type { Product, ProductsResponse, SearchParams } from '@/types/product';

const BASE_URL = 'https://dummyjson.com/products';

export async function fetchProducts(params?: SearchParams): Promise<ProductsResponse> {
  const searchParams = new URLSearchParams();
  
  if (params?.q) searchParams.append('q', params.q);
  if (params?.category) searchParams.append('category', params.category);
  if (params?.limit) searchParams.append('limit', params.limit.toString());
  if (params?.skip) searchParams.append('skip', params.skip.toString());

  const url = `${BASE_URL}${searchParams.toString() ? `?${searchParams.toString()}` : ''}`;
  
  try {
    const response = await fetch(url, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
}

export async function fetchProductById(id: number): Promise<Product> {
  try {
    const response = await fetch(`${BASE_URL}/${id}`, {
      next: { revalidate: 3600 },
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch product: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
}

export interface Category {
  slug: string;
  name: string;
  url: string;
}

export async function fetchCategories(): Promise<Category[]> {
  try {
    const response = await fetch(`${BASE_URL}/categories`, {
      next: { revalidate: 3600 },
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch categories: ${response.status}`);
    }
    
    const categoriesData = await response.json();
    return categoriesData;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
}

export async function searchProducts(query: string): Promise<ProductsResponse> {
  return fetchProducts({ q: query });
}

export async function getProductsByCategory(category: string): Promise<ProductsResponse> {
  return fetchProducts({ category });
}
