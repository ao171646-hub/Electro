export default function Logo({ light = false }) {
  return (
    <span className="inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight">
      <svg viewBox="0 0 40 40" className="size-9 shrink-0" aria-hidden="true">
        <rect width="40" height="40" rx="11" fill="#2563EB" />
        <path d="M23 6 11 23h8l-2 11 12-17h-8z" fill="#fff" />
        <circle cx="32" cy="8" r="4" fill="#F97316" />
      </svg>
      <span className={light ? 'text-white' : 'text-night'}>
        Electro<span className={light ? 'text-blue-400' : 'text-electric'}>CD</span>
      </span>
    </span>
  );
}
