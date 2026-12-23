import { createContext, useContext, useEffect, useState } from 'react';
import { fetchCatalog } from '../services/catalog';

const CatalogContext = createContext({ products: [], loading: true, error: null });

export function CatalogProvider({ children }) {
  const [state, setState] = useState({ products: [], loading: true, error: null });

  useEffect(() => {
    let active = true;
    fetchCatalog()
      .then((products) => active && setState({ products, loading: false, error: null }))
      .catch((error) => active && setState({ products: [], loading: false, error }));
    return () => { active = false; };
  }, []);

  return <CatalogContext.Provider value={state}>{children}</CatalogContext.Provider>;
}

export const useCatalog = () => useContext(CatalogContext);
