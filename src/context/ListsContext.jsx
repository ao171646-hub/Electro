/** Favoritos y comparador, ambos persistentes. */
import { createContext, useContext, useMemo } from 'react';
import { useStoredState } from '../hooks/useStoredState';
import { useCatalog } from './CatalogContext';
import { useUI } from './UIContext';

const ListsContext = createContext(null);
export const MAX_COMPARE = 3;
const isIds = (v) => Array.isArray(v) && v.every((x) => typeof x === 'string');

export function ListsProvider({ children }) {
  const { products } = useCatalog();
  const { notify } = useUI();
  const [favorites, setFavorites] = useStoredState('electrocd:favorites', [], isIds);
  const [compare, setCompare] = useStoredState('electrocd:compare', [], isIds);

  const value = useMemo(() => {
    const resolve = (ids) => ids.map((id) => products.find((p) => p.id === id)).filter(Boolean);
    return {
      favorites: resolve(favorites),
      compare: resolve(compare),
      isFavorite: (id) => favorites.includes(id),
      isCompared: (id) => compare.includes(id),
      toggleFavorite(product) {
        const had = favorites.includes(product.id);
        setFavorites(had ? favorites.filter((x) => x !== product.id) : [...favorites, product.id]);
        notify(had ? 'Eliminado de favoritos' : 'Guardado en favoritos');
      },
      toggleCompare(product) {
        if (compare.includes(product.id)) return setCompare(compare.filter((x) => x !== product.id));
        if (compare.length >= MAX_COMPARE) return notify(`Puedes comparar hasta ${MAX_COMPARE} productos`);
        setCompare([...compare, product.id]);
        notify('Añadido al comparador', { to: '/comparar', label: 'Ver comparador' });
      },
      clearCompare: () => setCompare([]),
    };
  }, [favorites, compare, products, notify, setFavorites, setCompare]);

  return <ListsContext.Provider value={value}>{children}</ListsContext.Provider>;
}

export const useLists = () => useContext(ListsContext);
