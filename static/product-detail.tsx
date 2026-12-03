import { Check, Info } from 'lucide-react';
import { detailFor } from '../lib/catalog-details';
import { approved, redactRules } from '../lib/validation';

export default function ProductDetail({ id, name }: { id: string; name: string }) {
  const detail = detailFor(id);
  const rules = redactRules(detail.rules);
  const hidRules = (rules?.length ?? 0) < (detail.rules?.length ?? 0);
  if (!detail.scope.length && !detail.modules?.length) return null;
  return <>
    {detail.scope.length > 0 && <section className="cn-detail-full" aria-labelledby={`incluye-${id}`}>
      <span className="cn-kicker">ALCANCE COMPLETO</span>
      <h2 id={`incluye-${id}`}>Todo lo que incluye {name}</h2>
      <ul className="cn-scope-grid">{detail.scope.map(item => <li key={item}><Check size={16}/>{item}</li>)}</ul>
    </section>}
    {detail.modules && <section className="cn-detail-full" aria-labelledby={`modulos-${id}`}>
      <span className="cn-kicker">{detail.modules.length} SUBMÓDULOS</span>
      <h2 id={`modulos-${id}`}>Módulos integrales</h2>
      <ol className="cn-module-list">{detail.modules.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, '0')}</span>{item}</li>)}</ol>
    </section>}
    {rules && rules.length > 0 && <section className="cn-detail-full" aria-labelledby={`reglas-${id}`}>
      <span className="cn-kicker">REGLAS CONFIGURABLES</span>
      <h2 id={`reglas-${id}`}>Condiciones de referencia</h2>
      <ul className="cn-rule-list">{rules.map(item => <li key={item}>{item}</li>)}</ul>
      <p className="cn-detail-small">Valores de referencia: se ajustan a cada operación al contratar.{hidRules && !approved.reglasComerciales ? ' Los porcentajes de recargos, retenciones y comisiones se detallan en la propuesta.' : ''}</p>
    </section>}
    {detail.note && <div className="cn-scope-note"><Info size={18}/><p>{detail.note}</p></div>}
  </>;
}
