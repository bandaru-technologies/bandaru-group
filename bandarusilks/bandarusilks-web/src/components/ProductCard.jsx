import { Link } from 'react-router-dom';
import ProductImage from './ProductImage';
import WishlistButton from './WishlistButton';

export default function ProductCard({ product }) {
  const discount = product.mrp && product.mrp > product.price
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
    : null;
  const [first, second] = product.imageUrls ?? [];

  return (
    <Link to={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-stone-100">
        <ProductImage src={first} alt={product.name} className="transition duration-500 group-hover:scale-105" />
        {second && (
          <img
            src={second}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-500 group-hover:opacity-100"
          />
        )}
        <WishlistButton product={product} className="absolute right-2 top-2" />
        {discount && (
          <span className="absolute left-2 top-2 bg-[#065f46] px-2 py-0.5 text-[11px] font-semibold tracking-wide text-white">
            {discount}% OFF
          </span>
        )}
        {product.stockQuantity === 0 && (
          <span className="absolute inset-0 flex items-center justify-center bg-white/70 text-sm font-semibold uppercase tracking-widest text-gray-700">
            Sold out
          </span>
        )}
        {product.stockQuantity > 0 && product.stockQuantity < 5 && (
          <span className="absolute bottom-2 left-2 bg-amber-400 px-2 py-0.5 text-[11px] font-semibold text-emerald-950">
            Only {product.stockQuantity} left
          </span>
        )}
      </div>
      <div className="pt-3">
        <p className="text-[11px] uppercase tracking-widest text-gray-500">{product.categoryName}</p>
        <p className="mt-0.5 line-clamp-2 text-sm font-medium text-gray-900">{product.name}</p>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-semibold text-gray-900">₹{Number(product.price).toLocaleString('en-IN')}</span>
          {product.mrp && product.mrp > product.price && (
            <span className="text-xs text-gray-400 line-through">₹{Number(product.mrp).toLocaleString('en-IN')}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
