import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import ProductGrid from '../components/ProductGrid';
import { useCatalog } from '../context/CatalogContext';

const sections = [
  { id: 'temporada', promo: 'oferta', title: 'Ofertas de temporada' },
  { id: 'nuevos', promo: 'nuevo', title: 'Recién llegados' },
  { id: 'destacados', promo: 'destacado', title: 'Equipos destacados' },
];

export default function Offers() {
  const { products } = useCatalog();
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, products]);

  return (
    <>
      <Seo title="Ofertas" description="Promociones, novedades y equipos destacados de ElectroCD." />
      <PageHeader eyebrow="Promociones" title="Ofertas y novedades">
        Promociones de ejemplo. Las condiciones reales las confirma la tienda.
      </PageHeader>
      {sections.map((s) => {
        const list = products.filter((p) => p.promo === s.promo);
        return (
          <section key={s.id} id={s.id} className="container-page scroll-mt-40 pb-12">
            <h2 className="mb-5 text-2xl font-bold">{s.title}</h2>
            {list.length ? <ProductGrid products={list} /> : <p className="text-slate-500">Sin productos en esta sección por ahora.</p>}
          </section>
        );
      })}
    </>
  );
}
