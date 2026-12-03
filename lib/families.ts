// Familias del Plan Maestro (§03 a §07): agrupan el catálogo de /productos/.
export const planFamilies: { key: string; name: string; text: string; ids: string[] }[] = [
  { key: 'cloud-publicidad-ia', name: 'Cloud, publicidad e inteligencia', text: 'Infraestructura digital, comunicación visual y análisis inteligente.', ids: ['cloud', 'dooh', 'ai'] },
  { key: 'doorway-virtual', name: 'Doorway Virtual · accesos y control', text: 'Entradas, salidas, visitas, asistencia y operaciones con QR y biometría.', ids: ['access', 'bus', 'works', 'delivery', 'rounds', 'parking', 'club', 'buildings', 'school', 'home', 'visits', 'events', 'attendance', 'smart'] },
  { key: 'finanzas-seguridad', name: 'Finanzas y seguridad', text: 'Pagos digitales y soluciones de protección.', ids: ['nocash', 'sentinel'] },
  { key: 'doorway-especializadas', name: 'Doorway · soluciones especializadas', text: 'Movilidad, estacionamientos, alertas y biometría.', ids: ['trip', 'parking-2', 'toll', 'biopoint', 'city', 'parking-3', 'parking-4', 'insurance-alert', 'road', 'doorvi', 'doorvi-home', 'bioquant'] },
  { key: 'cortex', name: 'Doorway Cortex · IA conversacional', text: 'Servicios conversacionales y automatización sobre WhatsApp.', ids: ['barber', 'biopass', 'spaces', 'pharmacy', 'hospital', 'biopass-enterprise', 'medical', 'appointments', 'insurance'] },
];
export const familyOf = (id: string) => planFamilies.find(family => family.ids.includes(id));
