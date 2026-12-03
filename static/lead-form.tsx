import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { siteProducts } from '../lib/site-catalog';
import { countries, waLink } from '../lib/cardnet';
import { track } from '../lib/analytics';

const lines = ['Cloud Cardnet', 'DOOH', 'Doorway Virtual', 'Inteligencia Artificial', 'NOCASH', 'Centinela Remota', 'Doorway Cortex'];

/** Formulario corto: 3 campos (precio) o 4 campos con país (Contacto). Envía por WhatsApp al número de leads. */
export default function LeadForm({ product, withCountry, compact }: { product?: string; withCountry?: boolean; compact?: boolean }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(product ?? '');
  const [country, setCountry] = useState('Paraguay');
  const [sent, setSent] = useState(false);
  const options = withCountry ? lines : siteProducts.map(item => item.name);
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 7 || !service) return;
    const text = `Hola, soy ${name.trim()} (WhatsApp ${phone.trim()}${withCountry ? `, ${country}` : ''}). Vengo del sitio web de Cardnet y quiero el precio de ${service}.`;
    track('lead_submitted', { product: service });
    track('whatsapp_click', { product: service, origin: 'lead_form' });
    window.open(waLink(text), '_blank', 'noopener');
    setSent(true);
  }
  if (sent) return <p className="lead-form-done" role="status">¡Listo! Se abrió WhatsApp con tus datos: tocá enviar y te respondemos con el valor para tu caso.</p>;
  return <form className={`lead-form${compact ? ' is-compact' : ''}`} onSubmit={submit}>
    <label>Nombre<input required autoComplete="name" value={name} onChange={e => setName(e.target.value)} placeholder="Tu nombre"/></label>
    <label>WhatsApp<input required type="tel" autoComplete="tel" inputMode="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+595 9xx xxx xxx"/></label>
    {withCountry && <label>País<select value={country} onChange={e => setCountry(e.target.value)}>{countries.map(c => { const label = c.country.replace(' (casa central)', ''); return <option key={label}>{label}</option>; })}</select></label>}
    <label>¿En qué servicio estás interesado?<select required value={service} onChange={e => setService(e.target.value)}><option value="" disabled>Elegí un servicio</option>{options.map(option => <option key={option}>{option}</option>)}</select></label>
    <button type="submit"><Send size={15}/> Enviar por WhatsApp</button>
  </form>;
}
