import { getProductsByCategory } from '@/lib/api';
import ProductListing from '@/components/ProductListing';
import { notFound } from 'next/navigation';
import type { CategoryPageProps, Product } from '@/types/product';

export default async function CategoryPage({ params }: CategoryPageProps) {
  const resolvedParams = await params;
  const category = decodeURIComponent(resolvedParams.category);
  
  let products: Product[] = [];
  
  try {
    const response = await getProductsByCategory(category);
    products = response.products;
  } catch (error) {
    console.error('Failed to fetch products for category:', error);
    notFound();
  }

  if (products.length === 0) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 capitalize tracking-wider">
                {category} Products
              </h1>
              <p className="text-gray-600 mt-1">
                Discover our collection of {category.toLowerCase()} products
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <ProductListing initialProducts={products} skipCategoryFilter={true} />
    </div>
  );
}
