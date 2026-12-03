// Configuración global del sitio según «10-10-2026 Proyecto Web Cardnet»
// (documento de proyecto, partes 1 a 5).

import { approved } from './validation';

export const SITE_ORIGIN = 'https://cardnet.cd.com.py';

/** Línea comercial para leads: todos los botones y mensajes de Cardy (§B.8). */
export const LEADS_WHATSAPP = '595976291499';
/** Línea principal, visible en Contacto. */
export const MAIN_WHATSAPP = '595981405077';

/** ID de medición GA4. Vacío = no se carga Google Analytics (los eventos quedan en dataLayer). */
export const GA_MEASUREMENT_ID = '';

export const waLink = (text: string, phone = LEADS_WHATSAPP) => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
export const productWhatsapp = (product?: string) =>
  waLink(product ? `Hola, vengo del sitio web de Cardnet y consulto por ${product}.` : 'Hola, vengo del sitio web de Cardnet y quiero más información.');

export const stats = [
  { value: 'Desde 2005', label: 'acompañando empresas' },
  { value: '4 países', label: 'Paraguay, Brasil, Argentina y Uruguay' },
  ...(approved.cifras ? [
    { value: '+2.300', label: 'clientes activos' },
    { value: '+2.600', label: 'servidores' },
    { value: '+46.000', label: 'aplicaciones alojadas' },
    { value: '250+', label: 'ómnibus con pantallas DOOH' },
  ] : [
    { value: '6 líneas', label: 'nube, IoT, IA, pagos y seguridad' },
    { value: '24/7', label: 'Cardy responde tus consultas' },
  ]),
];

/** Respuestas fijas de Cardy (Parte 1, §0). */
export const cardyAnswers = {
  implementation: `Rápido: 20 min de evaluación inicial, 35 min de instalación de la APP y 35 min de capacitación con prueba del portal. En unas 2 horas ya está funcionando${approved.sinInversiones ? ', sin inversiones' : ''}.`,
  genericPrice: `${approved.sinInversiones ? 'Trabajamos sin inversión inicial: pagás solo un servicio mensual' : 'Trabajamos con un servicio mensual'}, que depende del tamaño de tu operación (cantidad de usuarios, puntos de acceso o sedes). Incluye APP, portal administrativo, configuraciones, reportes en línea y soporte, y queda funcionando en unas 2 horas. Dejame tu nombre y WhatsApp y te enviamos el valor exacto para tu caso hoy mismo.`,
  noVideo: 'Este no tiene video todavía, pero te lo resumo en pasos y, si querés, te comunico con un asesor.',
  videoStart: 'Te dejo el video. Quedo en silencio y te pregunto por acá cuando termine.',
  afterVideo: '¿Te quedó claro? ¿Qué necesitás?',
  notUnderstood: 'No te entendí bien. Elegí una opción del menú o escribinos por WhatsApp.',
  voiceOn: 'Con gusto. Te cuento cada producto en voz alta; podés silenciarme cuando quieras.',
};

/** Precios públicos (únicos con precio publicado en el catálogo). */
export const publicPrices: Record<string, string> = {
  'parking-2': 'Doorway Estacionamiento II tiene precio público: 3% sobre la facturación.',
  'parking-3': 'Doorway Estacionamiento III tiene precio público: Gs. 2.500.000 + IVA, con entrega en 30 días.',
};

/** Menú de Cardy por necesidad (Parte 0, «¿Qué te interesa resolver?»). Valores = ids de siteProducts. */
export const needs: { label: string; icon: string; ids: string[] }[] = [
  { label: 'Estacionamientos y peajes', icon: '🅿️', ids: ['parking', 'parking-2', 'parking-3', 'parking-4', 'toll'] },
  { label: 'Edificios y residencias', icon: '🏢', ids: ['buildings', 'doorvi', 'doorvi-home', 'home', 'spaces', 'club'] },
  { label: 'Colegios', icon: '🎓', ids: ['school'] },
  { label: 'Salud', icon: '🩺', ids: ['biopass', 'biopass-enterprise', 'medical', 'appointments', 'pharmacy', 'hospital', 'bioquant'] },
  { label: 'Seguridad', icon: '🛡️', ids: ['rounds', 'ai', 'sentinel', 'city', 'insurance-alert', 'road', 'trip', 'biopoint'] },
  { label: 'Personal, obras y eventos', icon: '🗂️', ids: ['attendance', 'works', 'delivery', 'visits', 'events', 'smart'] },
  { label: 'Publicidad', icon: '📺', ids: ['dooh', 'smart'] },
  { label: 'Nube y hosting', icon: '☁️', ids: ['cloud'] },
  { label: 'Pagos digitales', icon: '💳', ids: ['nocash', 'bus'] },
  { label: 'Soluciones por WhatsApp', icon: '💬', ids: ['barber', 'biopass', 'spaces', 'pharmacy', 'hospital', 'biopass-enterprise', 'medical', 'appointments', 'insurance'] },
];

/** Chips de sectores de la portada. */
export const homeSectors: { label: string; href: string }[] = [
  { label: 'Estacionamientos y peajes', href: '/doorway-global/' },
  { label: 'Edificios', href: '/doorway-edificios/' },
  { label: 'Clubes', href: '/doorway-club/' },
  { label: 'Colegios', href: '/doorway-colegios/' },
  { label: 'Salud', href: '/doorway-cortex/' },
  { label: 'Seguros', href: '/cortex-seguros/' },
  { label: 'Publicidad', href: '/dooh/' },
  { label: 'Nube y hosting', href: '/cloud-cardnet/' },
  { label: 'Pagos digitales', href: '/nocash/' },
];

/** Las 6 líneas de solución + las familias. */
export const solutionLines = [
  { slug: 'cloud-cardnet', name: 'Cloud Cardnet', image: 'cloud', text: 'Nube para hosting, webs, backups y videovigilancia.' },
  { slug: 'dooh', name: 'DOOH', image: 'dooh', text: 'Publicidad digital en pantallas de alto tráfico.' },
  { slug: 'doorway-virtual', name: 'Doorway Virtual', image: 'access', text: 'Accesos, asistencia, estacionamientos y eventos con QR y biometría.' },
  { slug: 'inteligencia-artificial', name: 'Inteligencia Artificial', image: 'ai', text: 'IA para tus cámaras + central de monitoreo de regalo.' },
  { slug: 'nocash', name: 'NOCASH', image: 'ai', text: 'Tarjeta virtual para pagar y cobrar sin efectivo.' },
  { slug: 'centinela-remota', name: 'Centinela Remota', image: 'operations', text: 'Defensa perimetral no letal a distancia.' },
  { slug: 'doorway-cortex', name: 'Doorway Cortex', image: 'health', text: 'IA conversacional por WhatsApp: turnos, cobros y gestiones 24/7.' },
];

export const countries = [
  { flag: '🇵🇾', country: 'Paraguay (casa central)', city: 'Asunción, Centro', address: 'EE. UU. 936', phones: [['+595 981 405 077', '595981405077'], ['+595 976 291 499', '595976291499']] },
  { flag: '🇧🇷', country: 'Brasil', city: 'Balneário Camboriú', address: '', phones: [['+55 47 99975 5875', '5547999755875']] },
  { flag: '🇦🇷', country: 'Argentina', city: 'Buenos Aires', address: '', phones: [['+54 9 11 6546-7431', '5491165467431']] },
  { flag: '🇺🇾', country: 'Uruguay', city: 'Montevideo', address: '', phones: [['+598 98 508 383', '59898508383']] },
];
