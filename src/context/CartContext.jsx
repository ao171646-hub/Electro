import { createContext, useCallback, useContext, useMemo } from 'react';
import { useStoredState } from '../hooks/useStoredState';
import { useCatalog } from './CatalogContext';

const CartContext = createContext(null);
export const MAX_QTY = 99;

const isCart = (value) =>
  Array.isArray(value) && value.every((l) => typeof l?.id === 'string' && Number.isInteger(l.qty) && l.qty > 0);

const clamp = (n) => Math.min(MAX_QTY, Math.max(1, Math.trunc(n) || 1));

export function CartProvider({ children }) {
  const { products } = useCatalog();
  // Solo se guardan id y cantidad: el precio siempre sale del catálogo vigente.
  const [items, setItems] = useStoredState('electrocd:cart', [], isCart);

  const add = useCallback((id, qty = 1) => {
    setItems((prev) =>
      prev.some((l) => l.id === id)
        ? prev.map((l) => (l.id === id ? { ...l, qty: clamp(l.qty + qty) } : l))
        : [...prev, { id, qty: clamp(qty) }],
    );
  }, [setItems]);

  const setQty = useCallback((id, qty) => {
    setItems((prev) => prev.map((l) => (l.id === id ? { ...l, qty: clamp(qty) } : l)));
  }, [setItems]);

  const remove = useCallback((id) => setItems((prev) => prev.filter((l) => l.id !== id)), [setItems]);
  const clear = useCallback(() => setItems([]), [setItems]);

  const value = useMemo(() => {
    const lines = items
      .map((l) => ({ product: products.find((p) => p.id === l.id), qty: clamp(l.qty) }))
      .filter((l) => l.product && l.product.availability !== 'agotado');
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + Math.round(l.product.price * 100) * l.qty, 0) / 100,
      add, setQty, remove, clear,
    };
  }, [items, products, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
