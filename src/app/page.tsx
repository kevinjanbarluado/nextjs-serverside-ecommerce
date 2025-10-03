import { fetchProducts } from '@/lib/api';
import ProductListing from '@/components/ProductListing';
import type { Product } from '@/types/product';
import ErrorPage from './error';

export default async function Home() {
  let products: Product[] = [];
  
  try {
    const response = await fetchProducts();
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
