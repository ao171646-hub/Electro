export default function PageHeader({ eyebrow, title, children }) {
  return (
    <header className="container-page pb-6 pt-8 sm:pt-12">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{title}</h1>
      {children && <p className="mt-2 max-w-2xl text-slate-600">{children}</p>}
    </header>
  );
}

export function EmptyState({ title, text, children }) {
  return (
    <div className="card px-6 py-14 text-center">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-slate-600">{text}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>
    </div>
  );
}
