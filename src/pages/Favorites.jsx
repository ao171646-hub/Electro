import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import ProductGrid from '../components/ProductGrid';
import PageHeader, { EmptyState } from '../components/PageHeader';
import { useLists } from '../context/ListsContext';

export default function Favorites() {
  const { favorites } = useLists();
  return (
    <>
      <Seo title="Favoritos" description="Tus productos guardados en ElectroCD." noindex />
      <PageHeader eyebrow="Guardados" title="Tus favoritos" />
      <div className="container-page">
        {favorites.length ? <ProductGrid products={favorites} /> : (
          <EmptyState title="Aún no tienes favoritos" text="Pulsa el corazón de un producto para guardarlo aquí.">
            <Link to="/productos" className="btn-primary">Ver productos</Link>
          </EmptyState>
        )}
      </div>
    </>
  );
}
