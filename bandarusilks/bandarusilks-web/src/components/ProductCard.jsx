import { Link } from 'react-router-dom';
import ComingSoonImage from './ComingSoonImage';

export default function ProductCard({ product }) {
  const discount = product.mrp && product.mrp > product.price
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
    : null;

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group block overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-lg"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
        <ComingSoonImage className="transition group-hover:scale-105" />
        {discount && (
          <span className="absolute left-2 top-2 rounded-full bg-[#065f46] px-2 py-0.5 text-xs font-semibold text-white">
            {discount}% OFF
          </span>
        )}
        {product.stockQuantity === 0 && (
          <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-sm font-semibold text-white">
            Out of Stock
          </span>
        )}
      </div>
      <div className="p-3">
        <p className="truncate text-sm font-medium text-gray-800">{product.name}</p>
        <p className="text-xs text-gray-500">{product.categoryName}</p>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-semibold text-[#065f46]">₹{Number(product.price).toLocaleString('en-IN')}</span>
          {product.mrp && (
            <span className="text-xs text-gray-400 line-through">₹{Number(product.mrp).toLocaleString('en-IN')}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
