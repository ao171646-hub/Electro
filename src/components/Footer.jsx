import { Link } from 'react-router-dom';
import Logo from './Logo';
import { categories } from '../data/categories';
import { store } from '../config/store';

const Column = ({ title, items }) => (
  <nav aria-label={title}>
    <h2 className="mb-3 text-sm font-semibold text-white">{title}</h2>
    <ul>
      {items.map(([to, label]) => (
        <li key={to}><Link to={to} className="inline-block py-1.5 hover:text-white">{label}</Link></li>
      ))}
    </ul>
  </nav>
);

export default function Footer() {
  return (
    <footer className="mt-20 bg-night pb-24 pt-14 text-sm text-slate-400 sm:pb-10">
      <div className="container-page grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs">{store.slogan}. Electrodomésticos, tecnología, hogar y movilidad eléctrica.</p>
        </div>
        <Column title="Categorías" items={categories.slice(0, 6).map((c) => [`/categoria/${c.id}`, c.short])} />
        <Column title="Tienda" items={[['/productos', 'Todos los productos'], ['/ofertas', 'Ofertas'], ['/favoritos', 'Favoritos'], ['/comparar', 'Comparador'], ['/carrito', 'Carrito']]} />
        <Column title="ElectroCD" items={[['/nosotros', 'Nosotros'], ['/contacto', 'Contacto']]} />
      </div>
      <p className="container-page mt-10 border-t border-white/10 pt-6 text-xs">
        © {new Date().getFullYear()} {store.name}. {store.demoMode && 'Sitio con contenido de demostración.'}
      </p>
    </footer>
  );
}
