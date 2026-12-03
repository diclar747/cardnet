import { productContent, type ProductContent } from './product-content';
import { siteProducts, type SiteProduct } from './site-catalog';
import { publicPrices } from './cardnet';
import { pendingNote, priceApproved, redact, redactList } from './validation';

export type { ProductContent };

const empty = (slug: string): ProductContent => ({ slug, seoTitle: '', meta: '', body: [], cardy: [], videos: [] });
const cache = new Map<string, ProductContent>();
/** Contenido de la ficha sin los datos pendientes de validación (lib/validation.ts). */
export function contentFor(product: Pick<SiteProduct, 'slug'>): ProductContent {
  const cached = cache.get(product.slug);
  if (cached) return cached;
  const raw = productContent[product.slug];
  if (!raw) return empty(product.slug);
  const slug = raw.slug;
  const note = pendingNote(slug);
  const priceText = raw.price ? redact(raw.price, slug) : '';
  const content: ProductContent = {
    ...raw,
    meta: redact(raw.meta, slug),
    body: redactList(raw.body, slug) ?? [],
    bullets: raw.bullets?.map(list => ({ title: list.title && redact(list.title, slug), items: redactList(list.items, slug) ?? [] })).filter(list => list.items.length),
    cardy: [...(redactList(raw.cardy, slug) ?? []), ...(note ? [note] : [])],
    sectors: redactList(raw.sectors, slug),
    idealFor: redactList(raw.idealFor, slug),
    // Si se ocultó un precio pendiente, Cardy usa la respuesta genérica.
    price: priceText && !(note && priceText !== raw.price) ? priceText : undefined,
    disclaimer: note && !raw.disclaimer ? note : raw.disclaimer,
  };
  cache.set(product.slug, content);
  return content;
}
export const productById = (id?: string) => siteProducts.find(item => item.id === id);
export const productBySlug = (slug?: string) => siteProducts.find(item => item.slug === slug);

/** Etiquetas legibles para las pestañas de video. */
export function videoLabels(content: ProductContent): string[] {
  const note = (content.videoNote ?? '').toLowerCase();
  return content.videos.map((id, index) => {
    if (note.includes(id.toLowerCase()) && /\bpt\b|portugu/.test(note)) return 'Versión en portugués';
    return content.videos.length > 1 ? `Video ${index + 1}` : 'Video';
  });
}

/** Precio público o respuesta de precio propia del producto, si existe. */
export const priceFor = (product: SiteProduct) => contentFor(product).price ?? publicPrice(product.id);
/** Precio publicado solo si Cardnet lo aprobó. */
export const publicPrice = (id: string) => (priceApproved(id) ? publicPrices[id] : undefined);

/** Productos de cada familia, en el orden del mapa del sitio (§45). */
export const families: Record<string, string[]> = {
  'doorway-virtual': ['doorway-bus', 'doorway-inspector-obras', 'doorway-entrega', 'doorway-ronda', 'doorway-global', 'doorway-club', 'doorway-edificios', 'doorway-colegios', 'doorway-home', 'doorway-online-control', 'doorway-qr-track', 'reloj-marcador-sin-reloj', 'smart-track'],
  'doorway-cortex': ['cortex-barberias', 'cortex-bio-pass', 'cortex-edificios', 'cortex-farmacias', 'cortex-hospital-universidad', 'cortex-bio-pass-empresas', 'cortex-medical-center', 'cortex-reserva-consultas-medicas', 'cortex-seguros'],
  'doorway-especializada': ['doorway-viaje-blindado', 'doorway-estacionamiento-ii', 'doorway-express', 'doorway-biopoint-pro', 'doorway-city-alert', 'doorway-estacionamiento-iii', 'doorway-estacionamiento-iv', 'doorway-seguro-alert', 'doorway-ruta-alert', 'doorvi-edificios', 'doorvi-residencias', 'doorway-bio-cuantico'],
};
export const familyProducts = (slug: string) => (families[slug] ?? []).map(item => productBySlug(item)).filter((item): item is SiteProduct => Boolean(item));
