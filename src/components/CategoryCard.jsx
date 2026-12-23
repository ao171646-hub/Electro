import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function CategoryCard({ category, count }) {
  return (
    <Link to={`/categoria/${category.id}`} className="card group block h-full overflow-hidden transition hover:-translate-y-1 hover:shadow-lift">
      <div className="aspect-[4/3] overflow-hidden bg-slate-100">
        <img src={category.image} alt={category.name} loading="lazy" decoding="async" width="600" height="450"
          className="size-full object-cover transition duration-500 group-hover:scale-110" />
      </div>
      <div className="flex items-center justify-between gap-2 p-3 sm:p-4">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold leading-snug sm:text-base">{category.short}</h3>
          {count !== undefined && <p className="text-xs text-slate-500">{count} {count === 1 ? 'producto' : 'productos'}</p>}
        </div>
        <ArrowUpRight className="size-5 shrink-0 text-electric transition group-hover:translate-x-0.5" aria-hidden="true" />
      </div>
    </Link>
  );
}
