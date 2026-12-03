import { GA_MEASUREMENT_ID } from './cardnet';

// Eventos del checklist §B.11: cardy_started, cardy_mode_voice, video_end,
// price_requested, lead_submitted, whatsapp_click.
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
const consentKey = 'cardnet.analytics-consent.v1';

export function track(event: string, params: Record<string, string> = {}) {
  if (typeof window === 'undefined') return;
  const w = window as AnalyticsWindow;
  w.dataLayer ??= [];
  if (w.gtag) w.gtag('event', event, params);
  else w.dataLayer.push({ event, ...params });
}

export const analyticsConfigured = () => Boolean(GA_MEASUREMENT_ID);
export function storedConsent(): 'granted' | 'denied' | null {
  try { const v = localStorage.getItem(consentKey); return v === 'granted' || v === 'denied' ? v : null; } catch { return null; }
}

export function setConsent(value: 'granted' | 'denied') {
  try { localStorage.setItem(consentKey, value); } catch { /* sin almacenamiento */ }
  if (value === 'granted') loadAnalytics();
}

let loaded = false;
export function loadAnalytics() {
  if (loaded || !GA_MEASUREMENT_ID || typeof document === 'undefined') return;
  loaded = true;
  const w = window as AnalyticsWindow;
  w.dataLayer ??= [];
  // gtag.js necesita el objeto `arguments` original, no un array.
  // eslint-disable-next-line prefer-rest-params
  w.gtag = function gtag() { w.dataLayer!.push(arguments); };
  w.gtag('js', new Date());
  w.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

/** Avisa a Cardy del estado de un video de la página. */
export type VideoSignal = { state: 'play' | 'ended'; productId: string; name: string };
export const videoEvent = 'cardnet:video';
export const emitVideo = (detail: VideoSignal) => window.dispatchEvent(new CustomEvent<VideoSignal>(videoEvent, { detail }));
/** Pide a Cardy que se abra en un producto. */
export const cardyEvent = 'cardnet:cardy';
export const openCardy = (detail: { productId?: string; step?: 'price' | 'welcome' }) => window.dispatchEvent(new CustomEvent(cardyEvent, { detail }));
