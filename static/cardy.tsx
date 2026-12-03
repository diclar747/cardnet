import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Bot, Volume2, VolumeX, X } from 'lucide-react';
import { productUrl, type SiteProduct } from '../lib/site-catalog';
import { cardyAnswers, needs, productWhatsapp } from '../lib/cardnet';
import { contentFor, priceFor, productById, productBySlug, videoLabels } from '../lib/content';
import { cardyEvent, track, videoEvent, type VideoSignal } from '../lib/analytics';
import ProjectVideo from './project-video';
import LeadForm from './lead-form';

type Mode = 'text' | 'voice' | 'videos';
type Step =
  | { kind: 'welcome' } | { kind: 'mode' } | { kind: 'needs' }
  | { kind: 'products'; need: number }
  | { kind: 'product'; id: string; shown: number }
  | { kind: 'video'; id: string }
  | { kind: 'after'; id: string }
  | { kind: 'price'; id?: string }
  | { kind: 'implementation'; id?: string };
type Message = { from: 'bot' | 'user'; text: string };

const greeting = '¡Hola! 👋 Soy Cardy, tu asistente en Cardnet. ¿Cómo preferís recorrer la página?';
const pageIntros: Record<string, string[]> = {
  'como-contratamos': [
    'Contratar es fácil: 20 minutos de evaluación, 35 de instalación de la APP y 35 de capacitación. En unas 2 horas ya está funcionando.',
    'Todo incluye APP, portal administrativo, reportes en línea y soporte de nuestros equipos en los 4 países.',
    '¿Ya tenés un servicio en mente? Te llevo al catálogo o te comunico con un asesor por WhatsApp.',
  ],
  contacto: ['¿Preferís escribir directo? Tocá el WhatsApp de tu país y decinos de qué servicio se trata. Si no sabés cuál te conviene, yo te ayudo a elegirlo.'],
};
const seenKey = 'cardnet.cardy-seen.v1';

export default function Cardy({ slug = '' }: { slug?: string }) {
  const pageProduct = productBySlug(slug);
  const [open, setOpen] = useState(false);
  const [bubble, setBubble] = useState(false);
  const [mode, setMode] = useState<Mode>('text');
  const [step, setStep] = useState<Step>({ kind: 'welcome' });
  const [log, setLog] = useState<Message[]>([]);
  const body = useRef<HTMLDivElement>(null);
  const modeRef = useRef(mode);
  useEffect(() => { modeRef.current = mode; }, [mode]);

  const speak = useCallback((text: string) => {
    if (modeRef.current !== 'voice' || !('speechSynthesis' in window) || document.querySelector('[data-cardnet-video=open]')) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text.replace(/[^\p{L}\p{N}\s.,:;¿?¡!%+()-]/gu, ''));
    utterance.lang = 'es-PY';
    window.speechSynthesis.speak(utterance);
  }, []);
  const say = useCallback((...texts: string[]) => { setLog(current => [...current, ...texts.map(text => ({ from: 'bot' as const, text }))]); speak(texts.join(' ')); }, [speak]);
  const answer = (text: string) => setLog(current => [...current, { from: 'user', text }]);
  const silence = () => window.speechSynthesis?.cancel();

  useEffect(() => { body.current?.scrollTo({ top: body.current.scrollHeight, behavior: 'smooth' }); }, [log, step]);
  useEffect(() => () => silence(), []);
  useEffect(() => {
    try { if (!localStorage.getItem(seenKey)) { const timer = window.setTimeout(() => setBubble(true), 2500); return () => clearTimeout(timer); } } catch { /* sin almacenamiento */ }
  }, []);

  const showProduct = useCallback((product: SiteProduct, viaVideo = false) => {
    const content = contentFor(product);
    if (viaVideo || modeRef.current === 'videos') {
      setStep(content.videos.length ? { kind: 'video', id: product.id } : { kind: 'product', id: product.id, shown: Math.max(1, content.cardy.length) });
      say(content.videos.length ? cardyAnswers.videoStart : `${cardyAnswers.noVideo} ${content.cardy.join(' ')}`);
      if (content.videos.length) silence();
      return;
    }
    setStep({ kind: 'product', id: product.id, shown: 1 });
    say(content.cardy[0] ?? product.description);
  }, [say]);

  // Abrir Cardy desde la página (botón «Quiero un precio», etc.) o al terminar un video de la ficha.
  useEffect(() => {
    const onCardy = (event: Event) => {
      const { productId, step: target } = (event as CustomEvent<{ productId?: string; step?: string }>).detail ?? {};
      const product = productById(productId);
      start();
      if (target === 'price') { askPrice(product); return; }
      if (product) showProduct(product);
    };
    const onVideo = (event: Event) => {
      const { state, productId } = (event as CustomEvent<VideoSignal>).detail;
      if (state === 'play') { silence(); return; }
      setOpen(true); setBubble(false);
      setStep({ kind: 'after', id: productId });
      say(cardyAnswers.afterVideo);
    };
    window.addEventListener(cardyEvent, onCardy);
    window.addEventListener(videoEvent, onVideo);
    return () => { window.removeEventListener(cardyEvent, onCardy); window.removeEventListener(videoEvent, onVideo); };
  });

  function start() {
    setOpen(true); setBubble(false);
    try { localStorage.setItem(seenKey, '1'); } catch { /* sin almacenamiento */ }
    track('cardy_started', { page: slug || 'home' });
    if (!log.length) setLog([{ from: 'bot', text: greeting }]);
  }
  function close() { silence(); setOpen(false); }
  function chooseMode(next: Mode, label: string) {
    answer(label); setMode(next); modeRef.current = next;
    if (next === 'voice') { track('cardy_mode_voice'); say(cardyAnswers.voiceOn); }
    if (pageProduct) { showProduct(pageProduct); return; }
    const intro = pageIntros[slug];
    if (intro) say(...intro);
    setStep({ kind: 'needs' });
    say('¿Qué te interesa resolver?');
  }
  function askPrice(product?: SiteProduct) {
    if (product) track('price_requested', { product: product.name });
    setStep({ kind: 'price', id: product?.id });
    const price = product && priceFor(product);
    say(price ?? cardyAnswers.genericPrice);
  }
  function whatsapp(product?: SiteProduct) {
    track('whatsapp_click', { product: product?.name ?? 'general', origin: 'cardy' });
    window.open(productWhatsapp(product?.name), '_blank', 'noopener');
  }

  const current = 'id' in step ? productById(step.id) : undefined;
  const content = current ? contentFor(current) : undefined;
  const options: { label: string; run: () => void; primary?: boolean; href?: string }[] = [];
  const productActions = (product: SiteProduct) => {
    const c = contentFor(product);
    if (c.videos.length) options.push({ label: '▶ Ver video', primary: true, run: () => { answer('Ver video'); showProduct(product, true); } });
    options.push({ label: 'Precio', run: () => { answer('Precio'); askPrice(product); } });
    options.push({ label: 'Hablar con una persona', run: () => { answer('Hablar con una persona'); whatsapp(product); } });
    options.push({ label: 'Ver ficha completa', href: productUrl(product), run: () => undefined });
  };

  if (step.kind === 'welcome') {
    options.push({ label: 'Que me guíes', primary: true, run: () => { answer('Que me guíes'); setStep({ kind: 'mode' }); say('Perfecto. ¿Cómo preferís que te cuente: escrito, con voz, o solo videos?'); } });
    options.push({ label: 'Explorar solo', href: '/productos/', run: () => undefined });
    options.push({ label: 'Solo videos', run: () => chooseMode('videos', 'Solo videos') });
  } else if (step.kind === 'mode') {
    options.push({ label: 'Escrito', primary: true, run: () => chooseMode('text', 'Escrito') });
    options.push({ label: 'Con voz 🔊', run: () => chooseMode('voice', 'Con voz') });
    options.push({ label: 'Solo videos', run: () => chooseMode('videos', 'Solo videos') });
  } else if (step.kind === 'needs') {
    needs.forEach((need, index) => options.push({ label: `${need.icon} ${need.label}`, run: () => { answer(need.label); setStep({ kind: 'products', need: index }); say(`Estas son las soluciones de ${need.label.toLowerCase()}. ¿Cuál te cuento?`); } }));
    options.push({ label: 'Ver todo el catálogo', href: '/productos/', run: () => undefined });
  } else if (step.kind === 'products') {
    needs[step.need].ids.map(id => productById(id)).filter((item): item is SiteProduct => Boolean(item))
      .forEach(product => options.push({ label: product.name, run: () => { answer(product.name); showProduct(product); } }));
    options.push({ label: '← Otros temas', run: () => { setStep({ kind: 'needs' }); say('¿Qué otro tema te interesa?'); } });
  } else if (step.kind === 'product' && current && content) {
    if (step.shown < content.cardy.length) options.push({ label: 'Seguir leyendo', primary: !content.videos.length, run: () => { answer('Seguir leyendo'); setStep({ ...step, shown: step.shown + 1 }); say(content.cardy[step.shown]); } });
    productActions(current);
    options.push({ label: 'Ver otro producto', run: () => { answer('Ver otro producto'); setStep({ kind: 'needs' }); say('¿Qué te interesa resolver?'); } });
  } else if (step.kind === 'after' && current) {
    options.push({ label: 'Quiero un precio', primary: true, run: () => { answer('Quiero un precio'); askPrice(current); } });
    options.push({ label: '¿Cómo se implementa?', run: () => { answer('¿Cómo se implementa?'); setStep({ kind: 'implementation', id: current.id }); say(cardyAnswers.implementation); } });
    options.push({ label: 'Tengo una consulta', run: () => { answer('Tengo una consulta'); whatsapp(current); } });
    options.push({ label: 'Ver otro producto', run: () => { answer('Ver otro producto'); setStep({ kind: 'needs' }); say('¿Qué te interesa resolver?'); } });
  } else if (step.kind === 'price' || step.kind === 'implementation') {
    if (step.kind === 'implementation') options.push({ label: 'Quiero un precio', primary: true, run: () => { answer('Quiero un precio'); askPrice(current); } });
    options.push({ label: 'Hablar con una persona', run: () => { answer('Hablar con una persona'); whatsapp(current); } });
    options.push({ label: 'Ver otro producto', run: () => { answer('Ver otro producto'); setStep({ kind: 'needs' }); say('¿Qué te interesa resolver?'); } });
  }

  return <>
    {!open && bubble && <div className="cardy-bubble" role="status"><button onClick={() => setBubble(false)} aria-label="Cerrar saludo"><X size={13}/></button><p>¡Hola! Soy Cardy. ¿Querés que te guíe o preferís explorar solo?</p><button className="cardy-bubble-cta" onClick={start}>Que me guíes</button></div>}
    <button className="cardy-launch" onClick={() => (open ? close() : start())} aria-expanded={open}><Bot size={20}/> Cardy</button>
    {open && <section className="cardy-panel" aria-label="Asistente Cardy">
      <header><Bot size={23}/><div><strong>Cardy</strong><small>Tu asistente en Cardnet</small></div>
        {mode === 'voice' ? <button onClick={() => { silence(); setMode('text'); }} aria-label="Silenciar a Cardy" title="Silenciar"><VolumeX size={18}/></button> : <button onClick={() => { setMode('voice'); track('cardy_mode_voice'); }} aria-label="Activar voz" title="Activar voz"><Volume2 size={18}/></button>}
        <button onClick={close} aria-label="Cerrar Cardy"><X size={18}/></button></header>
      <div className="cardy-content" ref={body} aria-live="polite">
        {log.map((message, index) => <p key={index} className={`cardy-msg is-${message.from}`}>{message.text}</p>)}
        {step.kind === 'video' && current && content && <ProjectVideo compact productId={current.id} name={current.name} videos={content.videos} labels={videoLabels(content)}/>}
        {step.kind === 'video' && current && <button className="cardy-skip" onClick={() => { setStep({ kind: 'after', id: current.id }); say(cardyAnswers.afterVideo); }}>Ya lo vi / continuar</button>}
        {step.kind === 'price' && <LeadForm compact product={current?.name}/>}
        <div className="cardy-options">{options.map(option => option.href
          ? <a key={option.label} href={option.href}>{option.label} <ArrowUpRight size={13}/></a>
          : <button key={option.label} className={option.primary ? 'is-primary' : ''} onClick={option.run}>{option.label}</button>)}</div>
      </div>
    </section>}
  </>;
}

