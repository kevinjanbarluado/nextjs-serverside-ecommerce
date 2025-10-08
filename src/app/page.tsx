import { fetchProducts } from '@/lib/api';
import ProductListing from '@/components/ProductListing';
import type { Product } from '@/types/product';
import ErrorPage from './error';

export default async function Home() {
  let products: Product[] = [];
  
  try {
    // Load more products to ensure category filtering works properly
    // DummyJSON has 100 total products, so we'll load all of them
    const response = await fetchProducts({ limit: 100 });
    products = response.products;
  } catch (error) {
    console.error('Failed to fetch products:', error);
    return <ErrorPage />;
  }

  return (
    <div className="min-h-screen">
      <ProductListing initialProducts={products} />
    </div>
  );
}
