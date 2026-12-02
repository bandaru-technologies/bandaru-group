import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { wishlistApi } from '../api/client';
import { useAuth } from './AuthContext';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { token, isAuthenticated } = useAuth();
  const [items, setItems] = useState([]);

  const refresh = useCallback(async () => {
    if (!isAuthenticated) {
      setItems([]);
      return;
    }
    try {
      setItems(await wishlistApi.list(token));
    } catch {
      setItems([]);
    }
  }, [isAuthenticated, token]);

  useEffect(() => { refresh(); }, [refresh]);

  const has = (id) => items.some((p) => p.id === id);

  // Returns false when the user must log in first.
  async function toggle(product) {
    if (!isAuthenticated) return false;
    if (has(product.id)) {
      setItems((prev) => prev.filter((p) => p.id !== product.id));
      await wishlistApi.remove(token, product.id).catch(refresh);
    } else {
      setItems((prev) => [product, ...prev]);
      await wishlistApi.add(token, product.id).catch(refresh);
    }
    return true;
  }

  return (
    <WishlistContext.Provider value={{ items, has, toggle, count: items.length }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
