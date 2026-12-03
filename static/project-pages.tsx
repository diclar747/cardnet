import { ArrowLeft, ArrowUpRight, Bot, Check, Clock3, MessageCircle, Play, Tag } from 'lucide-react';
import { institutionalPages, productUrl, siteProducts, type SiteProduct } from '../lib/site-catalog';
import { mediaForModule, galleryFor, media } from '../lib/media';
import { contentFor, familyProducts, priceFor, productBySlug, publicPrice, videoLabels, type ProductContent } from '../lib/content';
import { approved } from '../lib/validation';
import { company, hiring, institutionalSeo, privacy, terms } from '../lib/institutional';
import { countries, productWhatsapp, waLink } from '../lib/cardnet';
import { openCardy, track } from '../lib/analytics';
import ProjectVideo from './project-video';
import ProductDetail from './product-detail';
import LeadForm from './lead-form';
import { ProductsPage, SolutionsPage } from './site-sections';

function SiteHeader() {
  return <header className="cn-app-header site-header"><a className="cn-app-brand" href="/"><img src="/pwa/icon-192-blue.png" alt=""/><span>CARDNET<small>CONNECTED TECHNOLOGY</small></span></a>
    <nav aria-label="Navegación principal"><a href="/soluciones/">Soluciones</a><a href="/productos/">Productos</a><a href="/como-contratamos/">Cómo contratamos</a><a href="/empresa/">Empresa</a><a className="site-header-cta" href="/contacto/">Contacto</a></nav></header>;
}

function waClick(product?: string) { track('whatsapp_click', { product: product ?? 'general', origin: 'page' }); }

function StickyActions({ product }: { product?: SiteProduct }) {
  return <div className="cn-sticky-actions" role="region" aria-label="Acciones rápidas">
    <button className="is-primary" onClick={() => openCardy({ productId: product?.id, step: 'price' })}><Tag size={15}/> Quiero un precio</button>
    <a href={productWhatsapp(product?.name)} target="_blank" rel="noopener noreferrer" onClick={() => waClick(product?.name)}><MessageCircle size={15}/> WhatsApp</a>
    {product && contentFor(product).videos.length > 0 ? <a href="#video"><Play size={15}/> Ver video</a> : <a href="/productos/"><ArrowLeft size={15}/> Ver catálogo</a>}
  </div>;
}

function Body({ content }: { content: ProductContent }) {
  return <div className="cn-article">
    {content.body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    {content.bullets?.map((list, index) => <div className="cn-article-list" key={index}>{list.title && <h3>{list.title}</h3>}<ul>{list.items.map(item => <li key={item}><Check size={15}/>{item}</li>)}</ul></div>)}
    {content.disclaimer && <p className="cn-disclaimer">{content.disclaimer}</p>}
  </div>;
}

function Chips({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return <div className="cn-chips"><h3>{title}</h3><div>{items.map(item => <span key={item}>{item}</span>)}</div></div>;
}

export function ProductCards({ products }: { products: SiteProduct[] }) {
  return <div className="cn-product-grid">{products.map(item => <article className="cn-product" key={item.id}><a href={productUrl(item)} className="cn-product-photo"><img src={mediaForModule(item.imageId)} alt={`Imagen conceptual de ${item.name}`} loading="lazy" width="800" height="450"/><span>{item.category}</span></a><a href={productUrl(item)} className="cn-product-copy"><h3>{item.name}<ArrowUpRight size={17}/></h3><p>{item.description}</p><small>Ver ficha<span>{contentFor(item).videos.length ? 'Con video' : 'Ficha'}</span></small></a></article>)}</div>;
}

function ProductView({ product }: { product: SiteProduct }) {
  const content = contentFor(product);
  const published = publicPrice(product.id);
  const price = published ? priceFor(product) : undefined;
  const family = familyProducts(product.slug);
  const related = siteProducts.filter(item => item.category === product.category && item.id !== product.id && !family.includes(item)).slice(0, 3);
  return <>
    <section className="cn-detail-hero"><img src={mediaForModule(product.imageId)} alt={`Imagen conceptual de ${product.name}`}/><div className="cn-detail-overlay"><span className="cn-kicker">{product.category}</span><h1>{product.name}</h1><p>{content.meta || product.description}</p>
      <div className="cn-detail-actions"><button className="cn-primary" onClick={() => openCardy({ productId: product.id, step: 'price' })}>Quiero un precio</button>
        <a className="cn-glass-button" href={productWhatsapp(product.name)} target="_blank" rel="noopener noreferrer" onClick={() => waClick(product.name)}>WhatsApp <ArrowUpRight size={16}/></a>
        {content.videos.length > 0 && <a className="cn-glass-button" href="#video"><Play size={15}/> Ver video</a>}</div></div></section>
    {price && <div className="cn-price-box"><Tag size={18}/><div><strong>Precio publicado</strong><p>{published}</p></div></div>}
    <section className="cn-product-layout">
      <div>
        <Body content={content}/>
        <Chips title="Sectores donde aplica" items={content.sectors}/>
        <Chips title="Ideal para" items={content.idealFor}/>
      </div>
      <aside className="cn-cardy-card" aria-label="Resumen de Cardy">
        <span className="cn-kicker"><Bot size={14}/> CARDY TE LO RESUME</span>
        <ol>{content.cardy.map(line => <li key={line}>{line}</li>)}</ol>
        {content.cardyMenu && <div className="cn-cardy-menu">{content.cardyMenu.map(item => <span key={item}>{item}</span>)}</div>}
        <button onClick={() => openCardy({ productId: product.id })}><Bot size={15}/> Que Cardy me lo cuente</button>
      </aside>
    </section>
    <section id="video" className="cn-video-section"><h2>{content.videos.length > 1 ? 'Videos' : 'Video'}</h2>
      <ProjectVideo productId={product.id} name={product.name} videos={content.videos} labels={videoLabels(content)} gallery={galleryFor(product.imageId)}/></section>
    {family.length > 0 && <section className="cn-family"><h2>Soluciones {product.name}</h2><ProductCards products={family}/></section>}
    {product.slug === 'doorway-home' && <section id="doorway-car" className="cn-variant"><span className="cn-kicker">VARIANTE EN DEFINICIÓN</span><h2>Doorway Car</h2>
      <p>La variante de Doorway Home para tu vehículo y garaje. Estamos definiendo con Cardnet qué funciones corresponden a Home y cuáles a Car; mientras tanto, un asesor te cuenta el alcance actual.</p>
      <a className="cn-primary" href={productWhatsapp('Doorway Car')} target="_blank" rel="noopener noreferrer" onClick={() => waClick('Doorway Car')}><MessageCircle size={15}/> Consultar por Doorway Car</a></section>}
    <ProductDetail id={product.id} name={product.name}/>
    <section className="cn-quote"><div><h2>¿Cuánto cuesta para tu operación?</h2><p>{approved.sinInversiones ? 'Sin inversión inicial: un' : 'Un'} servicio mensual según el tamaño de tu operación. Dejanos tus datos y te enviamos el valor por WhatsApp.</p></div><LeadForm product={product.name}/></section>
    {related.length > 0 && <section className="cn-family"><h2>También te puede interesar</h2><ProductCards products={related}/></section>}
  </>;
}

function FamilyView({ slug }: { slug: string }) {
  const content = contentFor({ slug });
  const products = familyProducts(slug);
  return <>
    <section className="cn-detail-hero"><img src={media('health')} alt="Imagen conceptual de Doorway Cortex"/><div className="cn-detail-overlay"><span className="cn-kicker">IA POR WHATSAPP</span><h1>Doorway Cortex</h1><p>{content.meta}</p>
      <div className="cn-detail-actions"><button className="cn-primary" onClick={() => openCardy({})}>Que me guíe Cardy</button><a className="cn-glass-button" href={productWhatsapp('Doorway Cortex')} target="_blank" rel="noopener noreferrer" onClick={() => waClick('Doorway Cortex')}>WhatsApp <ArrowUpRight size={16}/></a></div></div></section>
    <section className="cn-product-layout"><div><Body content={content}/></div>
      <aside className="cn-cardy-card"><span className="cn-kicker"><Bot size={14}/> CARDY</span><ol>{content.cardy.map(line => <li key={line}>{line}</li>)}</ol><div className="cn-cardy-menu">{content.cardyMenu?.map(item => <span key={item}>{item}</span>)}</div></aside></section>
    <section className="cn-family"><h2>Soluciones Doorway Cortex</h2><ProductCards products={products}/></section>
  </>;
}

function Hiring() {
  return <div className="cn-institutional">
    <h2>Qué incluye el servicio</h2><ul className="cn-check-grid">{hiring.includes.map(item => <li key={item}><Check size={15}/>{item}</li>)}</ul>
    <h2>Cronograma de implementación</h2><p className="cn-muted">Media de cada servicio.</p>
    <table className="cn-table"><thead><tr><th>Etapa</th><th>Descripción</th><th>Duración estimada</th></tr></thead><tbody>{hiring.schedule.map(([stage, detail, time], index) => <tr key={stage} className={index === hiring.schedule.length - 1 ? 'is-total' : ''}><td>{stage}</td><td>{detail}</td><td>{time}</td></tr>)}</tbody></table>
    {approved.sinInversiones ? <><h2>Inversión: SIN INVERSIONES (*)</h2><p>{hiring.investment}</p><p className="cn-muted">{hiring.investmentNote}</p></>
      : <><h2>Inversión</h2><p>Nuestras soluciones operan bajo modelo de servicio mensual. Las condiciones de inversión se detallan en la propuesta según tu operación; los productos con componentes físicos se cotizan por separado.</p></>}
    <h2>Precios</h2><p>{hiring.prices}</p><button className="cn-primary" onClick={() => openCardy({ step: 'price' })}>Quiero un precio</button>
    <h2>Condiciones de pago</h2><ul className="cn-plain-list">{hiring.payment.map(item => <li key={item}>{item}</li>)}</ul>
    <h2>Soporte</h2><p>{hiring.support}</p>
  </div>;
}

function Contact() {
  return <div className="cn-institutional">
    <div className="cn-product-grid">{countries.map(c => <article className="cn-product cn-country" key={c.country}><h3>{c.flag} {c.country}</h3><p>{c.city}{c.address ? ` · ${c.address}` : ''}</p>{c.phones.map(([label, phone]) => <a key={phone} className="cn-primary" href={waLink('Hola, vengo del sitio web de Cardnet y quiero más información.', phone)} target="_blank" rel="noopener noreferrer" onClick={() => waClick(c.country)}><MessageCircle size={15}/> {label}</a>)}</article>)}</div>
    <h2>Escribinos</h2><LeadForm withCountry/>
    <p className="cn-muted"><Clock3 size={14}/> Horario de atención: lunes a viernes, horario comercial. El asistente Cardy responde consultas generales 24/7.</p>
  </div>;
}

function Company() {
  return <div className="cn-institutional">
    <h2>Nuestra historia</h2>{company.history.map(p => <p key={p}>{p}</p>)}
    <h2>Nuestro objetivo</h2><p>{company.goal}</p>
    <h2>Nuestros números</h2><ul className="cn-check-grid">{company.numbers.map(item => <li key={item}><Check size={15}/>{item}</li>)}</ul>
    <h2>Socios y aliados</h2><p>{company.partners}</p>
    <p className="cn-motto">«{company.motto}»</p>
  </div>;
}

function Sections({ items }: { items: { title: string; text: string }[] }) {
  return <div className="cn-institutional">{items.map(item => <section key={item.title}><h2>{item.title}</h2><p>{item.text}</p></section>)}</div>;
}

export function ProjectPage({ slug }: { slug: string }) {
  const product = productBySlug(slug);
  const seo = institutionalSeo[slug];
  const page = institutionalPages[slug as keyof typeof institutionalPages];
  return <div className="corporate-site cn-app cn-site-page"><SiteHeader/>
    <main className="cn-app-main">
      {product ? <ProductView product={product}/> : slug === 'doorway-cortex' ? <FamilyView slug={slug}/> :
      slug === 'soluciones' ? <SolutionsPage/> : slug === 'productos' ? <ProductsPage/> :
      <section className="cn-saved-heading"><h1>{seo?.h1 ?? page?.title}</h1><p>{seo?.lead ?? page?.description}</p>
        {slug === 'como-contratamos' && <Hiring/>}
        {slug === 'contacto' && <Contact/>}
        {slug === 'empresa' && <Company/>}
        {slug === 'privacidad' && <Sections items={privacy}/>}
        {slug === 'terminos' && <Sections items={terms}/>}
      </section>}
      <ProjectLinks/>
    </main>
    <StickyActions product={product}/>
  </div>;
}

export function ProjectLinks() {
  return <footer className="project-footer"><nav className="project-links" aria-label="Información de CARDNET">
    <a href="/">Inicio</a><a href="/soluciones/">Soluciones</a><a href="/productos/">Productos</a><a href="/doorway-virtual/">Doorway Virtual</a><a href="/doorway-cortex/">Doorway Cortex</a><a href="/como-contratamos/">Cómo contratamos</a><a href="/contacto/">Contacto</a><a href="/empresa/">Empresa</a><a href="/privacidad/">Privacidad</a><a href="/terminos/">Términos</a>
  </nav><p>© CARDNET Ltda. · Innovación. Seguridad. Tecnología. · Paraguay · Brasil · Argentina · Uruguay</p></footer>;
}
