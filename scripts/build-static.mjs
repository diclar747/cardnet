import { build, createServer } from 'vite';
import { readFile, writeFile, mkdir, cp } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { readdir } from 'node:fs/promises';

const root = fileURLToPath(new URL('../', import.meta.url));
const configFile = path.join(root, 'vite.static.config.ts');
// Some Git hosting panels publish the entire checkout instead of dist.
// Keep an authored template so repeated builds never use generated HTML as input.
await cp(path.join(root, 'static/index.template.html'), path.join(root, 'index.html'));
await build({ root, configFile });
let projectRoutes = [];
let redirectRoutes = [];
const server = await createServer({ root, configFile, server: { middlewareMode: true }, appType: 'custom' });
try {
  const { render } = await server.ssrLoadModule('/static/render.tsx');
  const { themeInitialization } = await server.ssrLoadModule('/lib/themes.ts');
  const template = await readFile(path.join(root, 'dist/index.html'), 'utf8');
  const { siteRoutes, siteProducts, institutionalPages, legacyRedirects } = await server.ssrLoadModule('/lib/site-catalog.ts');
  const { productContent } = await server.ssrLoadModule('/lib/product-content.ts');
  const { contentFor } = await server.ssrLoadModule('/lib/content.ts');
  const { institutionalSeo } = await server.ssrLoadModule('/lib/institutional.ts');
  const { SITE_ORIGIN } = await server.ssrLoadModule('/lib/cardnet.ts');
  const homeSeo = { title: 'Cardnet Ltda. | Accesos, cobros y seguridad con IoT, IA y Nube', description: 'Desde 2005 en Paraguay, Brasil, Argentina y Uruguay: control de accesos con QR y biometría, IA para cámaras, nube, DOOH, pagos digitales y asistentes por WhatsApp.' };
  const sitemap = [];
  projectRoutes = siteRoutes;
  const escapeHtml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  for (const directory of ['', 'panel', 'instalar', ...siteRoutes]) {
    const route = directory ? `/${directory}/` : '/';
    const output = path.join(root, 'dist', directory);
    await mkdir(output, { recursive: true });
    const product = siteProducts.find(item => item.slug === directory);
    const page = institutionalPages[directory];
    // Meta sin los datos pendientes de validación (lib/validation.ts).
    const content = productContent[directory] ? contentFor({ slug: directory }) : undefined;
    const seo = institutionalSeo[directory];
    const title = content?.seoTitle || seo?.seoTitle || (product?.name ?? page?.title ? `${product?.name ?? page?.title} | Cardnet` : directory === '' ? homeSeo.title : undefined);
    const description = content?.meta || seo?.meta || product?.description || page?.description || (directory === '' ? homeSeo.description : undefined);
    const canonical = `${SITE_ORIGIN}${route}`;
    let html = template;
    if (title && description) {
      html = html.replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(title)}</title>`);
      html = html.replace(/<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${escapeHtml(description)}">`);
      const image = `${SITE_ORIGIN}/images/cardnet/hero.png`;
      const jsonLd = product ? { '@context': 'https://schema.org', '@type': 'Service', name: product.name, description, serviceType: product.category, url: canonical, areaServed: ['PY', 'BR', 'AR', 'UY'], provider: { '@type': 'Organization', name: 'Cardnet Ltda.', url: SITE_ORIGIN } }
        : { '@context': 'https://schema.org', '@type': 'Organization', name: 'Cardnet Ltda.', url: SITE_ORIGIN, foundingDate: '2005', slogan: 'Innovación. Seguridad. Tecnología.', address: { '@type': 'PostalAddress', streetAddress: 'EE. UU. 936', addressLocality: 'Asunción', addressCountry: 'PY' }, contactPoint: { '@type': 'ContactPoint', telephone: '+595976291499', contactType: 'sales', areaServed: ['PY', 'BR', 'AR', 'UY'], availableLanguage: ['es', 'pt'] } };
      const head = `<link rel="canonical" href="${canonical}"><meta property="og:type" content="website"><meta property="og:title" content="${escapeHtml(title)}"><meta property="og:description" content="${escapeHtml(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${image}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(jsonLd).replaceAll('<', '\\u003c')}</script>`;
      html = html.replace('</head>', () => `${head}</head>`);
      if (!['panel', 'instalar'].includes(directory)) sitemap.push(canonical);
    }
    await writeFile(path.join(output, 'index.html'), html.replace('<!--appearance-->', `<script>${themeInitialization}</script>`).replace('<!--app-->', () => render(route)));
  }
  // Redirecciones de las URLs anteriores (Plan Maestro §02): el hosting es
  // estático, así que cada URL vieja es una página mínima con meta refresh.
  for (const [from, to] of Object.entries(legacyRedirects)) {
    const target = `${SITE_ORIGIN}${to}`;
    await mkdir(path.join(root, 'dist', from), { recursive: true });
    await writeFile(path.join(root, 'dist', from, 'index.html'), `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Cardnet: esta página cambió de dirección</title><meta name="robots" content="noindex"><link rel="canonical" href="${target}"><meta http-equiv="refresh" content="0; url=${to}"><script>var u=new URL(${JSON.stringify(to)},location.href);if(location.search)u.search=location.search;location.replace(u.href)</script></head><body><p>Esta página se mudó a <a href="${to}">${target}</a>.</p></body></html>\n`);
  }
  await writeFile(path.join(root, 'dist/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.map(url => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`);
  await writeFile(path.join(root, 'dist/robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`);
  console.log(`Publicación estática lista: ${siteRoutes.length + 3} páginas, ${Object.keys(legacyRedirects).length} redirecciones, sitemap con ${sitemap.length} URLs.`);
  redirectRoutes = Object.keys(legacyRedirects);
} finally { await server.close(); }

const assets = (await readdir(path.join(root, 'dist/assets'))).map(name => `/assets/${name}`);
const photos = (await readdir(path.join(root, 'dist/pwa/photos'))).map(name => `/pwa/photos/${name}`);
const precache = ['/', '/panel/', '/instalar/', '/offline.html', '/manifest.webmanifest', '/pwa/icon-192-blue.png', '/pwa/icon-512-blue.png', '/pwa/cover.webp', ...projectRoutes.map(route => `/${route}/`), ...photos, ...assets];
const versionHash = createHash('sha256');
for (const url of precache) {
  const file = url.endsWith('/') ? `${url}index.html` : url;
  versionHash.update(url).update(await readFile(path.join(root, 'dist', file)));
}
const version = versionHash.digest('hex').slice(0, 12);
const swTemplate = await readFile(path.join(root, 'scripts/service-worker.template.js'), 'utf8');
await writeFile(path.join(root, 'dist/sw.js'), swTemplate.replace('__VERSION__', version).replace('__PRECACHE__', JSON.stringify(precache)));

// Compatibility with cd.com.py's checkout-root publication. dist remains the
// preferred standalone artifact; these copies make either document root work.
for (const entry of ['index.html', 'assets', 'images', 'panel', 'instalar', 'favicon.svg', 'manifest.webmanifest', 'sw.js', 'offline.html', 'pwa', 'sitemap.xml', 'robots.txt', ...projectRoutes, ...redirectRoutes]) {
  await cp(path.join(root, 'dist', entry), path.join(root, entry), { recursive: true });
}
console.log('Compatibilidad de hosting: HTML y recursos compilados preparados también en la raíz.');

