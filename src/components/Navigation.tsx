'use client';

import Link from 'next/link';

export default function Navigation() {

  return (
    <nav className="bg-black shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <div className="text-2xl font-bold text-white tracking-widest font-zilla-slab">
                My Shop
              </div>
            </Link>
          </div>
          
          <div className="flex items-center">
            {/* Empty div for spacing - navigation links removed */}
          </div>
        </div>
      </div>
    </nav>
  );
}
