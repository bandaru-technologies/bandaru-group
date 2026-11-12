// app/products/category-filter.tsx OR components/category-filter.tsx
'use client';

import { useRouter, useSearchParams } from 'next/navigation';

export function CategoryFilter({ defaultValue }: { defaultValue: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleFilterChange = (category: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', '1'); // Reset pagination

    if (category) {
      params.set('category', category);
    } else {
      params.delete('category');
    }

    router.push(`/products?${params.toString()}`);
  };

  return (
    <select
      defaultValue={defaultValue}
      onChange={(e) => handleFilterChange(e.target.value)}
      className="border p-2 rounded focus:outline-blue-500 bg-white"
    >
      <option value="">All Categories</option>
      <option value="electronics">Electronics</option>
      <option value="clothing">Clothing</option>
      <option value="home">Home & Kitchen</option>
    </select>
  );
}
