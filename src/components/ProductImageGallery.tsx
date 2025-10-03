'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { ProductImageGalleryProps } from '@/types/product';

export default function ProductImageGallery({ product }: ProductImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(product.thumbnail);

  const allImages = [product.thumbnail, ...product.images];

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="aspect-square relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-xl transition-all duration-300 group">
        <Image
          src={selectedImage}
          alt={product.title}
          fill
          className="object-cover group-hover:scale-110 transition-all duration-500 ease-out"
          priority
        />
      </div>
      
      {/* Thumbnail Gallery */}
      {allImages.length > 1 && (
        <div className="grid grid-cols-4 gap-4">
          {allImages.slice(0, 4).map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(image)}
              className={`aspect-square relative overflow-hidden rounded-lg bg-white shadow-sm transition-all duration-300 ease-out group ${
                selectedImage === image 
                  ? 'ring-2 ring-black ring-offset-2 scale-105' 
                  : 'hover:shadow-xl hover:ring-2 hover:ring-gray-300 hover:brightness-110'
              }`}
            >
              <Image
                src={image}
                alt={`${product.title} ${index + 1}`}
                fill
                className="object-cover group-hover:scale-110 transition-all duration-300 ease-out"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
