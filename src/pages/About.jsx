import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Benefits from '../components/Benefits';
import { store } from '../config/store';

export default function About() {
  return (
    <>
      <Seo title="Nosotros" description={`Conoce ${store.name}, tienda de electrodomésticos, electrónica, hogar y vehículos eléctricos.`} />
      <PageHeader eyebrow="Nosotros" title={store.slogan} />
      <div className="container-page">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="space-y-4 text-slate-600">
            <p>{store.name} es una tienda especializada en electrodomésticos, equipos electrónicos, artículos para el hogar y vehículos eléctricos.</p>
            <p>En esta web puedes explorar el catálogo, comparar características, consultar precios y contactar con nosotros para realizar tu compra.</p>
            {store.demoMode && <p className="rounded-xl border border-dashed border-orange-300 bg-orange-50 p-4 text-sm text-night"><strong>Texto por completar:</strong> historia del negocio, años de actividad y zona de servicio.</p>}
            <Link to="/contacto" className="btn-primary">Habla con nosotros</Link>
          </div>
          <div className="rounded-3xl bg-night p-6"><img src="/images/hero.svg" alt="Equipos para el hogar" className="w-full" /></div>
        </div>
        <h2 className="mb-6 mt-16 text-2xl font-bold">Nuestros servicios</h2>
        <Benefits />
      </div>
    </>
  );
}
