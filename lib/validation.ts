// Estados de validación del Plan Maestro (§ «Datos que requieren validación»).
// Todo dato comercial, cifra o especificación que Cardnet todavía no aprobó por
// escrito queda OCULTO en el sitio y en Cardy. Para publicarlo, poné la bandera
// correspondiente en `true` y volvé a compilar: el texto original sigue en
// lib/product-content.ts, lib/institutional.ts y lib/catalog-details.ts.

export const approved = {
  /** +2.300 clientes, +2.600 servidores, +46.000 aplicaciones, 250+ ómnibus. */
  cifras: false,
  /** «SIN INVERSIONES» / «cero inversión» como promesa comercial. */
  sinInversiones: false,
  /** Multa 2 %, interés 1 % mensual, cancelación a los 60 días. */
  condicionesPago: false,
  /** Doorway Estacionamiento II: 3 % sobre la facturación. */
  precioEstacionamientoII: false,
  /** Doorway Estacionamiento III: Gs. 2.500.000 + IVA por acceso, 70 % al término, 30 días. */
  precioEstacionamientoIII: false,
  /** Centinela Remota: calibre, alcance, cobertura, tiempo de activación y «sin licencia». */
  especificacionesCentinela: false,
  /** Porcentajes de penalización, retención y comisión (Barberías, Reservas, Estacionamiento II). */
  reglasComerciales: false,
};

export type ValidationKey = keyof typeof approved;

/** Qué se ocultó y dónde: alimenta la «Lista de validación para Cardnet». */
export const validationItems: { key: ValidationKey; title: string; where: string; ask: string }[] = [
  { key: 'cifras', title: 'Cifras de la empresa', where: 'Portada (franja de números), Empresa, Cloud Cardnet, DOOH', ask: 'Confirmar +2.300 clientes activos, +2.600 servidores, +46.000 aplicaciones y 250+ ómnibus con pantallas, con fecha de corte.' },
  { key: 'sinInversiones', title: 'Promesa «Sin inversiones»', where: 'Portada, Cómo contratamos, cotizador de cada ficha, Cardy, IA, Doorway Online Control, Estacionamientos II/III, Smart City', ask: 'Confirmar si se puede prometer «sin inversión inicial» y para qué productos (los que tienen hardware se cotizan aparte).' },
  { key: 'condicionesPago', title: 'Mora y cancelación', where: 'Cómo contratamos, Términos', ask: 'Confirmar multa del 2 %, interés del 1 % mensual a prorrata y cancelación a los 60 días de impago.' },
  { key: 'precioEstacionamientoII', title: 'Precio Doorway Estacionamiento II', where: 'Ficha, Cardy, Cómo contratamos', ask: 'Confirmar «3 % sobre la facturación, sin incluir la operadora de tarjetas».' },
  { key: 'precioEstacionamientoIII', title: 'Precio Doorway Estacionamiento III', where: 'Ficha, Cardy, Cómo contratamos', ask: 'Confirmar «Gs. 2.500.000 + IVA por entrada o salida, 70 % del saldo al término, entrega en 30 días» y si aplica también el 3 % de facturación.' },
  { key: 'especificacionesCentinela', title: 'Especificaciones de Centinela Remota', where: 'Ficha y Cardy', ask: 'Confirmar proyectil de 17 mm, alcance 25 m, cobertura 2.000 m² / 50 m de perímetro, activación en 4 s y que no requiere licencia (respaldo legal).' },
  { key: 'reglasComerciales', title: 'Penalizaciones y comisiones', where: 'Fichas de Barberías, Reserva de consultas y Estacionamiento II', ask: 'Confirmar recargo del 30 % al segundo cambio, retención del 50 % por inasistencia y comisión del 3 %.' },
];

type Rule = { key: ValidationKey; slugs?: string[]; replace?: [RegExp, string][]; drop?: RegExp };

const centinela = ['centinela-remota'];
const est2 = ['doorway-estacionamiento-ii'];
const est3 = ['doorway-estacionamiento-iii'];

// Primero se reemplazan frases; después se eliminan las oraciones que sigan
// mencionando el dato pendiente.
const rules: Rule[] = [
  { key: 'cifras', replace: [[/ con \+2\.600 servidores y \+46\.000 aplicaciones/g, ''], [/más de 250 ómnibus/g, 'ómnibus']], drop: /2\.600|46\.000|2\.300|250\+|más de 250/ },
  { key: 'especificacionesCentinela', slugs: centinela, replace: [
    [/ de nailon de 17 mm/g, ' no letal'],
    [/Se activa en 4 segundos, no requiere licencia y evita/g, 'Evita'],
    [/sin licencia, /g, ''],
  ], drop: /\b25 m|17 mm|4 segundos|licencia|2\.000 m|50 m\b/ },
  { key: 'precioEstacionamientoII', slugs: est2, replace: [[/¿Te paso el costo\? Es el 3 ?% sobre tu facturación, nada más\. ?/g, '']], drop: /3 ?% (sobre|de)/i },
  { key: 'precioEstacionamientoIII', slugs: est3, drop: /2\.500\.000|3 ?% de facturación/ },
  { key: 'sinInversiones', replace: [
    [/ · SIN INVERSIONES/g, ''],
    [/ · SIN inversión en hardware obsoleto/g, ''],
    [/ ni inversión\./g, '.'],
    [/,? y sin inversión\b/g, ''],
    [/, sin inversiones\b/g, ''],
    [/ \(0 ?% riesgo\)/g, ''],
    [/: cero inversión en hardware y mantenimiento/g, ''],
  ], drop: /sin inversi|cero inversi|mínima inversión|no comprás nada|0 ?% riesgo/i },
  { key: 'reglasComerciales', slugs: ['cortex-barberias', 'cortex-reserva-consultas-medicas'], replace: [
    [/ \(el turno solo se bloquea con el pago; el no-show retiene el 50 ?%\)/g, ' (el turno solo se bloquea con el pago)'],
    [/; si no va, se retiene el 50 ?%/g, ''],
  ], drop: /(penalizaci|recargo|retenci)[^.]*\d+ ?%|\d+ ?% de penalizaci/i },
  { key: 'reglasComerciales', drop: /\d+ ?%/ },
];

// Corta solo donde hay espacio después del punto: «2.600» no es fin de oración.
const sentences = (text: string) => text.split(/(?<=[.!?…]["»”')]*)\s+/);

function applyRules(text: string, slug?: string, only?: ValidationKey[]): string {
  let out = text;
  for (const rule of rules) {
    if (approved[rule.key] || (only && !only.includes(rule.key))) continue;
    if (rule.slugs && (!slug || !rule.slugs.includes(slug))) continue;
    if (rule.key === 'reglasComerciales' && !only && !rule.slugs) continue; // el genérico solo va en las reglas de ficha
    for (const [pattern, value] of rule.replace ?? []) out = out.replace(pattern, value);
    if (rule.drop) out = sentences(out).filter(sentence => !rule.drop!.test(sentence)).join(' ');
  }
  return out.replace(/\s{2,}/g, ' ').trim();
}

/** Texto sin los datos pendientes (cadena vacía si no queda nada). */
export const redact = (text: string, slug?: string) => applyRules(text, slug);
/** Lista sin los datos pendientes (quita los elementos vacíos). */
export const redactList = (items: string[] | undefined, slug?: string) =>
  items?.map(item => redact(item, slug)).filter(Boolean);
/** Reglas comerciales de las fichas (porcentajes de penalización y comisión). */
export const redactRules = (items: string[] | undefined) =>
  items?.map(item => applyRules(item, undefined, ['reglasComerciales'])).filter(Boolean);

/** Nota que reemplaza a los datos ocultos de un producto. */
export function pendingNote(slug: string): string | undefined {
  if (!approved.especificacionesCentinela && centinela.includes(slug))
    return 'Las especificaciones técnicas (alcance, cobertura, activación y requisitos legales) se detallan en una asesoría personalizada.';
  if ((!approved.precioEstacionamientoII && est2.includes(slug)) || (!approved.precioEstacionamientoIII && est3.includes(slug)))
    return 'El precio se confirma con un asesor según la cantidad de accesos de tu estacionamiento.';
  return undefined;
}

/** Precio publicado del producto, solo si está aprobado. */
export function priceApproved(id: string) {
  if (id === 'parking-2') return approved.precioEstacionamientoII;
  if (id === 'parking-3') return approved.precioEstacionamientoIII;
  return true;
}
