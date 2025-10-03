import type { Product, FilterOptions, SortOptions } from '@/types/product';

export function filterProducts(products: Product[], filters: FilterOptions): Product[] {
  return products.filter(product => {
    // Category filter
    if (filters.category && product.category !== filters.category) {
      return false;
    }

    // Brand filter
    if (filters.brand && product.brand !== filters.brand) {
      return false;
    }

    // Price range filter
    const discountedPrice = product.price - (product.price * product.discountPercentage / 100);
    if (filters.minPrice !== undefined && discountedPrice < filters.minPrice) {
      return false;
    }
    if (filters.maxPrice !== undefined && discountedPrice > filters.maxPrice) {
      return false;
    }

    // Rating filter
    if (filters.minRating !== undefined && product.rating < filters.minRating) {
      return false;
    }

    return true;
  });
}

export function sortProducts(products: Product[], sortOptions: SortOptions): Product[] {
  return [...products].sort((a, b) => {
    let aValue: number | string;
    let bValue: number | string;

    switch (sortOptions.field) {
      case 'price':
        aValue = a.price - (a.price * a.discountPercentage / 100);
        bValue = b.price - (b.price * b.discountPercentage / 100);
        break;
      case 'rating':
        aValue = a.rating;
        bValue = b.rating;
        break;
      case 'title':
        aValue = (a.title?.toLowerCase() || '');
        bValue = (b.title?.toLowerCase() || '');
        break;
      case 'discountPercentage':
        aValue = a.discountPercentage;
        bValue = b.discountPercentage;
        break;
      default:
        return 0;
    }

    if (typeof aValue === 'string' && typeof bValue === 'string') {
      if (sortOptions.order === 'asc') {
        return aValue.localeCompare(bValue);
      } else {
        return bValue.localeCompare(aValue);
      }
    }

    if (sortOptions.order === 'asc') {
      return (aValue as number) - (bValue as number);
    } else {
      return (bValue as number) - (aValue as number);
    }
  });
}

export function searchProducts(products: Product[], query: string): Product[] {
  if (!query.trim()) {
    return products;
  }

  const searchTerm = query.toLowerCase();
  return products.filter(product => 
    (product.title?.toLowerCase() || '').includes(searchTerm) ||
    (product.description?.toLowerCase() || '').includes(searchTerm) ||
    (product.brand?.toLowerCase() || '').includes(searchTerm) ||
    (product.category?.toLowerCase() || '').includes(searchTerm)
  );
}

export function getUniqueBrands(products: Product[]): string[] {
  const brands = products
    .map(product => product.brand)
    .filter(brand => brand && brand.trim() !== '') // Filter out empty/null brands
    .map(brand => brand.trim()); // Trim whitespace
  return Array.from(new Set(brands)).sort();
}

export function getUniqueCategories(products: Product[]): string[] {
  const categories = products.map(product => product.category);
  return Array.from(new Set(categories)).sort();
}
