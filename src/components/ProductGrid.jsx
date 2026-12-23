import ProductCard from './ProductCard';
import { useCatalog } from '../context/CatalogContext';

export default function ProductGrid({ products, columns = 'lg:grid-cols-4' }) {
  const { loading, error } = useCatalog();
  const grid = `grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 ${columns} max-[359px]:grid-cols-1`;

  if (error) return <p role="alert" className="card p-6 text-center">No se pudo cargar el catálogo. Recarga la página.</p>;
  if (loading) {
    return (
      <div className={grid} role="status" aria-label="Cargando productos">
        {Array.from({ length: 4 }, (_, i) => <div key={i} className="h-80 animate-pulse rounded-2xl bg-slate-200" />)}
      </div>
    );
  }
  return (
    <ul className={grid}>
      {products.map((p) => <li key={p.id} className="min-w-0"><ProductCard product={p} /></li>)}
    </ul>
  );
}
