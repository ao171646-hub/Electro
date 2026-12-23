import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { EmptyState } from '../components/PageHeader';

export default function NotFound() {
  return (
    <div className="container-page pt-12">
      <Seo title="Página no encontrada" description="La página solicitada no existe." noindex />
      <EmptyState title="404 · No encontramos esta página" text="Puede que el enlace haya cambiado o el producto ya no exista.">
        <Link to="/" className="btn-primary">Ir al inicio</Link>
        <Link to="/productos" className="btn-ghost">Ver productos</Link>
      </EmptyState>
    </div>
  );
}
