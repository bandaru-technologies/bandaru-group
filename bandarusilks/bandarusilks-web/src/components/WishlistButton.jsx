import { useNavigate } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';

export default function WishlistButton({ product, className = '' }) {
  const { has, toggle } = useWishlist();
  const navigate = useNavigate();
  const saved = has(product.id);

  async function handle(e) {
    e.preventDefault();
    e.stopPropagation();
    if (!(await toggle(product))) navigate('/login');
  }

  return (
    <button
      type="button"
      onClick={handle}
      aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
      className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-lg shadow ${saved ? 'text-red-500' : 'text-gray-500 hover:text-red-500'} ${className}`}
    >
      {saved ? '♥' : '♡'}
    </button>
  );
}
