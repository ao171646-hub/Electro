/**
 * Tras `vite build`: genera un HTML por ruta con sus propios metadatos (los bots de
 * redes sociales no ejecutan JavaScript), además de sitemap.xml y robots.txt.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { categories } from '../src/data/categories.js';
import { products } from '../src/data/products.js';

const env = process.env;
const site = (env.SITE_URL || env.URL || (env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`) || '').replace(/\/$/, '');
const escape = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const template = await readFile('dist/index.html', 'utf8');

const routes = [
  { path: '/', title: 'ElectroCD | Tecnología y confort para tu hogar' },
  { path: '/productos', title: 'Todos los productos | ElectroCD' },
  { path: '/categorias', title: 'Categorías | ElectroCD' },
  { path: '/ofertas', title: 'Ofertas | ElectroCD' },
  { path: '/nosotros', title: 'Nosotros | ElectroCD' },
  { path: '/contacto', title: 'Contacto | ElectroCD' },
  ...categories.map((c) => ({ path: `/categoria/${c.id}`, title: `${c.name} | ElectroCD`, description: `${c.name} en ElectroCD: compara y consulta precios.` })),
  ...products.map((p) => ({ path: `/producto/${p.slug}`, title: `${p.name} | ElectroCD`, description: p.description })),
];

const setMeta = (html, key, value) =>
  html.replace(new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*(")`), (_, a, b) => a + escape(value) + b);

for (const { path, title, description } of routes) {
  let html = template.replace(/<title>[^<]*<\/title>/, () => `<title>${escape(title)}</title>`);
  html = setMeta(html, 'og:title', title);
  if (description) {
    html = setMeta(html, 'description', description);
    html = setMeta(html, 'og:description', description);
  }
  if (site) {
    html = setMeta(html, 'og:image', `${site}/og-image.png`);
    html = html.replace('</head>', () => `<link rel="canonical" href="${site}${path}" />\n<meta property="og:url" content="${site}${path}" />\n</head>`);
  }
  const dir = path === '/' ? 'dist' : `dist${path}`;
  await mkdir(dir, { recursive: true });
  await writeFile(`${dir}/index.html`, html);
}

let robots = 'User-agent: *\nAllow: /\n';
if (site) {
  const urls = routes.map((r) => `  <url><loc>${site}${r.path}</loc></url>`).join('\n');
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  robots += `Sitemap: ${site}/sitemap.xml\n`;
} else {
  console.warn('Aviso: define SITE_URL para generar sitemap.xml y URLs absolutas.');
}
await writeFile('dist/robots.txt', robots);
console.log(`Metadatos generados para ${routes.length} rutas.`);
