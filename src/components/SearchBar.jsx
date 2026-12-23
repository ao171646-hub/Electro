/** Buscador con sugerencias. Enter lleva al catálogo filtrado. */
import { useId, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { formatPrice, normalize } from '../utils/format';

export default function SearchBar({ onNavigate, className = '' }) {
  const { products } = useCatalog();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const id = useId();

  const term = normalize(query.trim());
  const results = term ? products.filter((p) => normalize(p.name).includes(term)).slice(0, 5) : [];

  const done = () => { setOpen(false); setQuery(''); onNavigate?.(); };
  const submit = (e) => {
    e.preventDefault();
    navigate(term ? `/productos?q=${encodeURIComponent(query.trim())}` : '/productos');
    done();
  };

  return (
    <form
      role="search" onSubmit={submit} className={`relative ${className}`}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false); }}
    >
      <label htmlFor={id} className="sr-only">Buscar productos</label>
      <input
        id={id} type="search" value={query} placeholder="Buscar productos…" autoComplete="off"
        onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        className="field !rounded-full !bg-slate-100 !border-transparent pr-12 focus:!bg-white"
      />
      <button type="submit" className="absolute right-0 top-0 flex size-11 items-center justify-center text-slate-500" aria-label="Buscar">
        <Search className="size-5" aria-hidden="true" />
      </button>

      {open && term && (
        <div className="absolute inset-x-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lift">
          {results.length === 0 && <p className="p-4 text-sm text-slate-500">Sin coincidencias para “{query}”.</p>}
          <ul>
            {results.map((p) => (
              <li key={p.id}>
                <Link to={`/producto/${p.slug}`} onClick={done} className="flex items-center gap-3 p-2 hover:bg-slate-50">
                  <img src={p.images[0]} alt="" width="48" height="48" className="size-12 rounded-lg object-cover" />
                  <span className="min-w-0 flex-1 truncate text-sm font-medium">{p.name}</span>
                  <span className="text-sm font-semibold text-electric">{formatPrice(p.price)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </form>
  );
}
