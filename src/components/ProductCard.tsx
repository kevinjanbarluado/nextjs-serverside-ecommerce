import Image from 'next/image';
import Link from 'next/link';
import type { ProductCardProps } from '@/types/product';
import StarRating from './StarRating';

export default function ProductCard({ product }: ProductCardProps) {
  const discountedPrice = product.price - (product.price * product.discountPercentage / 100);

  return (
    <Link href={`/products/${product.id}`} className="group">
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-gray-200">
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden bg-gray-50 rounded-lg">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-110 transition-all duration-500 ease-out"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {product.discountPercentage > 0 && Math.round(product.discountPercentage) > 0 && (
            <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-md text-sm font-semibold">
              -{Math.round(product.discountPercentage)}%
            </div>
          )}
          {product.stock < 10 && (
            <div className="absolute top-2 right-2 bg-orange-500 text-white px-2 py-1 rounded-md text-sm font-semibold">
              Low Stock
            </div>
          )}
        </div>
        
        {/* Product Info */}
        <div className="p-4">
          {/* Brand */}
          <div className="text-sm text-gray-500 mb-1 line-clamp-1 min-h-[1.25rem]">{product.brand}</div>
          
          {/* Title */}
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors min-h-[1.5rem]">
            {product.title}
          </h3>
          
          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <StarRating
              rating={product.rating}
              onRatingChange={() => {}} // Read-only for product cards
              size="sm"
              interactive={false}
            />
            <span className="text-sm text-gray-600 ml-1">
              {product.rating} ({product.stock} reviews)
            </span>
          </div>
          
          {/* Price */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg font-bold text-gray-900">
              ${discountedPrice.toFixed(2)}
            </span>
            {product.discountPercentage > 0 && (
              <span className="text-sm text-gray-500 line-through">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>
          
          {/* Category */}
          <div className="text-sm text-gray-500 capitalize">
            {product.category}
          </div>
        </div>
      </div>
    </Link>
  );
}
