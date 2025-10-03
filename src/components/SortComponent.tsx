'use client';

import type { SortComponentProps } from '@/types/product';

export default function SortComponent({ onSortChange, currentSort }: SortComponentProps) {
  const sortOptions = [
    { value: 'title', label: 'Name (A-Z)', field: 'title' as const, order: 'asc' as const },
    { value: 'title-desc', label: 'Name (Z-A)', field: 'title' as const, order: 'desc' as const },
    { value: 'price', label: 'Price (Low to High)', field: 'price' as const, order: 'asc' as const },
    { value: 'price-desc', label: 'Price (High to Low)', field: 'price' as const, order: 'desc' as const },
    { value: 'rating', label: 'Rating (High to Low)', field: 'rating' as const, order: 'desc' as const },
    { value: 'rating-asc', label: 'Rating (Low to High)', field: 'rating' as const, order: 'asc' as const },
    { value: 'discount', label: 'Best Discount', field: 'discountPercentage' as const, order: 'desc' as const },
  ];

  const handleSortChange = (value: string) => {
    const option = sortOptions.find(opt => opt.value === value);
    if (option) {
      onSortChange({ field: option.field, order: option.order });
    }
  };

  const getCurrentValue = () => {
    return sortOptions.find(opt => 
      opt.field === currentSort.field && opt.order === currentSort.order
    )?.value || 'title';
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-gray-900">Sort By</h3>
        <select
          value={getCurrentValue()}
          onChange={(e) => handleSortChange(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-700"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
