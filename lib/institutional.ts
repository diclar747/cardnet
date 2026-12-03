// Páginas institucionales — Parte 5 del documento de proyecto (§41 a §44).
import { approved, redact } from './validation';

export const institutionalSeo: Record<string, { h1: string; seoTitle: string; meta: string; lead: string }> = {
  soluciones: {
    h1: 'Líneas de solución',
    seoTitle: 'Líneas de solución: Nube, DOOH, Doorway, IA, NOCASH y Centinela | Cardnet',
    meta: 'Conocé las seis líneas de Cardnet: Cloud Cardnet, DOOH, Doorway Virtual, Inteligencia Artificial, NOCASH y Centinela Remota, más Doorway Cortex por WhatsApp.',
    lead: '',
  },
  productos: {
    h1: 'Productos',
    seoTitle: 'Catálogo de productos: accesos, cobros, seguridad e IA | Cardnet',
    meta: 'Todas las soluciones de Cardnet en un catálogo filtrable por familia, sector y necesidad: estacionamientos, edificios, colegios, salud, seguridad y más.',
    lead: '',
  },
  'como-contratamos': {
    h1: 'Cómo contratamos',
    seoTitle: 'Cómo contratar: implementación en 90 minutos | Cardnet',
    meta: `Evaluación, instalación y capacitación en una sola sesión: tu servicio funciona en aproximadamente 90 minutos.${approved.sinInversiones ? ' Sin inversiones iniciales.' : ''}`,
    lead: 'Evaluación, instalación y capacitación en una sola sesión: tu servicio funciona en aproximadamente 90 minutos.',
  },
  contacto: {
    h1: 'Contacto',
    seoTitle: 'Contacto: Cardnet en Paraguay, Brasil, Argentina y Uruguay',
    meta: 'Hablemos por WhatsApp o visitanos: Asunción, Balneário Camboriú, Buenos Aires y Montevideo. Respuesta el mismo día.',
    lead: 'Estamos en cuatro países para acompañar tu operación. Escribinos por WhatsApp (respuesta el mismo día) o completá el formulario.',
  },
  empresa: {
    h1: 'Empresa',
    seoTitle: 'Empresa: 20 años de tecnología en el Mercosur | Cardnet',
    meta: 'Desde 2005 desarrollamos soluciones IoT, IA y Nube en Paraguay, Brasil, Argentina y Uruguay. Conocé nuestra historia y objetivos.',
    lead: 'Desde 2005 desarrollamos soluciones IoT, IA y Nube en Paraguay, Brasil, Argentina y Uruguay.',
  },
  privacidad: {
    h1: 'Aviso de privacidad',
    seoTitle: 'Aviso de privacidad | Cardnet',
    meta: 'Qué datos recolecta Cardnet, para qué los usa, con qué terceros trabaja y cómo ejercer tus derechos de acceso, rectificación y eliminación.',
    lead: 'Cómo tratamos los datos que nos compartís en este sitio y en nuestros servicios.',
  },
  terminos: {
    h1: 'Términos y condiciones',
    seoTitle: 'Términos y condiciones | Cardnet',
    meta: 'Alcance del catálogo, contratación, condiciones de pago y cancelación de los servicios de Cardnet Ltda.',
    lead: 'Condiciones generales para usar este sitio y contratar los servicios de Cardnet Ltda.',
  },
};

export const hiring = {
  includes: ['Aplicativo (APP)', 'Portal Administrativo', 'Configuraciones', 'Reportes en línea', 'Marcaciones con geolocalización', 'Identificación facial y huellas digitales en el celular'],
  schedule: [
    ['Evaluación inicial', 'Verificar tipo de uso', '20 minutos'],
    ['Instalación', 'Bajar el aplicativo y explicar', '35 minutos'],
    ['Capacitación', 'Explicación y test del portal', '35 minutos'],
    ['Inicio del servicio', 'Funcionando', '~90 minutos después de los pasos anteriores'],
  ],
  investment: 'Nuestras soluciones operan bajo modelo de servicio mensual, sin compra de equipos ni obras de infraestructura en la mayoría de los casos.',
  investmentNote: '(*) Aplica a las soluciones 100% digitales (software y servicios en la nube). Los productos con componentes físicos (BioPoint Pro, Centinela Remota, escáner Bio-Cuántico, pantallas DOOH) se cotizan por separado.',
  prices: 'El costo mensual depende del tamaño y tipo de tu operación. Elegí el servicio en el catálogo y tocá «Quiero un precio».'
    + [approved.precioEstacionamientoII && 'Doorway Estacionamiento II, 3% sobre facturación', approved.precioEstacionamientoIII && 'Doorway Estacionamiento III, Gs. 2.500.000 + IVA'].filter(Boolean).map((item, index, all) => `${index ? '; ' : ' Los productos con precio publicado lo muestran directamente: '}${item}${index === all.length - 1 ? '.' : ''}`).join(''),
  payment: [
    'El pago de los servicios de Cardnet Ltda. es por mes adelantado, con vencimiento el 10 de cada mes.',
    ...(approved.condicionesPago ? [
      'El no pago en fecha implica una multa del 2% y un interés del 1% mensual a prorrata.',
      'Pasados 60 días corridos de impago, se produce la cancelación del servicio.',
    ] : ['Las condiciones por atraso y cancelación se detallan en la propuesta comercial.']),
    'Medio de pago: transferencia bancaria. Te enviamos los datos de pago por factura y por WhatsApp al confirmar el pedido.',
  ],
  support: 'El portal administrativo incluye reportes en línea permanentes, y nuestro equipo acompaña la operación desde Asunción, Balneário Camboriú, Buenos Aires y Montevideo.',
};

export const company = {
  history: [
    'Cardnet nace en 2005 en Paraguay con su producto estrella CARDNET RECARGABLE, utilizado inicialmente para acceso a internet y luego para eliminar el dinero físico en escuelas y colegios. Con el tiempo habilitamos CARDNET DOOH: pantallas de TV en más de 250 ómnibus de Asunción y alrededores. Luego nos expandimos a Uruguay, Argentina y Brasil.',
    'Hoy Cardnet desarrolla productos y servicios de IoT con sus propios softwares en seis líneas: Cloud Cardnet, DOOH, Doorway Virtual, Inteligencia Artificial, NOCASH y Centinela Remota.',
  ].map(paragraph => redact(paragraph)),
  goal: 'Ser el proveedor líder de soluciones tecnológicas integrales e innovadoras para la gestión eficiente y segura de personas, activos y procesos en diversos entornos, a través del desarrollo y aplicación de tecnologías de Internet de las Cosas (IoT), Inteligencia Artificial y Cloud Computing.',
  numbers: approved.cifras
    ? ['+2.300 clientes finales activos', '+2.600 servidores automatizados', '+46.000 aplicaciones alojadas', 'Pantallas DOOH en 250+ ómnibus', 'Operación en 4 países']
    : ['Más de 20 años de trayectoria (desde 2005)', 'Operación en 4 países', 'Seis líneas de solución con software propio', 'Pantallas DOOH en ómnibus de Asunción y alrededores'],
  partners: 'Trabajamos junto a configr, midhaz e iMedicina, y con comunidades fuertes que crecen juntas: nuestro objetivo es apoyar a campeones en sus desafíos digitales.',
  motto: 'Innovación. Seguridad. Tecnología.',
};

export const privacy: { title: string; text: string }[] = [
  { title: 'Datos que recolectamos', text: 'Los que nos enviás en los formularios y en Cardy (nombre, WhatsApp, país y servicio de interés) y datos de navegación (Google Analytics y cookies analíticas), solo si aceptás las cookies. Únicamente en Cortex Bio-Pass se tratan datos de salud.' },
  { title: 'Datos de salud', text: 'Los datos de salud de Bio-Pass tienen un tratamiento diferenciado: se guardan cifrados, con acceso solo del titular y de quienes él autorice, y no se usan para ninguna otra finalidad.' },
  { title: 'Finalidad', text: 'Responder tus consultas, emitir cotizaciones y prestar el servicio contratado.' },
  { title: 'Terceros', text: 'YouTube (videos incrustados en modo youtube-nocookie, que se cargan solo cuando tocás reproducir), Google Analytics y proveedores de WhatsApp Business API. Al abrir WhatsApp continuás en un servicio externo.' },
  { title: 'Tus derechos', text: 'Podés solicitar acceso, rectificación o eliminación de tus datos por WhatsApp o por los canales publicados en Contacto.' },
  { title: 'Cookies', text: 'Las cookies analíticas se activan solo después de que las aceptás en el aviso de cookies. Las preferencias del sitio (tema, soluciones guardadas) quedan en tu dispositivo.' },
];

export const terms: { title: string; text: string }[] = [
  { title: 'Alcance del catálogo', text: 'Las fichas describen las soluciones de Cardnet y su funcionamiento. Las funciones, integraciones y condiciones finales se confirman en la propuesta según el alcance contratado.' },
  { title: 'Contratación', text: 'Cada servicio se activa después de la evaluación inicial, la instalación del aplicativo y la capacitación. Los productos con componentes físicos se cotizan por separado.' },
  { title: 'Precios', text: 'Salvo los productos con precio publicado (si los hay), el costo mensual se informa en la cotización según el tamaño y tipo de operación.' },
  { title: 'Condiciones de pago', text: approved.condicionesPago
    ? 'Pago mensual adelantado con vencimiento el 10 de cada mes. El atraso genera una multa del 2% y un interés del 1% mensual a prorrata. Con 60 días corridos de impago se cancela el servicio.'
    : 'Pago mensual adelantado con vencimiento el 10 de cada mes. Las condiciones por atraso y cancelación se detallan en la propuesta comercial.' },
  { title: 'Medios de pago', text: 'Transferencia bancaria. Cardnet nunca publica números de cuenta en este sitio: los datos de pago se envían por factura y WhatsApp al confirmar el pedido.' },
  { title: 'Contacto', text: 'Para cualquier consulta sobre estas condiciones escribinos por los canales publicados en Contacto.' },
];
