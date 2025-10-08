'use client';

import { useState, useMemo, useEffect } from 'react';
import type { ProductListingProps, Product, FilterOptions, SortOptions } from '@/types/product';
import ProductCard from '@/components/ProductCard';
import FilterComponent from '@/components/FilterComponent';
import SortComponent from '@/components/SortComponent';
import SearchComponent from '@/components/SearchComponent';
import { filterProducts, sortProducts, searchProducts, getUniqueBrands } from '@/lib/utils';
import { fetchCategories, type Category } from '@/lib/api';

export default function ProductListing({ initialProducts, skipCategoryFilter = false }: ProductListingProps) {
  const [products] = useState<Product[]>(initialProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({});
  const [sortOptions, setSortOptions] = useState<SortOptions>({ field: 'title', order: 'asc' });
  const [isLoading, setIsLoading] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);

  // Get unique brands for filters
  const brands = useMemo(() => getUniqueBrands(products), [products]);

  // Fetch all available categories from API
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const allCategories = await fetchCategories();
        setCategories(allCategories);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
        // Fallback to categories from current products if API fails
        const fallbackCategories = Array.from(new Set(products.map(product => product.category))).sort();
        setCategories(fallbackCategories.map(slug => ({ slug, name: slug, url: '' })));
      }
    };

    loadCategories();
  }, [products]);

  // Apply search, filter, and sort
  const filteredAndSortedProducts = useMemo(() => {
    setIsLoading(true);
    
    let result = products;
    
    // Apply search
    result = searchProducts(result, searchQuery);
    
    // Apply filters (skip category filter if skipCategoryFilter is true)
    if (skipCategoryFilter) {
      // Remove category from filters to avoid double-filtering
      const { category, ...otherFilters } = filters;
      result = filterProducts(result, otherFilters);
    } else {
      result = filterProducts(result, filters);
    }
    
    // Apply sorting
    result = sortProducts(result, sortOptions);
    
    setIsLoading(false);
    return result;
  }, [products, searchQuery, filters, sortOptions, skipCategoryFilter]);

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  const handleFilterChange = (newFilters: FilterOptions) => {
    setFilters(newFilters);
  };

  const handleSortChange = (newSort: SortOptions) => {
    setSortOptions(newSort);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black text-gray-900 tracking-wider">Products</h1>
              <p className="text-gray-600 mt-1">
                Discover amazing products with our advanced filtering and search
              </p>
            </div>
            <div className="w-full lg:w-96">
              <SearchComponent onSearchChange={handleSearchChange} />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Filters */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="sticky top-8">
              <FilterComponent
                categories={categories}
                brands={brands}
                onFilterChange={handleFilterChange}
                currentFilters={filters}
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Sort and Results Count */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <SortComponent
                  onSortChange={handleSortChange}
                  currentSort={sortOptions}
                />
              </div>
              <div className="text-sm text-gray-700">
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                    Loading...
                  </span>
                ) : (
                  `${filteredAndSortedProducts.length} product${filteredAndSortedProducts.length !== 1 ? 's' : ''} found`
                )}
              </div>
            </div>

            {/* Products Grid */}
            {filteredAndSortedProducts.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.709M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500">
                  Try adjusting your search or filter criteria
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredAndSortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
