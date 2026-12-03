import { productContent, type ProductContent } from './product-content';
import { siteProducts, type SiteProduct } from './site-catalog';
import { publicPrices } from './cardnet';

export type { ProductContent };

const empty = (slug: string): ProductContent => ({ slug, seoTitle: '', meta: '', body: [], cardy: [], videos: [] });
export const contentFor = (product: Pick<SiteProduct, 'slug'>): ProductContent => productContent[product.slug] ?? empty(product.slug);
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
export const priceFor = (product: SiteProduct) => contentFor(product).price ?? publicPrices[product.id];

/** Productos de cada familia, en el orden del mapa del sitio (§45). */
export const families: Record<string, string[]> = {
  'doorway-virtual': ['doorway-bus', 'doorway-inspector-obras', 'doorway-entrega', 'doorway-ronda', 'doorway-global', 'doorway-club', 'doorway-edificios', 'doorway-colegios', 'doorway-home', 'doorway-online-control', 'doorway-qr-track', 'doorway-reloj-marcador', 'smart-track'],
  'doorway-cortex': ['cortex-barberias', 'cortex-bio-pass', 'cortex-edificios', 'cortex-farmacias', 'cortex-hospital-universidad', 'cortex-bio-pass-empresas', 'cortex-medical-center', 'cortex-reserva-consultas', 'cortex-seguros'],
  'doorway-especializada': ['doorway-viaje-blindado', 'doorway-estacionamiento-2', 'doorway-express', 'doorway-biopoint-pro', 'doorway-city-alert', 'doorway-estacionamiento-3', 'doorway-estacionamiento-4', 'doorway-seguro-alert', 'doorway-ruta-alert', 'doorvi-edificios', 'doorvi-residencias', 'doorway-bio-cuantico'],
};
export const familyProducts = (slug: string) => (families[slug] ?? []).map(item => productBySlug(item)).filter((item): item is SiteProduct => Boolean(item));
