import { useEffect, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { siteProducts } from '../lib/site-catalog';
import { categories } from '../lib/catalog';
import { needs, solutionLines } from '../lib/cardnet';
import { planFamilies } from '../lib/families';
import { media } from '../lib/media';
import { ProductCards } from './project-pages';

/** /soluciones/ — las seis líneas del Plan Maestro + Doorway Cortex. */
export function SolutionsPage() {
  return <>
    <section className="cn-saved-heading"><span className="cn-kicker">LÍNEAS DE SOLUCIÓN</span><h1>Seis líneas. Un mismo ecosistema.</h1>
      <p>Nube, publicidad digital, accesos con QR y biometría, inteligencia artificial, pagos sin efectivo y seguridad, más asistentes de IA por WhatsApp.</p></section>
    <div className="cs-lines cn-lines-page">{solutionLines.map(line => <a className="cs-feature" key={line.slug} href={`/${line.slug}/`}><img src={media(line.image)} alt={`Imagen conceptual de ${line.name}`} width={1536} height={1024} loading="lazy" decoding="async"/><div className="cs-feature-copy"><span>{line.slug === 'doorway-cortex' ? 'FAMILIA DE SOLUCIONES' : 'LÍNEA CARDNET'}</span><h3>{line.name}</h3><p>{line.text}</p><div><span>Ver solución</span><ArrowUpRight size={18}/></div></div></a>)}</div>
    <section className="cn-family"><h2>Familias de productos</h2>
      <div className="cn-family-list">{planFamilies.map(family => <a key={family.key} href={`/productos/?familia=${family.key}`}><strong>{family.name}</strong><span>{family.text}</span><small>{family.ids.length} soluciones <ArrowUpRight size={14}/></small></a>)}</div></section>
  </>;
}

const all = '';
/** /productos/ — catálogo filtrable por familia, sector y necesidad. */
export function ProductsPage() {
  const [family, setFamily] = useState(all);
  const [sector, setSector] = useState(all);
  const [need, setNeed] = useState(all);
  const [query, setQuery] = useState('');
  useEffect(() => {
    // Los filtros llegan por la URL (?familia=, ?sector=, ?necesidad=) solo en el navegador.
    const params = new URLSearchParams(window.location.search);
    /* eslint-disable react-hooks/set-state-in-effect -- sincroniza la URL después de hidratar */
    setFamily(params.get('familia') ?? all); setSector(params.get('sector') ?? all); setNeed(params.get('necesidad') ?? all);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);
  function update(next: { familia?: string; sector?: string; necesidad?: string }) {
    const params = new URLSearchParams(window.location.search);
    for (const [key, value] of Object.entries(next)) if (value) params.set(key, value); else params.delete(key);
    const search = params.toString();
    history.replaceState(null, '', `/productos/${search ? `?${search}` : ''}`);
  }
  const needIds = needs.find(item => item.label === need)?.ids;
  const familyIds = planFamilies.find(item => item.key === family)?.ids;
  const text = query.trim().toLocaleLowerCase('es');
  const products = siteProducts.filter(product => (!familyIds || familyIds.includes(product.id)) && (!sector || product.category === sector)
    && (!needIds || needIds.includes(product.id)) && `${product.name} ${product.description} ${product.category}`.toLocaleLowerCase('es').includes(text));
  const active = Boolean(family || sector || need || query);
  return <>
    <section className="cn-saved-heading"><span className="cn-kicker">CATÁLOGO</span><h1>Productos Cardnet</h1>
      <p>{siteProducts.length} soluciones. Filtrá por familia, sector o necesidad y entrá a la ficha de cada una.</p></section>
    <div className="cn-filters" role="search">
      <label><span>Familia</span><select value={family} onChange={e => { setFamily(e.target.value); update({ familia: e.target.value }); }}><option value={all}>Todas</option>{planFamilies.map(item => <option key={item.key} value={item.key}>{item.name}</option>)}</select></label>
      <label><span>Sector</span><select value={sector} onChange={e => { setSector(e.target.value); update({ sector: e.target.value }); }}><option value={all}>Todos</option>{categories.filter(item => item !== 'Todas').map(item => <option key={item}>{item}</option>)}</select></label>
      <label><span>Necesidad</span><select value={need} onChange={e => { setNeed(e.target.value); update({ necesidad: e.target.value }); }}><option value={all}>Todas</option>{needs.map(item => <option key={item.label} value={item.label}>{item.icon} {item.label}</option>)}</select></label>
      <label className="cn-filter-search"><span>Buscar</span><span className="cn-filter-input"><Search size={16}/><input value={query} placeholder="Nombre o palabra clave" aria-label="Buscar productos" onChange={e => setQuery(e.target.value)}/></span></label>
      {active && <button className="cn-filter-clear" onClick={() => { setFamily(all); setSector(all); setNeed(all); setQuery(''); update({ familia: '', sector: '', necesidad: '' }); }}><X size={14}/> Limpiar</button>}
    </div>
    <p className="cn-result-count" aria-live="polite">{products.length} {products.length === 1 ? 'solución' : 'soluciones'}</p>
    {products.length ? <ProductCards products={products}/> : <p className="cn-muted">No hay soluciones con esa combinación. Probá con otro filtro o preguntale a Cardy.</p>}
  </>;
}
