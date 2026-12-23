import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import CategoryCard from '../components/CategoryCard';
import { categories } from '../data/categories';
import { useCatalog } from '../context/CatalogContext';

export default function Categories() {
  const { products } = useCatalog();
  return (
    <>
      <Seo title="Categorías" description="Todas las categorías de ElectroCD: televisores, climatización, lavadoras, colchones, cocinas, motos eléctricas y más." />
      <PageHeader eyebrow="Explora" title="Todas las categorías" />
      <ul className="container-page grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
        {categories.map((c) => (
          <li key={c.id}><CategoryCard category={c} count={products.filter((p) => p.category === c.id).length} /></li>
        ))}
      </ul>
    </>
  );
}
