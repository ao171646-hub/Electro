/**
 * Catálogo. Todos los filtros viven en la URL, así que se pueden compartir
 * y el botón "atrás" del navegador funciona.
 */
import { useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react';
import Seo from '../components/Seo';
import ProductGrid from '../components/ProductGrid';
import Overlay from '../components/Overlay';
import UrlInput from '../components/UrlInput';
import PageHeader, { EmptyState } from '../components/PageHeader';
import NotFound from './NotFound';
import { categories, getCategory } from '../data/categories';
import { useCatalog } from '../context/CatalogContext';
import { normalize } from '../utils/format';
import { store } from '../config/store';

const PAGE_SIZE = 9;
const sorters = {
  relevancia: (a, b) => Number(b.featured) - Number(a.featured),
  'precio-asc': (a, b) => a.price - b.price,
  'precio-desc': (a, b) => b.price - a.price,
  'nombre-asc': (a, b) => a.name.localeCompare(b.name, 'es'),
  'nombre-desc': (a, b) => b.name.localeCompare(a.name, 'es'),
};
const limit = (value, fallback) => (value && Number.isFinite(Number(value)) ? Number(value) : fallback);

function Filters({ category, params, brands, setParam, onCategory }) {
  const selected = params.getAll('marca');
  const toggleBrand = (brand) =>
    setParam('marca', selected.includes(brand) ? selected.filter((b) => b !== brand) : [...selected, brand]);

  return (
    <div className="space-y-6">
      <label className="block text-sm font-semibold">
        Categoría
        <select className="field mt-2 font-normal" value={category?.id ?? ''} onChange={(e) => onCategory(e.target.value)}>
          <option value="">Todas</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </label>
      <fieldset>
        <legend className="text-sm font-semibold">Precio ({store.currency})</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {[['min', 'Mínimo'], ['max', 'Máximo']].map(([key, label]) => (
            <UrlInput key={key} type="number" inputMode="numeric" min="0" placeholder={label} aria-label={`Precio ${label.toLowerCase()}`}
              className="field" value={params.get(key) ?? ''} onValue={(v) => setParam(key, v)} />
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="text-sm font-semibold">Marca</legend>
        <div className="mt-1">
          {brands.map((brand) => (
            <label key={brand} className="flex min-h-10 items-center gap-3 text-sm">
              <input type="checkbox" className="size-5 accent-electric" checked={selected.includes(brand)} onChange={() => toggleBrand(brand)} />
              {brand}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="flex min-h-10 items-center gap-3 text-sm font-medium">
        <input type="checkbox" className="size-5 accent-electric" checked={params.get('stock') === '1'}
          onChange={(e) => setParam('stock', e.target.checked ? '1' : '')} />
        Solo disponibles
      </label>
    </div>
  );
}

export default function Products() {
  const { categoryId } = useParams();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const { products, loading } = useCatalog();
  const [drawer, setDrawer] = useState(false);
  const category = categoryId ? getCategory(categoryId) : null;
  if (categoryId && !category) return <NotFound />;

  const query = params.get('q') ?? '';
  const order = sorters[params.get('orden')] ? params.get('orden') : 'relevancia';
  const min = limit(params.get('min'), 0);
  const max = limit(params.get('max'), Infinity);
  const selected = params.getAll('marca');

  const inCategory = products.filter((p) => !category || p.category === category.id);
  const brands = [...new Set([...inCategory.map((p) => p.brand), ...selected])].sort();
  const results = inCategory
    .filter((p) => normalize(p.name).includes(normalize(query.trim())))
    .filter((p) => p.price >= min && p.price <= max)
    .filter((p) => !selected.length || selected.includes(p.brand))
    .filter((p) => params.get('stock') !== '1' || p.availability !== 'agotado')
    .sort(sorters[order]);

  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const page = Math.min(pages, Math.max(1, Math.trunc(limit(params.get('pagina'), 1))));

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    next.delete(key);
    [].concat(value).filter(Boolean).forEach((v) => next.append(key, v));
    if (key !== 'pagina') next.delete('pagina');
    setParams(next, { replace: key !== 'pagina', preventScrollReset: true });
  };
  const goPage = (n) => { setParam('pagina', n > 1 ? String(n) : ''); window.scrollTo({ top: 0 }); };
  const onCategory = (id) => {
    const next = new URLSearchParams(params);
    next.delete('marca');
    next.delete('pagina');
    navigate({ pathname: id ? `/categoria/${id}` : '/productos', search: next.toString() });
  };
  const reset = () => setParams({});
  const active = ['q', 'min', 'max', 'marca', 'stock'].some((k) => params.has(k));
  const filterProps = { category, params, brands, setParam, onCategory };
  const title = category ? category.name : 'Todos los productos';

  return (
    <>
      <Seo title={title} description={`${title} en ${store.name}: compara características, consulta precios y pide por WhatsApp.`} />
      <PageHeader eyebrow="Catálogo" title={title} />
      <div className="container-page grid gap-6 lg:grid-cols-[15rem_1fr]">
        <aside aria-label="Filtros" className="card hidden self-start p-5 lg:block"><Filters {...filterProps} /></aside>
        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <UrlInput type="search" className="field !w-full sm:!w-64" placeholder="Buscar por nombre" aria-label="Buscar por nombre en el catálogo"
              value={query} onValue={(v) => setParam('q', v)} />
            <button type="button" className="btn-ghost flex-1 sm:flex-none lg:hidden" onClick={() => setDrawer(true)}>
              <SlidersHorizontal className="size-4" aria-hidden="true" /> Filtros
            </button>
            <select aria-label="Ordenar" className="field !w-auto flex-1 sm:ml-auto sm:flex-none" value={order}
              onChange={(e) => setParam('orden', e.target.value === 'relevancia' ? '' : e.target.value)}>
              <option value="relevancia">Destacados</option>
              <option value="precio-asc">Precio: menor a mayor</option>
              <option value="precio-desc">Precio: mayor a menor</option>
              <option value="nombre-asc">Nombre: A–Z</option>
              <option value="nombre-desc">Nombre: Z–A</option>
            </select>
          </div>
          <div className="mb-4 flex min-h-6 items-center justify-between text-sm text-slate-600">
            <p role="status">{loading ? 'Cargando…' : `${results.length} ${results.length === 1 ? 'resultado' : 'resultados'}`}</p>
            {active && <button type="button" onClick={reset} className="min-h-10 font-semibold text-electric underline">Limpiar filtros</button>}
          </div>

          {!loading && results.length === 0 ? (
            <EmptyState title="No encontramos productos" text="Prueba con otra búsqueda o quita algún filtro.">
              <button type="button" onClick={reset} className="btn-primary">Limpiar filtros</button>
            </EmptyState>
          ) : (
            <ProductGrid products={results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)} columns="xl:grid-cols-3" />
          )}

          {pages > 1 && (
            <nav aria-label="Paginación" className="mt-10 flex flex-wrap justify-center gap-2">
              <button type="button" className="btn-ghost !px-3" disabled={page === 1} onClick={() => goPage(page - 1)} aria-label="Página anterior">
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button key={n} type="button" onClick={() => goPage(n)} aria-current={n === page ? 'page' : undefined}
                  className={`${n === page ? 'btn-dark' : 'btn-ghost'} min-w-11 !px-3`}>{n}</button>
              ))}
              <button type="button" className="btn-ghost !px-3" disabled={page === pages} onClick={() => goPage(page + 1)} aria-label="Página siguiente">
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </nav>
          )}
        </div>
      </div>
      <Overlay open={drawer} onClose={() => setDrawer(false)} title="Filtros" side="right">
        <Filters {...filterProps} />
        <button type="button" className="btn-primary sticky bottom-3 mt-6 w-full" onClick={() => setDrawer(false)}>
          Ver {results.length} {results.length === 1 ? 'resultado' : 'resultados'}
        </button>
      </Overlay>
    </>
  );
}
