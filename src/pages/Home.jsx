import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Tag } from 'lucide-react';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import CategoryCard from '../components/CategoryCard';
import ProductGrid from '../components/ProductGrid';
import Benefits from '../components/Benefits';
import { categories } from '../data/categories';
import { useCatalog } from '../context/CatalogContext';
import { store } from '../config/store';

const banners = [
  { to: '/ofertas', tag: 'Ejemplo de campaña', title: 'Ofertas de temporada', text: 'Espacio para tus promociones vigentes.', image: '/images/categories/ventiladores.svg', style: 'bg-promo text-night', wide: true },
  { to: '/ofertas#nuevos', tag: 'Demostración', title: 'Recién llegados', text: 'Descubre las novedades del catálogo.', image: '/images/categories/lavadoras.svg', style: 'bg-electric text-white' },
  { to: '/ofertas#destacados', tag: 'Demostración', title: 'Equipos destacados', text: 'Una selección para tu hogar.', image: '/images/categories/motos-electricas.svg', style: 'bg-night text-white' },
];

function SectionTitle({ eyebrow, title, to, linkLabel }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-1 text-2xl font-bold sm:text-3xl">{title}</h2>
      </div>
      {to && (
        <Link to={to} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-electric hover:underline">
          {linkLabel} <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export default function Home() {
  const { products } = useCatalog();
  const featured = products.filter((p) => p.featured).slice(0, 8);

  return (
    <>
      <Seo description="Electrodomésticos, televisores, colchones, cocinas, climatización y motos eléctricas. Explora el catálogo de ElectroCD." />

      <section className="relative overflow-hidden bg-night text-white">
        <div className="absolute -right-32 -top-32 size-[34rem] rounded-full bg-electric/30 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-40 -left-24 size-96 rounded-full bg-promo/15 blur-3xl" aria-hidden="true" />
        <div className="container-page relative grid items-center gap-8 py-12 lg:grid-cols-[1fr_1.1fr] lg:py-20">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-blue-200">
              <Tag className="size-3.5" aria-hidden="true" /> Hogar · Tecnología · Movilidad
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-[1.1] sm:text-5xl xl:text-6xl">
              {store.name}: <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">tecnología y confort</span> para tu hogar.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-300">
              Descubre electrodomésticos, tecnología y equipamiento para tu hogar, todo en un solo lugar.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/productos" className="btn-promo">Explorar productos <ArrowRight className="size-4" aria-hidden="true" /></Link>
              <Link to="/ofertas" className="btn border border-white/30 text-white hover:bg-white/10">Ver ofertas</Link>
            </div>
          </motion.div>
          <motion.img
            src="/images/hero.svg" width="900" height="700" fetchPriority="high"
            alt="Televisor, refrigerador, lavadora, aire acondicionado y moto eléctrica"
            className="w-full" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }}
          />
        </div>
      </section>

      <section className="container-page pt-16">
        <SectionTitle eyebrow="Encuentra lo que buscas" title="Categorías populares" to="/categorias" linkLabel="Ver todas" />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
          {categories.filter((c) => c.popular).map((c, i) => (
            <li key={c.id}><Reveal delay={i * 0.05} className="h-full"><CategoryCard category={c} /></Reveal></li>
          ))}
        </ul>
      </section>

      <section className="container-page pt-16">
        <SectionTitle eyebrow="Selección" title="Productos destacados" to="/productos" linkLabel="Ir al catálogo" />
        <ProductGrid products={featured} />
      </section>

      <section aria-label="Promociones" className="container-page grid gap-4 pt-16 md:grid-cols-2">
        {banners.map((b) => (
          <Reveal key={b.title} className={b.wide ? 'md:col-span-2' : ''}>
            <Link to={b.to} className={`group relative flex min-h-48 items-center overflow-hidden rounded-3xl p-6 sm:p-10 ${b.style}`}>
              <div className="relative z-10 max-w-[62%]">
                <p className="text-xs font-bold uppercase tracking-widest">{b.tag}</p>
                <h2 className="mt-2 text-2xl font-bold sm:text-3xl">{b.title}</h2>
                <p className="mt-2 text-sm">{b.text}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold underline">Ver productos <ArrowRight className="size-4" aria-hidden="true" /></span>
              </div>
              <img src={b.image} alt="" loading="lazy" className="absolute -right-6 top-1/2 h-[115%] -translate-y-1/2 rotate-3 rounded-3xl object-cover shadow-lift transition duration-500 group-hover:rotate-0 sm:right-6 sm:h-[85%]" />
            </Link>
          </Reveal>
        ))}
      </section>

      <section className="container-page pt-16">
        <SectionTitle eyebrow="Compra informada" title={`Ventajas de ${store.name}`} />
        <Benefits />
      </section>
    </>
  );
}
