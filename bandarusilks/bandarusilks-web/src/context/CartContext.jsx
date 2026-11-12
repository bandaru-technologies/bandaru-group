import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { cartApi } from '../api/client';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

const EMPTY_CART = { items: [], subtotal: 0 };

export function CartProvider({ children }) {
  const { token, isAuthenticated } = useAuth();
  const [cart, setCart] = useState(EMPTY_CART);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    if (!isAuthenticated) {
      setCart(EMPTY_CART);
      return;
    }
    try {
      const data = await cartApi.get(token);
      setCart(data);
    } catch {
      setCart(EMPTY_CART);
    }
  }, [isAuthenticated, token]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function withBusy(fn) {
    setLoading(true);
    setError(null);
    try {
      const data = await fn();
      setCart(data);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  }

  const addItem = (productId, quantity = 1) => withBusy(() => cartApi.addItem(token, productId, quantity));
  const updateItem = (productId, quantity) => withBusy(() => cartApi.updateItem(token, productId, quantity));
  const removeItem = (productId) => withBusy(() => cartApi.removeItem(token, productId));
  const clear = () => withBusy(async () => {
    await cartApi.clear(token);
    return EMPTY_CART;
  });

  const itemCount = cart.items.reduce((sum, i) => sum + i.quantity, 0);

  const value = { cart, itemCount, loading, error, addItem, updateItem, removeItem, clear, refresh };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
