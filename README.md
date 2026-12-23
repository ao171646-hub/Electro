# ElectroCD

Tienda online (catálogo + pedidos por WhatsApp) con React, Vite, Tailwind CSS 4, React Router, Framer Motion y Lucide.

## Instalación

Necesitas [Node.js](https://nodejs.org) 20 o superior.

```bash
npm install
npm run dev       # desarrollo: http://localhost:5173
npm run build     # producción, en dist/
npm run preview   # revisar la versión de producción
```

## Antes de publicar

| Qué | Dónde |
|---|---|
| WhatsApp, teléfono, correo, dirección, horarios, redes | `src/config/store.js` → `contact` |
| Moneda y formato de precios | `src/config/store.js` → `currency`, `locale` |
| Garantías, entregas, pagos, atención | `src/config/store.js` → `benefits` (`confirmed: true` y `text`) |
| Productos | `src/data/products.js` |
| Categorías | `src/data/categories.js` |
| Quitar avisos de demostración | `demoMode: false` en `store.js` |
| Texto de "Nosotros" | `src/pages/About.jsx` |
| Banners de portada | `src/pages/Home.jsx` → `banners` |

- El número de WhatsApp va solo con dígitos y prefijo de país (ej. `5351234567`). Mientras esté vacío, los botones muestran el mensaje para copiarlo.
- `demoMode: false` **no** cambia los datos de ejemplo: sustituye antes productos, precios e imágenes. También revisa las etiquetas en `src/utils/format.js` ("Oferta de ejemplo", "Nuevo (demo)") y los textos de `Home.jsx` y `Offers.jsx`.

## Añadir un producto

Añade una línea `item(...)` en `src/data/products.js`; el orden de los campos es el de la función `item`.
El `id` y el `slug` deben ser únicos.

Para usar fotos reales, guárdalas en `public/images/products/` con los nombres `<slug>-1`, `-2`, `-3`
y cambia la extensión en la línea `images:` de la función `item` (o asigna las rutas producto a producto).
Recomendado: WebP cuadrado de 1000 px, por debajo de 150 KB.
Las imágenes incluidas son ilustraciones propias de demostración.

`public/og-image.png` es la imagen que se ve al compartir el enlace.

## Estructura

```
src/
  components/  Piezas reutilizables (Navbar, ProductCard, Overlay…)
  pages/       Una por ruta
  context/     Catálogo, carrito, favoritos/comparador, avisos
  data/        Productos y categorías
  config/      Datos del negocio
  services/    Acceso al catálogo (punto de conexión con una futura API)
  hooks/ utils/
scripts/postbuild.mjs  Metadatos por ruta, sitemap.xml y robots.txt
```

## Subir a GitHub

Crea un repositorio vacío en GitHub y, dentro de la carpeta del proyecto:

```bash
git init
git add .
git commit -m "ElectroCD: primera versión"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/electrocd.git
git push -u origin main
```

Tras el primer `npm install`, sube también `package-lock.json` para fijar las versiones.

## Desplegar

**Vercel:** *Add New → Project*, importa el repositorio. Detecta Vite; comando `npm run build`, carpeta `dist`.

**Netlify:** *Add new site → Import an existing project*. La configuración ya está en `netlify.toml`.

Define la variable de entorno `SITE_URL` (ej. `https://electrocd.com`) y vuelve a desplegar:
así se generan `sitemap.xml`, las URL canónicas y la imagen social con dirección completa.

## Futuro panel administrativo

1. Guarda los productos en una base de datos (Supabase, Firebase o una API propia) con los mismos campos.
2. Sustituye el contenido de `fetchCatalog()` en `src/services/catalog.js`.
3. El panel debe exigir autenticación y validar permisos **en el servidor**.
4. `scripts/postbuild.mjs` y las categorías leen archivos locales: habrá que conectarlos también a la API.

## Límites actuales

- No hay pagos en línea. Añádelos solo con una pasarela segura y precios validados en el servidor.
- El carrito y los favoritos se guardan en el navegador de cada cliente.
- Las rutas inexistentes muestran la página 404 (con `noindex`), pero el servidor responde 200.
