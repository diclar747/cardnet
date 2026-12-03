import { useEffect, useState } from 'react';
import { analyticsConfigured, loadAnalytics, setConsent, storedConsent } from '../lib/analytics';

/** Aviso de cookies antes de activar GA4 (§44). Solo aparece si hay un ID de GA4 configurado. */
export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!analyticsConfigured()) return;
    const consent = storedConsent();
    if (consent === 'granted') loadAnalytics();
    // El consentimiento vive en localStorage: solo se puede leer después de hidratar.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    else if (!consent) setVisible(true);
  }, []);
  if (!visible) return null;
  return <div className="cookie-banner" role="dialog" aria-label="Aviso de cookies">
    <p>Usamos cookies analíticas para mejorar el sitio. Podés aceptarlas o seguir sin ellas. <a href="/privacidad/">Ver aviso de privacidad</a></p>
    <div><button onClick={() => { setConsent('denied'); setVisible(false); }}>Rechazar</button><button className="is-primary" onClick={() => { setConsent('granted'); setVisible(false); }}>Aceptar</button></div>
  </div>;
}
