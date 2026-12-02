import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import useSeo from '../hooks/useSeo';
import { useWishlist } from '../context/WishlistContext';

export default function WishlistPage() {
  const { items } = useWishlist();
  useSeo({ title: 'My wishlist', description: 'Your saved sarees at Bandaru Silks.' });
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="font-serif text-3xl font-semibold text-gray-900">My wishlist</h1>
      {items.length === 0 ? (
        <p className="mt-6 text-gray-600">
          Nothing saved yet. <Link to="/shop" className="font-semibold text-[#065f46] underline">Browse sarees</Link>
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
