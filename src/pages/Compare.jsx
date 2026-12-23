import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHeader, { EmptyState } from '../components/PageHeader';
import { Availability } from '../components/ProductCard';
import { useLists } from '../context/ListsContext';
import { formatPrice } from '../utils/format';

export default function Compare() {
  const { compare, toggleCompare, clearCompare } = useLists();
  const specs = [...new Set(compare.flatMap((p) => Object.keys(p.specs)))];
  const rows = [
    ['Precio', (p) => <strong>{formatPrice(p.price)}</strong>],
    ['Marca', (p) => p.brand],
    ['Modelo', (p) => p.model],
    ['Disponibilidad', (p) => <Availability value={p.availability} />],
    ...specs.map((s) => [s, (p) => p.specs[s] ?? '—']),
  ];

  return (
    <>
      <Seo title="Comparador" description="Compara características y precios." noindex />
      <PageHeader eyebrow="Comparador" title="Compara productos">Elige hasta 3 productos con el icono de la balanza.</PageHeader>
      <div className="container-page">
        {!compare.length ? (
          <EmptyState title="No hay productos para comparar" text="Añádelos desde el catálogo.">
            <Link to="/productos" className="btn-primary">Ir al catálogo</Link>
          </EmptyState>
        ) : (
          <>
            {/* La tabla se desplaza dentro de su caja, nunca la página entera. */}
            <div className="card overflow-x-auto" tabIndex={0} role="region" aria-label="Tabla comparativa">
              <table className="w-full table-fixed text-left text-sm" style={{ minWidth: `${7 + compare.length * 11}rem` }}>
                <thead>
                  <tr>
                    <td className="w-28" />
                    {compare.map((p) => (
                      <th key={p.id} scope="col" className="p-3 align-top">
                        <img src={p.images[0]} alt="" className="aspect-square w-full max-w-40 rounded-xl object-cover" />
                        <Link to={`/producto/${p.slug}`} className="mt-2 block hover:text-electric">{p.name}</Link>
                        <button type="button" onClick={() => toggleCompare(p)} className="min-h-10 text-xs font-medium text-rose-600">Quitar</button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([label, render]) => (
                    <tr key={label} className="odd:bg-slate-50">
                      <th scope="row" className="p-3 font-medium text-slate-500">{label}</th>
                      {compare.map((p) => <td key={p.id} className="p-3 align-top">{render(p)}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button type="button" onClick={clearCompare} className="btn-ghost mt-4">Vaciar comparador</button>
          </>
        )}
      </div>
    </>
  );
}
