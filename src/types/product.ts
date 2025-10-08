export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface SearchParams {
  q?: string;
  category?: string;
  limit?: number;
  skip?: number;
}

export interface FilterOptions {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  brand?: string;
}

export interface SortOptions {
  field: 'price' | 'rating' | 'title' | 'discountPercentage';
  order: 'asc' | 'desc';
}

// Component Props Interfaces
export interface ProductCardProps {
  product: Product;
}

export interface ProductImageGalleryProps {
  product: Product;
}

export interface Category {
  slug: string;
  name: string;
  url: string;
}

export interface FilterComponentProps {
  categories: Category[];
  brands: string[];
  onFilterChange: (filters: FilterOptions) => void;
  currentFilters: FilterOptions;
}

export interface SortComponentProps {
  onSortChange: (sort: SortOptions) => void;
  currentSort: SortOptions;
}

export interface SearchComponentProps {
  onSearchChange: (query: string) => void;
  placeholder?: string;
}

export interface ProductListingProps {
  initialProducts: Product[];
  skipCategoryFilter?: boolean; // When true, don't apply category filtering (useful for category pages)
}

// Page Props Interfaces
export interface ProductDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}
