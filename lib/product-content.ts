// Contenido de producto del documento "PROYECTO WEB CON CLAUDIO" (Partes 1–4),
// transcripto fielmente: títulos SEO, meta, texto de página, listas, sectores,
// narración de Cardy, videos de YouTube y respuestas de precio por producto.

export type ProductContent = {
  slug: string;
  seoTitle: string;
  meta: string;
  body: string[];
  bullets?: { title?: string; items: string[] }[];
  sectors?: string[];
  idealFor?: string[];
  cardy: string[];
  cardyMenu?: string[];
  videos: string[];
  videoNote?: string;
  price?: string;
  disclaimer?: string;
};

export const productContent: Record<string, ProductContent> = {
  'cloud-cardnet': {
    slug: 'cloud-cardnet',
    seoTitle: 'Cloud Cardnet: nube para hosting, backup y videovigilancia | Cardnet',
    meta: 'Nube segura y escalable con +2.600 servidores y +46.000 aplicaciones. Hosting, webs, backups y cámaras de seguridad. Sin inversiones.',
    body: [
      'Cloud Cardnet es la nube de Cardnet para todo lo que tu empresa necesita tener en línea: hosting, webs, aplicaciones, backups y el almacenamiento de los videos de tus cámaras de seguridad.',
      'La diferencia con un servidor VPS tradicional es la arquitectura: el VPS depende de un único servidor físico y, si falla, tu servicio cae. Cloud Cardnet trabaja sobre varios servidores a la vez, con redundancia ante fallas, protección DDoS y firewall, y escalabilidad real: aumentás capacidad cuando tu negocio crece.',
    ],
    sectors: [
      'Empresas de todo tamaño',
      'agencias web',
      'desarrolladores',
      'videovigilancia',
    ],
    cardy: [
      'Te resumo Cloud Cardnet: tu nube privada para hosting, webs, backups y hasta el video de tus cámaras de seguridad. Hoy respalda más de 2.600 servidores y 46.000 aplicaciones.',
      '¿Por qué no un VPS común? El VPS depende de UN servidor físico: si falla, caes. La nube Cardnet usa varios a la vez: redundancia, seguridad y escalabilidad sin comprar hardware.',
      'Y sin inversión inicial: solo el servicio mensual. ¿Querés verlo en un video?',
    ],
    videos: [
      'QpAlFxXLmII',
    ],
  },
  'dooh': {
    slug: 'dooh',
    seoTitle: 'DOOH: publicidad digital en pantallas de alto tráfico | Cardnet',
    meta: 'Monitores inteligentes en buses, supermercados, farmacias y salas de espera. Anuncios que la gente realmente mira. Consultá espacios y tarifas.',
    body: [
      'DOOH de Cardnet son monitores inteligentes de alta resolución instalados en lugares estratégicos con alto tráfico de consumidores potenciales: ómnibus, supermercados, farmacias, hospitales, salas de espera, gimnasios, salones de belleza, restaurantes y tiendas.',
      'La diferencia con la publicidad convencional está en el contenido: los anuncios se intercalan con noticias en línea y consejos de salud y bienestar, lo que capta la atención de quien mira y aumenta la tasa de conversión de la campaña.',
      'Cardnet ya opera pantallas en más de 250 ómnibus de Asunción y alrededores, con presencia en Paraguay, Brasil, Argentina y Uruguay. Quien no es visto, no es recordado: lleve su marca a donde están sus clientes.',
    ],
    sectors: [
      'Anunciantes y agencias (compran espacios)',
      'Comercios (instalan pantallas y monetizan)',
    ],
    cardy: [
      'DOOH pone tu marca en pantallas inteligentes donde hay gente esperando: buses, supermercados, farmacias, gimnasios, restaurantes…',
      'El truco está en el contenido: los anuncios se mezclan con noticias en línea y consejos de bienestar, así la gente mira de verdad. Y recordá: quien no es visto, no es recordado.',
      'Ya funcionamos en más de 250 ómnibus de Asunción. ¿Vemos el video?',
    ],
    videos: [
      'MqrXFe9-qHU',
    ],
    videoNote: 'Verificar ID',
    price: 'Depende de si querés comprar espacios publicitarios o instalar pantallas en tu local. ¿Me dejás nombre y WhatsApp? Un asesor te pasa las opciones y tarifas vigentes.',
  },
  'doorway-virtual': {
    slug: 'doorway-virtual',
    seoTitle: 'Doorway Virtual: control de accesos y asistencia con QR | Cardnet',
    meta: 'Control de accesos, asistencia, estacionamientos, peajes y eventos con QR y biometría en el celular. Sin hardware costoso. Conocé las soluciones.',
    body: [
      'Doorway Virtual es la familia de soluciones de Cardnet para controlar quién entra, quién sale y qué hace dentro de su operación: residencias, colegios, edificios, comercios, industria, clubes, estacionamientos públicos y privados, peajes, eventos, transporte de pasajeros y control de asistencia presencial o remota.',
      'Todo funciona con códigos QR y la biometría del propio celular del usuario (huella o reconocimiento facial), sin hardware costoso ni tarjetas plásticas que se pierden o clonan.',
    ],
    cardy: [
      'Doorway Virtual controla accesos y asistencia con QR + biometría en el celular. ¿Qué necesitás resolver?',
    ],
    cardyMenu: [
      'Bus/transporte',
      'Clubes',
      'Edificios y residencias',
      'Colegios',
      'Estacionamientos y peajes',
      'Personal y rondas',
      'Eventos y visitas',
      'Ver todo',
    ],
    videos: [],
  },
  'inteligencia-artificial': {
    slug: 'inteligencia-artificial',
    seoTitle: 'IA para tus cámaras + central de monitoreo de regalo | Cardnet',
    meta: 'Conteo de personas, reconocimiento facial y lectura de chapas sobre tus cámaras existentes. Central de monitoreo incluida. Sin inversiones.',
    body: [
      'Damos inteligencia a las cámaras que ya tiene instaladas: conteo de personas, reconocimiento facial, lectura de chapas patentes, conteo de mercaderías y detección de velocidad, con monitoreo desde cualquier parte.',
      'Al contratar el servicio de IA, de regalo una Central de Monitoreo de Video Seguridad: almacene sus videos en la nube con seguridad duplicada y contrólelos en línea o históricos desde PC, tableta o smartphone, sin preocuparse por el ancho de banda.',
      'No necesita comprar DVRs, NVRs, instalaciones, UPS ni aire acondicionado: cero inversión en hardware y mantenimiento. Acceso y movilidad total, backups automáticos y escalabilidad sin límites.',
    ],
    sectors: [
      'Colegios',
      'edificios',
      'condominios',
      'oficinas',
      'comercios',
      'industrias',
      'residencias',
    ],
    cardy: [
      'Con IA Cardnet tus cámaras actuales se vuelven inteligentes: conteo de personas, reconocimiento facial, lectura de chapas… sin cambiar una sola cámara.',
      'Y de regalo al contratar: una Central de Monitoreo con tus videos seguros en la nube, visibles desde el celular, sin comprar DVRs ni NVRs.',
      'Este se explica mejor conversando: ¿te comunico con un asesor o me contás tu caso?',
    ],
    videos: [],
    videoNote: 'Sin video; destacar "SIN INVERSIONES"',
  },
  'nocash': {
    slug: 'nocash',
    seoTitle: 'NOCASH: tarjeta virtual para pagar y cobrar sin efectivo | Cardnet',
    meta: 'Tarjeta virtual gratis: paga, cobra, transfiere y retira sin dinero físico ni plásticos. Sin comisiones. Solicitala desde la app.',
    body: [
      'NOCASH es una solución financiera que permite realizar todas tus operaciones sin dinero físico ni tarjetas plásticas: una tarjeta virtual que existe como un número de 16 dígitos y un PIN que vos elegís.',
      'Podés usarla como crédito, débito o prepago según tu conveniencia, y funciona como plataforma transaccional que conecta usuarios, comercios y entidades financieras de forma segura y rápida. Se solicita gratis desde la app en cualquier entidad financiera participante, sin necesidad de cuenta bancaria.',
      'Sin comisiones para el usuario. Las empresas afiliadas reciben el dinero de las ventas en línea en su entidad financiera. Una solución pensada para ampliar la inclusión financiera de personas y empresas pequeñas, medianas y grandes.',
    ],
    cardy: [
      'NOCASH es una tarjeta virtual: un número y una clave que vos elegís. Pagar, comprar, retirar, recibir y transferir, sin efectivo ni plástico.',
      'La pedís GRATIS desde la app y podés usarla como crédito, débito o prepago. Sin comisiones.',
      '¿Sos comercio? Recibís el dinero de tus ventas en línea en tu cuenta. ¿Vemos el video o hablamos de afiliar tu negocio?',
    ],
    videos: [
      'EhMOzPofJaI',
    ],
  },
  'centinela-remota': {
    slug: 'centinela-remota',
    seoTitle: 'Centinela Remota: defensa perimetral no letal a distancia | Cardnet',
    meta: 'Dispositivos no letales controlados desde el celular o la sala de control. Alcance 25 m, activación en 4 segundos. Asesoramiento personalizado.',
    body: [
      'Centinela Remota son dispositivos de defensa no letal que se instalan en el predio del cliente y se controlan desde el teléfono celular o la sala de control de su empresa de seguridad.',
      'Ante una intrusión, el sistema permite disparar un tiro de advertencia o alcanzar al intruso con un proyectil de nailon de 17 mm, similar a las balas de goma que usa la policía. El alcance seguro es de hasta 25 metros: muy eficaz en interiores (cobertura de 2.000 m²) y en defensa perimetral (25 m por dirección, 50 m de perímetro).',
      'Se activa en 4 segundos, no requiere licencia y evita los riesgos legales y humanos de un arma letal: la máquina defiende, la persona no se expone. A largo plazo es mucho más económica que guardias humanos y funciona como multiplicador de fuerza para empresas de seguridad.',
    ],
    cardy: [
      'Centinela Remota son armas no letales instaladas en tu propiedad, controladas desde tu celular o desde la sala de control de tu seguridad.',
      'Ante un intruso: tiro de advertencia o proyectil de nailon de 17 mm. Alcance seguro de 25 metros y activación en 4 segundos.',
      'Ventajas: sin licencia, sin exponer a tu familia ni tu personal, y mucho más económico que guardias 24 horas. Este producto se asesora personalmente: ¿te comunico con un especialista?',
    ],
    videos: [
      'PYgNv9Ow8uc',
    ],
  },
  'doorway-bus': {
    slug: 'doorway-bus',
    seoTitle: 'Doorway Bus: cobro de pasajes en ómnibus con APP y QR | Cardnet',
    meta: 'El usuario paga con la APP leyendo un QR a la vista del chofer. Sin equipos que se averíen ni mantenimiento: más utilidad neta.',
    body: [
      'Doorway Bus es el sistema de cobro de pasajes sin lectores de tarjetas: el usuario baja una APP gratuita, recarga saldo por bancos, financieras, billeteras electrónicas o puntos de recarga, y al subir al ómnibus lee un código QR pasivo instalado en la entrada, a la vista del chofer. El sistema verifica, debita el pasaje y confirma con un OK (o una X si no hay saldo).',
      'Al no existir equipamiento a bordo, se eliminan los costos de compra, reposición, mantenimiento, reparación, actualización y conectividad de los validadores: esos valores se convierten en más utilidades netas para la empresa de transporte.',
      'En sistemas existentes, la implementación es en paralelo, sin interferir con el sistema actual. El futuro del cobro de pasajes urbanos, de media y larga distancia es Doorway Bus.',
    ],
    sectors: [
      'Transporte urbano, de media y larga distancia',
    ],
    cardy: [
      'Doorway Bus elimina los validadores de tarjetas: el pasajero lee un QR con la APP desde su celular, a la vista del chofer, y el sistema debita el pasaje al instante.',
      'Sin equipos a bordo no hay averías ni mantenimientos: ese ahorro va directo a la utilidad neta de tu empresa.',
      'Y si ya tenés otro sistema, se implementa en paralelo sin interferirlo. ¿Vemos el video?',
    ],
    videos: [
      '29KQ7XagPE8',
    ],
  },
  'doorway-inspector-obras': {
    slug: 'doorway-inspector-obras',
    seoTitle: 'Control de inspectores de obra con QR | Cardnet',
    meta: 'Verificá asistencia, horarios y tiempos de traslado de cada inspector entre obras, con un simple escaneo de QR desde el celular.',
    body: [
      'Doorway Control de Inspector de Obras verifica, con un simple escaneo de QR, que cada inspector visite las obras asignadas y cuánto tiempo permanece en cada una.',
      'El inspector lee con su celular el código QR ubicado en la entrada/salida de la obra o en el porta nombres del guardia. El sistema registra si el inspector asignado asistió, a qué hora ingresó y se retiró, y el tiempo que demora en llegar a la próxima obra y salir de la misma.',
      'Resultado: trazabilidad total de la supervisión, sin planillas ni llamadas de control, y evidencia objetiva para evaluar desempeño y ajustar recorridos.',
    ],
    sectors: [
      'Constructoras',
      'estudios de arquitectura',
      'aseguradoras',
      'municipalidades',
    ],
    cardy: [
      '¿Tus inspectores visitan realmente todas las obras? Cada visita se registra con un escaneo de QR en la entrada de la obra.',
      'El sistema muestra a qué hora llegó, a qué hora se retiró y cuánto tardó en llegar a la siguiente. Trazabilidad total sin planillas.',
      'Te dejo el video del Reloj Marcador para que veas la mecánica del escaneo en acción:',
    ],
    videos: [],
    videoNote: 'Sin URL: usar video del Reloj Marcador (canal YouTube de Cardnet — elegir video)',
  },
  'doorway-entrega': {
    slug: 'doorway-entrega',
    seoTitle: 'Control de entrega de mercadería y servicios con QR | Cardnet',
    meta: 'Confirmá recepción y contenido de cada entrega con un QR leído en el celular, con registro en línea de hora, minuto y segundo.',
    body: [
      'Doorway Control y Entrega certifica cada entrega de mercadería o servicio con evidencia digital en tiempo real.',
      'El cliente receptor recibe un código QR de la empresa entregadora. Al finalizar la entrega, el QR se lee en el celular del responsable de la empresa entregadora, confirmando la recepción y el contenido, y reportando en línea los datos de hora, minuto y segundo.',
      'Elimina disputas por "no llegó", paquetes faltantes o entregas sin registro: cada operación queda documentada con fecha y hora exactas, tanto para el receptor como para la empresa que despacha.',
    ],
    sectors: [
      'Distribuidoras',
      'logística',
      'courier',
      'retail',
      'supermercados',
    ],
    cardy: [
      '¿Te discuten si la mercadería llegó o no? Cada entrega se certifica con un QR: el receptor confirma y tu responsable lo registra en el momento.',
      'Queda el registro en línea con hora, minuto y segundo de cada operación. Fin de las disputas por entregas.',
      '¿Te cuento cómo se implementaría en tu operación o te comunico con un asesor?',
    ],
    videos: [],
    videoNote: 'Sin video',
  },
  'doorway-ronda': {
    slug: 'doorway-ronda',
    seoTitle: 'Control de rondas de guardias con QR y biometría | Cardnet',
    meta: 'Cada guardia lee un QR en su ronda y se identifica con huella o rostro en su celular. Registro en línea de hora, minuto y segundo.',
    body: [
      'Doorway Control de Ronda garantiza que las rondas de vigilancia se cumplan realmente y por la persona correcta.',
      'Los guardias leen un código QR con una APP en el celular en cada punto de control. El sistema verifica que sea el guardia asignado y exige identificación por huella digital o reconocimiento facial en el propio teléfono. Cada lectura reporta en línea la hora, el minuto y el segundo.',
      'Elimina el "cantazo" de rondas, los registros de papel y las dudas sobre quién cubrió cada turno: la administración ve el cumplimiento en tiempo real desde el portal.',
    ],
    sectors: [
      'Empresas de seguridad',
      'edificios',
      'condominios',
      'industrias',
      'clubes',
    ],
    cardy: [
      '¿Cómo sabés si tus guardias hicieron las rondas de verdad? Cada punto tiene un QR: el guardia lo escanea y se identifica con huella o rostro en su propio celular.',
      'El sistema valida que sea el guardia asignado y reporta en línea la hora exacta de cada lectura. Adiós al \'cantazo\' y al papel.',
      '¿Vemos el video de cómo funciona?',
    ],
    videos: [
      '6dr89zh09_M',
    ],
  },
  'doorway-global': {
    slug: 'doorway-global',
    seoTitle: 'Doorway·Global: barreras y cobro sin APP ni inversión | Cardnet',
    meta: 'Abrí y cerrá barreras de estacionamientos de comercios adheridos sin APP, sin tótems ni inversión. Cobro directo a la cuenta del comercio.',
    body: [
      'Doorway·Global es el sistema que abre y cierra las barreras de entrada y salida de los comercios adheridos, sin necesidad de aplicaciones para el cliente: cualquiera puede usar el estacionamiento.',
      'El pago se realiza con tarjeta de crédito, débito o transferencia, y la cobranza va directamente a la cuenta del comercio, que continúa usando su sistema tradicional sin cambios.',
      'Para grandes estacionamientos los beneficios son concretos: menos puntos de cobranza con funcionarios, menos ATMs, y eliminación de insumos como papel, tinta, impresoras y tótems de entrada y salida. Sin costos de instalación, sin mantenimiento, sin inversiones.',
    ],
    sectors: [
      'Shoppings',
      'supermercados',
      'grandes tiendas',
      'hospitales',
      'Tower Parking',
      'municipales y aeropuertos',
    ],
    cardy: [
      'Doorway·Global maneja las barreras y el cobro de tu estacionamiento sin APP para el cliente: cualquiera entra y sale, y el pago va directo a tu cuenta.',
      'Tu comercio sigue usando su sistema actual. Vos reducís cajeros, ATMs, papel y tótems… sin instalar dispositivos y sin inversión.',
      '¿Vemos el video del sistema?',
    ],
    videos: [
      'C4O5Ve8yOH4',
      'dI0gMjmd65U',
    ],
  },
  'doorway-club': {
    slug: 'doorway-club',
    seoTitle: 'Doorway Club: control de acceso a clubes con QR y biometría | Cardnet',
    meta: 'Entrada y salida vehicular y peatonal con QR desde el celular, huella o rostro. Registros completos, eventos y tracking interno. Sin hardware costoso.',
    body: [
      'Doorway Club es el sistema de control de acceso a clubes operado exclusivamente a través del celular o tablet del socio, identificado con huella digital o reconocimiento facial en su propio teléfono.',
      'Acceso vehicular: en la entrada y salida del club hay un QR lo suficientemente grande como para leerlo desde el vehículo. Al levantar la APP, el sistema pide la identificación biométrica, el socio escanea el QR y Doorway Club envía al sistema del Club la información de entrada/salida, nombre y hora exacta. El sistema verifica y ordena abrir o cerrar la barrera, quedando registrado todo en la base del Club. El guardia solo está presente para atender algún inconveniente.',
      'Acceso peatonal: igual funcionamiento, abriendo puerta, molinete u otro dispositivo.',
      'La APP admite tres formas de uso: QR, un solo click o comandos de voz ("abrir portón A", "abrir barrera B").',
    ],
    bullets: [
      {
        title: 'Ventajas',
        items: [
          'registros completos de socios, invitados y visitantes',
          'seguridad biométrica sin dispositivos adicionales',
          'costo-efectividad usando los celulares que ya existen',
          'gestión de visitantes con restricción de áreas',
          'acceso sin contacto',
          'sostenibilidad (sin tarjetas plásticas)',
          'escalabilidad',
          'control de acceso a fiestas y eventos',
          'tracking interno de asistencia a gimnasio, restaurantes, biblioteca, canchas de tenis y fútbol, sauna, peluquería, sala de juegos',
        ],
      },
    ],
    sectors: [
      'Clubes sociales y deportivos',
      'condominios con amenities',
      'centros de alto rendimiento',
    ],
    cardy: [
      'Doorway Club reemplaza el control de acceso de tu club por un QR que el socio lee desde el auto, con huella o rostro en su propio celular.',
      'El sistema verifica y abre la barrera, y queda todo registrado: quién, por dónde, día, hora, minuto y segundo. El guardia solo está por si algo pasa.',
      'Y ojo con esto: también hace tracking interno de gimnasio, canchas, restaurante y sauna, y funciona para fiestas y eventos. ¿Vemos el video?',
    ],
    videos: [
      'tgsJtg366MQ',
    ],
  },
  'doorway-edificios': {
    slug: 'doorway-edificios',
    seoTitle: 'Doorway Virtual Edificios: intercomunicador y gestión sin cables | Cardnet',
    meta: 'El intercomunicador tradicional quedó obsoleto: abrí portones desde tu celular, con facial o huella, históricos que no caducan y gestión centralizada para administradoras.',
    body: [
      'Los intercomunicadores tradicionales con llaves, teclados, botones y lectores quedaron obsoletos. Doorway Virtual Edificios funciona con un aplicativo en el celular: se integra con cualquier cámara IP con RTSP conocido, no tiene límites de usuarios y puede ser monitoreado por el propio residente, por empresas de vigilancia o porterías remotas.',
      'Sin costosas instalaciones en cada apartamento y sin mantenimientos, todo se acciona desde cualquier parte del mundo. Con contraseñas de código, identificación facial y huella digital en el celular, y el plus de no tocar nada con las manos: se reduce drásticamente la contaminación por virus y enfermedades.',
      'También se integra con encendido de luces, riego, programación de entrada/salida de domésticas y control de guardias.',
    ],
    bullets: [
      {
        title: 'Gestión centralizada para administradoras (todos los edificios en una sola pantalla, con video/audio simultáneo)',
        items: [
          'Acceso de residentes por puerta principal y garaje · puertas, portones, molinetes, barreras, ventanas y cortinas',
          'Visita de inspectores y ronda de guardias',
          'Servicios móviles dentro del edificio con video/audio',
          'Luces en áreas comunes y canchas · climatización por zona, apartamento o cuarto',
          'Sistemas de emergencia: humo/incendio, gas, inundaciones',
          'Bombas de riego y piscina · nivel de tanques de agua sin contacto',
          'Falta de energía eléctrica y funcionamiento sobre generador',
          'Asaltos a porterías con botón de emergencia · cámara en zonas críticas',
        ],
      },
    ],
    sectors: [
      'Edificios pequeños, medianos y grandes',
      'administradoras de consorcios',
      'barrios cerrados',
    ],
    cardy: [
      'Doorway Virtual Edificios elimina el intercomunicador de la pared: tu celular es la llave y el portero. Abrís desde cualquier parte del mundo.',
      'Para administradoras es más fuerte: TODOS los edificios en una pantalla, con luces, climatización, tanques, guardias, emergencias y zonas críticas controladas en video.',
      'Sin obras, sin cables por apartamento y sin mantenimiento. ¿Vemos el video?',
    ],
    videos: [
      '8ybon4hYFTQ',
    ],
  },
  'doorway-colegios': {
    slug: 'doorway-colegios',
    seoTitle: 'Doorway Colegios: seguridad escolar con QR | Cardnet',
    meta: 'Padres, alumnos, docentes y personal entran y salen del colegio con un QR. Registro total de movimientos, incluidos intentos fallidos.',
    body: [
      'En Doorway Virtual Colegios, los padres de estudiantes pequeños, los estudiantes mayores, profesores y personal simplemente escanean con su teléfono móvil un código QR ubicado en la pared o en el porta nombres del guardia o profesor guía, para entrar y salir del colegio.',
      'El sistema registra todas las entradas y salidas —incluidos los intentos fallidos— brindando un control exacto de asistencia y acceso. Los padres controlan desde su celular; el colegio documenta cada movimiento sin planillas ni listados manuales.',
    ],
    sectors: [
      'Colegios',
      'jardines de infantes',
      'universidades',
      'institutos',
    ],
    cardy: [
      'Doorway Colegios: padres, alumnos y profesores entran y salen escaneando un QR con el celular. Sin tocar nada.',
      'El sistema registra cada entrada y salida, incluso los intentos fallidos, y el papá puede verificar desde su móvil. Control exacto, cero planillas.',
      'Este no tiene video todavía, pero te lo puedo mostrar en imágenes o te comunico con un asesor que te lo demuestra en vivo. ¿Qué preferís?',
    ],
    videos: [],
    videoNote: 'URL faltante en el catálogo. Galería de imágenes (niños en el colegio, entrada/salida, padre controlando)',
  },
  'doorway-home': {
    slug: 'doorway-home',
    seoTitle: 'Doorway Home: tu casa inteligente desde el celular | Cardnet',
    meta: 'Abrí puertas, portones y ventanas, prendé luces, programá riegos, integrá cámaras y comandá tu casa desde cualquier parte del mundo. Con geolocalización.',
    body: [
      'Con un aplicativo en su celular, Doorway Home abre puertas, portones y ventanas, comparte accesos con toda la familia, recibe informes de abierto, cerrado o atropello, prende luces, programa riegos y bombas de piscinas, e integra cámaras para comandar su casa desde cualquier parte del mundo.',
      'Historial completo que nunca caduca, doble contraseña, geolocalización y todo respaldado en la nube redundante Cloud Cardnet.',
    ],
    sectors: [
      'Casas',
      'residencias unifamiliares',
      'quintas',
      'pequeñas propiedades',
    ],
    cardy: [
      'Doorway Home convierte tu celular en el control total de tu casa: puertas, portones, ventanas, luces, riego y piscinas, todo desde la palma de tu mano.',
      'Compartís accesos con tu familia, recibís alertas si algo se abre o hay un atropello, y todo queda en historial que no caduca nunca, con doble contraseña y geolocalización.',
      'También existe Doorway Car, la variante para tu vehículo y garaje: su alcance se está definiendo, así que te la cuenta un asesor. ¿Te comunico con uno?',
    ],
    videos: [],
    videoNote: 'Doorway Car: URL faltante en el catálogo ("DOORWAYCAR") — el webbero debe dejar hueco y Cardy ofrece la galería hasta que se grabe',
  },
  'doorway-online-control': {
    slug: 'doorway-online-control',
    seoTitle: 'Doorway On line Control: controlá visitas de vendedores y servicios | Cardnet',
    meta: 'Vendedores, repartidores, courier e inspectores registran cada visita con QR: hora exacta, ubicación GPS y duración. Todo on-line para la gerencia.',
    body: [
      'Doorway On line Control fue desarrollado para el control de visitas de vendedores, visitadores médicos, repartidores, courier, empleados tercerizados, supervisores, controladores, inspectores, auditores y otros.',
      'Cómo funciona: el Cliente muestra su celular al Visitante; el Visitante escanea el código QR en la pantalla del Cliente, registrando los datos de inicio y término de la visita. La Gerencia de Ventas sabe quiénes son los clientes que serán visitados y envía un QR a los clientes vía WhatsApp o mail, que debe ser leído por el Visitante tanto al inicio como al término. Queda registrado: hora, minuto, segundo, longitud y latitud del Visitante.',
      'Resultado: la gerencia tiene la hora de inicio y término de cada entrevista programada y el tiempo de traslado a la próxima visita, observado en línea incluso en pantalla grande por el gerente.',
      'Portal Administrativo: el administrador accede a todos los datos con usuario y contraseña. La generación de QR la realiza Cardnet: la gerencia solicita por mail o WhatsApp el QR con la lista de vendedores.',
    ],
    sectors: [
      'Fuerzas de ventas',
      'laboratorios (visitadores médicos)',
      'logística y courier',
      'auditorías',
      'servicios tercerizados',
    ],
    cardy: [
      '¿Sabés realmente cuánto tiempo pasó tu vendedor en cada cliente? Doorway On line Control lo registra: escanea un QR al llegar y otro al irse.',
      'Queda la hora exacta, la ubicación GPS y el tiempo de traslado a la próxima visita. El gerente lo ve todo en línea, en tiempo real.',
      'La generación de QR la hacemos nosotros, es súper simple de arrancar. ¿Vemos el video?',
    ],
    videos: [
      '81NOBZGZdEc',
    ],
  },
  'doorway-qr-track': {
    slug: 'doorway-qr-track',
    seoTitle: 'Doorway QR Track: control de asistentes a eventos con QR | Cardnet',
    meta: 'Registro de entrada, recorrido y salida de visitantes en eventos, sin APP. Estadísticas de flujo, permanencia e interés por stand. Ideal para celebraciones y exposiciones.',
    body: [
      'Doorway QR Track es el sistema de seguimiento y registro de asistentes a eventos comerciales, empresariales, exposiciones, lanzamientos y similares. Utiliza códigos QR escaneables con la cámara del celular —sin necesidad de APP— para registrar la entrada, el movimiento y la salida de los visitantes.',
      'Resultados: seguimiento completo del visitante desde la entrada hasta la salida, con hora de entrada y salida, recorrido por los stands, tiempo de permanencia en cada área y datos personales. Todo disponible en línea vía portal administrativo para analizar el flujo de visitantes y planificar futuros eventos.',
    ],
    bullets: [
      {
        title: 'Forma de uso',
        items: [
          'Registro de entrada: al llegar, el visitante escanea un QR que lo dirige a una página donde ingresa sus datos (nombre, apellido, email, profesión, empresa). El sistema registra punto de acceso, día, hora, minuto y segundo (DHMS).',
          'Seguimiento en el evento: en cada stand, sala de conferencias, restaurante u otra área de interés hay códigos QR para registrar la entrada y la salida del visitante.',
          'Registro de salida: al finalizar, un último QR registra la salida.',
        ],
      },
    ],
    sectors: [
      'Organizadores de eventos',
      'exposiciones',
      'salones de fiestas',
      'centros de convenciones',
    ],
    idealFor: [
      'baby shower',
      'cumpleaños infantiles',
      'primera comunión',
      'quince años',
      'casamientos',
      'aniversarios',
      'eventos comerciales',
      'lanzamientos y conferencias',
    ],
    cardy: [
      'QR Track convierte tu evento en datos: cada invitado escanea un QR al entrar con la cámara del celular, sin descargar nada.',
      'Después sabés por qué stands pasó, cuánto tiempo quedó en cada uno y a qué hora se fue. Oro puro para las exposiciones y para planificar el próximo evento.',
      'Funciona en fiestas privadas y en eventos comerciales. ¿Vemos el video?',
    ],
    videos: [
      'cqfdBp5eZOs',
    ],
  },
  'reloj-marcador-sin-reloj': {
    slug: 'reloj-marcador-sin-reloj',
    seoTitle: 'Reloj Marcador sin Reloj: asistencia con QR | Cardnet',
    meta: 'Control de entrada y salida de trabajadores con QR en obras, comercios, oficinas, supermercados, industrias y hospitales. Sin reloj, sin tarjetas, sin planillas.',
    body: [
      'Doorway Virtual Reloj Marcador sin Reloj es el servicio de control de entrada y salida de trabajadores en obras civiles, comercios en general, oficinas, supermercados, industrias, construcciones, hospitales y donde se necesite un control de asistencia.',
      'Consiste básicamente en que cada usuario o funcionario lea con su celular un código QR ubicado en la entrada o en el porta nombres del guardia. Cada marcación queda registrada con hora exacta en el sistema, eliminando relojes físicos, tarjetas y planillas manuales.',
    ],
    sectors: [
      'Construcción',
      'comercio',
      'oficinas',
      'supermercados',
      'industrias',
      'salud',
    ],
    cardy: [
      'Reloj Marcador sin Reloj: tus empleados marcan asistencia leyendo un QR con el celular. Ni relojes, ni tarjetas, ni planillas.',
      'Funciona en obras, comercios, oficinas, industrias y hospitales. Cada marcación queda con hora exacta en el portal.',
      'Es la base de varios de nuestros sistemas, así que si te interesa asistencia, arrancá por acá. ¿Vemos el video?',
    ],
    videos: [],
    videoNote: 'Canal de YouTube @cardnetservicoseletronicos8271 — elegir y confirmar video específico',
  },
  'smart-track': {
    slug: 'smart-track',
    seoTitle: 'Smart Track: analizador del flujo de personas | Cardnet',
    meta: 'Gráficos del flujo de personas en tu entorno: horas pico, conversión de tiendas, resultados de campañas y análisis de recursos humanos.',
    body: [
      'Smart Track genera gráficos basados en el flujo de personas (teléfonos inteligentes) en un entorno, convirtiendo el movimiento real en decisiones de negocio.',
      'Objetivos: estimación de la afluencia de público en entornos de alto tráfico (tiendas, centros comerciales) y detección de proximidad a personas previamente seleccionadas.',
    ],
    bullets: [
      {
        title: 'Usos',
        items: [
          'Fijación de precios según el entorno (ej. cálculo del alquiler de tiendas en centros comerciales)',
          'Resultados de campañas promocionales',
          'Determinación de horas pico y afluencia de público',
          'Determinación del público objetivo comparándolo con el precio medio de la venta',
          'Análisis de las tasas de conversión de las tiendas',
          'Información de referencia (ej. recuento de vehículos vs. afluencia de público)',
          'Análisis de recursos humanos: horarios de entrada/salida y posicionamiento',
        ],
      },
    ],
    sectors: [
      'Shoppings y centros comerciales',
      'retail',
      'municipios',
      'marketing y research',
    ],
    cardy: [
      'Smart Track mira el flujo de personas de tu local o centro comercial y lo convierte en gráficos: horas pico, cuánta gente entró y cuánta compró.',
      'Sirve para fijar alquileres según el tránsito real, medir campañas y hasta saber cómo está funcionando tu personal.',
      'Este también se asesora a medida según tu caso. ¿Te comunico con un especialista o me contás qué querés medir?',
    ],
    videos: [],
    videoNote: 'Sin video',
  },
  'doorway-viaje-blindado': {
    slug: 'doorway-viaje-blindado',
    seoTitle: 'Doorway Viaje Blindado: seguridad total para taxis | Cardnet',
    meta: 'Doble validación QR, identidad verificada del pasajero y pago digital antes de abrir las puertas. Cero efectivo a bordo, cero anonimato.',
    body: [
      'La inseguridad en el transporte de pasajeros en taxi llegó a un punto crítico en Sudamérica: cada viaje es un riesgo, y el principal imán para la delincuencia es el dinero en efectivo y el anonimato del pasajero.',
      'Doorway Viaje Blindado elimina esas dos vulnerabilidades con un sistema de doble validación QR y control de acceso físico que convierte el vehículo en una "caja fuerte":',
      'Paso 1 — El filtro de entrada: al abordar, el pasajero escanea el QR "ENTRADA". El sistema solicita su C.I. o RUC (vinculado a la base de Identificaciones/SET), valida la identidad real, registra la ubicación GPS de inicio y activa automáticamente el seguro central de puertas. El delincuente no sube si tiene que poner su identidad real.',
      'Paso 2 — El pago liberador: al llegar a destino, el pasajero escanea el QR "PAGUE AQUÍ". El sistema calcula la tarifa exacta por GPS y muestra las opciones de pago digital (transferencia, TC/TD, QR bancario). Una vez confirmado el pago, las puertas se desbloquean automáticamente.',
    ],
    bullets: [
      {
        title: 'Beneficios',
        items: [
          'cero efectivo a bordo (el conductor deja de ser un "cajero ambulante")',
          'identificación total de cada pasajero antes de cerrar la puerta',
          'facturación automática con el RUC del inicio (ideal para el pasajero corporativo)',
        ],
      },
    ],
    sectors: [
      'Flotas de taxis',
      'remises',
      'radios de transporte',
      'pasajeros corporativos',
    ],
    cardy: [
      'Viaje Blindado convierte el taxi en una caja fuerte: el pasajero escanea un QR al subir, deja su C.I. verificada y las puertas se cierran solas.',
      'Al llegar, escanea el QR \'PAGUE AQUÍ\': la tarifa se calcula por GPS, paga digital y recién entonces se abren las puertas. Cero efectivo, cero anonimato.',
      'Y de paso, factura automática para el pasajero corporativo. ¿Vemos el video?',
    ],
    videos: [
      '7nPfAGplrM4',
      '7jVF8JOQwnw',
    ],
    videoNote: 'Versión PT: 7jVF8JOQwnw',
    price: 'El costo depende del tamaño de tu flota. ¿Me dejás tu nombre, WhatsApp y cuántos móviles tenés? Un asesor te confirma hoy mismo.',
  },
  'doorway-estacionamiento-ii': {
    slug: 'doorway-estacionamiento-ii',
    seoTitle: 'Doorway Estacionamiento II: acceso y cobro 100% digital | Cardnet',
    meta: 'Sin APP, sin tótems, sin tickets ni inversión. Entrada, pago y salida en 3 escaneos de QR. Costo: 3% sobre la facturación.',
    body: [
      'La primera solución de acceso y cobro 100% digital que moderniza su estacionamiento al instante. La revolución del "SIN": SIN APP para el cliente (nadie quiere descargar otra app) · SIN TÓTEMS costosos ni barreras complejas · SIN TICKETS de papel ni impresoras · SIN MANTENIMIENTO técnico recurrente · SIN INVERSIONES.',
      'Beneficio para el dueño: control total en su bolsillo (monitoree ingresos, ocupación y flujo en tiempo real desde celular, tablet o PC) y un negocio más rentable (reduce costos operativos drásticamente y aumenta la velocidad de rotación).',
      'COSTO: 3% sobre la facturación (no incluye costos de operadora de tarjetas).',
    ],
    bullets: [
      {
        title: 'Funcionamiento en 3 pasos simples',
        items: [
          'Entrada rápida: escaneo de QR en la entrada + ingreso de RUC para facturación automática. ¡La barrera se abre!',
          'Pago flexible: escaneo del QR "pague aquí" y el cliente paga desde su celular (TC/TD, transferencia).',
          'Salida validada: escaneo del QR de salida para verificar el pago y liberar el egreso. Flujo continuo.',
        ],
      },
    ],
    sectors: [
      'Shoppings',
      'supermercados',
      'grandes tiendas',
      'hospitales',
      'comercios con playa de estacionamiento',
    ],
    cardy: [
      'Estacionamiento II es todo \'SIN\': sin APP, sin tótems, sin tickets, sin mantenimiento y sin inversión. El celular del cliente es el ticket.',
      'Tres escaneos: entra, paga desde su celu, sale. Y vos controlás ocupación, ingresos y flujo en tiempo real desde tu teléfono.',
      '¿Te paso el costo? Es el 3% sobre tu facturación, nada más. ¿Vemos el video?',
    ],
    videos: [
      'JMbaMVEIjYU',
      'kgxMxM8kKiY',
      'Oxzs_-k_FsM',
    ],
    videoNote: 'Versión PT: Oxzs_-k_FsM',
    price: 'El costo es 3% sobre tu facturación mensual (sin incluir los costos de la operadora de tarjetas). Cero inversión inicial. ¿Querés que un asesor calcule qué significa eso para tu estacionamiento? Dejame tu nombre y WhatsApp.',
  },
  'doorway-express': {
    slug: 'doorway-express',
    seoTitle: 'Doorway Express: peaje de flujo continuo, sin filas | Cardnet',
    meta: '"Pague aquí" antes de llegar a la caseta: QR gigante a 30-40 km/h, cobro digital y hasta 600 vehículos/hora. Fin de las filas de peaje.',
    body: [
      'Doorway Express es un modelo de Peaje de Flujo Continuo diseñado para eliminar el cuello de botella más importante de las rutas: la cobranza manual y el procesamiento lento de los terminales de pago tradicionales, origen de retrasos críticos de hasta 10 horas en periodos de alto flujo.',
      'La clave: "Pagar mientras se circula", eliminando la necesidad de detenerse más de 3 segundos o, idealmente, no detenerse en absoluto.',
    ],
    bullets: [
      {
        title: 'Componentes del sistema',
        items: [
          'Pórtico de Pago Anticipado (QR Gigante): a 2-3 kilómetros del peaje, carteles gigantes con un QR que dice "EVITE FILAS — Pague aquí". El usuario, a 30-40 km/h, escanea el QR con su celular sin APP, ingresa su CI/RUC y paga con TD/TC o transferencia. La factura va directa al mail.',
          'Aproximación a casetas de control: a 50-70 metros de la barrera hay un gran QR "USUARIO PAGO ANTICIPADO". Si pagó, se abre la barrera o se habilita la luz VERDE; si no, se deriva al carril manual con luz ROJA.',
        ],
      },
      {
        title: 'Impacto',
        items: [
          'eliminación del manejo de efectivo (errores y robos)',
          'cobro invisible en segundo plano (fluidez total)',
          'procesamiento de 600 vehículos/hora (tránsito fluido incluso en hora pico)',
          'menor costo operativo (menos personal, menos logística de recolección, menos casetas)',
        ],
      },
    ],
    sectors: [
      'Concesionarias de rutas y autopistas',
      'peajes municipales',
      'túneles y puentes',
    ],
    cardy: [
      'Doorway Express termina con las filas de peaje: el usuario paga ANTES de llegar, escaneando un QR gigante a 40 km/h desde el auto, sin APP.',
      'A 50 metros de la barrera escanea otro QR y, si ya pagó, luz verde directo. El sistema procesa hasta 600 vehículos por hora.',
      'Cero efectivo en caseta, cero filas, menos personal. ¿Vemos el video?',
    ],
    videos: [
      'D7UehwPTlAU',
      'DWwSMX7hNwk',
    ],
    price: 'Este proyecto se cotiza según la ruta y el volumen de vehículos. ¿Me dejás tu nombre, WhatsApp y qué concesión manejás? Un asesor te lo detalla.',
  },
  'doorway-biopoint-pro': {
    slug: 'doorway-biopoint-pro',
    seoTitle: 'BioPoint Pro: control de acceso y asistencia biométrico | Cardnet',
    meta: '13 modos de autenticación: facial en 0.3 seg, venas de la palma, huella, QR y NFC. Anti-fraude con detección de vida. Para colegios, industrias y edificios.',
    body: [
      'Doorway BioPoint Pro es mucho más que un lector de asistencia: es un ecosistema de seguridad inteligente basado en un robusto sistema operativo LINUX, que garantiza estabilidad y procesamiento en tiempo real bajo cualquier circunstancia.',
    ],
    bullets: [
      {
        title: '13 modos de autenticación combinada',
        items: [
          'Reconocimiento facial ultra-rápido: identificación en menos de 0.3 segundos',
          'Venas de la palma: tecnología infrarroja de 850 nm, biometría sin contacto y de máxima higiene',
          'Huellas dactilares: sensor de alta resolución con detección de vida integrada',
          'Códigos QR: ideal para visitantes y autorizaciones temporales vía smartphone',
          'Tarjetas Mifare/NFC: compatibilidad con sistemas de proximidad de 13.56 MHz',
        ],
      },
      {
        title: 'Especificaciones',
        items: [
          'procesador AI Facial SH518 Dual-Core 1 GHz',
          'pantalla HD de 4.5-5" (480x854 px)',
          'cámara binocular HD de 2 MP con detección de vida',
          'capacidad de 5.000 rostros, 5.000 palmas y 200.000 registros',
          'operativo de -30 °C a 65 °C',
          'TCP/IP, WIFI y actualizaciones remotas OTA',
        ],
      },
      {
        title: 'Soluciones por sector',
        items: [
          'Colegios y universidades: notificaciones instantáneas de ingreso/salida a los padres, anti-fraude (la detección de vida binocular impide fotos o videos), higiene sin contacto.',
          'Empresas e industrias: informes vía USB en Excel, integración de nómina con SQL y ACCESS, diseño resistente a polvo y humedad (10-90% HR).',
          'Edificios y barrios cerrados: gestión de visitantes con QR desde el celular del residente, domótica integrada (cerraduras, barreras, botones de salida).',
        ],
      },
      {
        title: 'Gestión multiplataforma',
        items: [
          'Sistema CS de escritorio (personal, rondas, ascensores)',
          'Sistema BS en la nube (acceso total desde PC, iPad y móviles)',
          'gestión web directa por IP',
        ],
      },
    ],
    sectors: [
      'Educación',
      'industrias',
      'edificios',
      'barrios cerrados',
      'salud',
    ],
    cardy: [
      'BioPoint Pro identifica a una persona en 0.3 segundos: rostro, venas de la palma, huella, QR o tarjeta. Trece modos combinables.',
      'Lo fuerte es el anti-fraude: la cámara binocular detecta vida, así que ni con una foto te pasan por delante. Ideal para colegios e industrias.',
      'Y es resistente: funciona de -30 a 65 grados, con polvo y humedad. ¿Vemos alguno de sus 4 videos?',
    ],
    videos: [
      'ZZ41T1BBPHk',
      'hXrw5ZvBYSs',
      '-39c492sBCc',
      '0xKvImcQTlU',
    ],
    videoNote: 'Galería de 4 videos',
    price: 'Depende de la cantidad de equipos y modalidad (escritorio o nube). ¿Me dejás tu nombre, WhatsApp y para qué lo necesitás? Un asesor te cotiza hoy.',
  },
  'doorway-city-alert': {
    slug: 'doorway-city-alert',
    seoTitle: 'Doorway City Alert: la ciudad que cuida, rescate en QR | Cardnet',
    meta: 'Puntos de rescate digital en esquinas, paradas y plazas: un escaneo conecta con policía, ambulancia o municipio, con ubicación exacta y video en vivo.',
    body: [
      'En situaciones de crisis, el factor tiempo es el mayor obstáculo: la fricción al llamar, el estrés que impide recordar direcciones y la dificultad de geolocalización cuestan vidas. Doorway City Alert convierte cada esquina en un Punto de Rescate Digital.',
      'Sin aplicaciones: el ciudadano no descarga nada; la emergencia no espera. Un escaneo de entre 0.3 y 3 segundos reemplaza hablar o buscar números. Instalación en paradas de buses, plazas, postes de luz y comercios.',
    ],
    bullets: [
      {
        title: 'Cómo funciona (escaneo dinámico, sin que el usuario diga una palabra)',
        items: [
          'Validación de ubicación: al ser un QR único por ubicación física, el Centro de Operaciones (NOC) recibe la posición exacta con margen de error de milímetros.',
          'Interfaz de supervivencia: una pantalla limpia con tres opciones de un solo toque: POLICÍA (alerta roja inmediata al 911) · AMBULANCIA (asistencia médica urgente) · MUNICIPIO (baches, semáforos, accidentes urbanos).',
          'Evidencia en la nube: el sistema abre la cámara del ciudadano para transmitir video en vivo a la Línea Cloud de Cardnet, como prueba legal inmediata.',
        ],
      },
      {
        title: 'Ventajas para el municipio',
        items: [
          'cero inversión inicial (modelo SaaS)',
          'mantenimiento casi cero (solo cartelería de alta visibilidad, sin electrónica en la calle)',
          'implementación relámpago (sectores o ciudades enteras en días)',
          'gestión de datos con mapas de calor en tiempo real para optimizar patrullaje',
        ],
      },
    ],
    sectors: [
      'Municipalidades',
      'gobiernos locales',
      'fuerzas de seguridad',
      'universidades',
      'centros comerciales',
    ],
    cardy: [
      'City Alert pone un QR de rescate en cada esquina: el ciudadano escanea y elige Policía, Ambulancia o Municipio, sin descargar nada.',
      'El centro de operaciones recibe la ubicación EXACTA (milímetros de error) y video en vivo desde el celular de quien pide ayuda. Prueba legal inmediata.',
      'Para el municipio es SaaS: cero inversión inicial y mapas de calor para optimizar el patrullaje. ¿Vemos el video?',
    ],
    videos: [
      'fbKmu1IrVVM',
    ],
    price: 'Se implementa por zonas o ciudades completas en modelo SaaS. ¿Me dejás tu nombre, WhatsApp y tu municipio u organización? Un asesor arma la propuesta.',
  },
  'doorway-estacionamiento-iii': {
    slug: 'doorway-estacionamiento-iii',
    seoTitle: 'Doorway Estacionamiento III: la Era del SIN | Cardnet',
    meta: 'Sin cámaras, sin barreras, sin cajeros, sin tótems, sin insumos: solo rentabilidad. El celular del cliente es la llave y la billetera. 2.500.000 Gs + IVA.',
    body: [
      'Doorway Estacionamiento III no es solo un sistema de acceso: es la eliminación total de las fricciones físicas y los costos operativos que lastran la rentabilidad de un estacionamiento tradicional. Bienvenidos a la "Era del SIN":',
      'SIN cámaras en la entrada · SIN tótems de tickets · SIN barreras físicas que se rompen o traban · SIN cajeros físicos ni tótems de pago · SIN lectores a la salida · SIN insumos (papel, tinta) · SIN mantenimiento permanente · SIN computadoras locales ni UPS · SIN inversión en hardware obsoleto.',
      'SOLO RENTABILIDAD. Fluidez total en 3 pasos — la tecnología transforma el celular del cliente en la llave y la billetera:',
      'Requisitos mínimos: WIFI en accesos.',
      'Inversión: 2.500.000 Gs + IVA por entrada o salida, con entrega del 70% del saldo al término. Entrega en 30 días.',
    ],
    bullets: [
      {
        title: 'SOLO RENTABILIDAD. Fluidez total en 3 pasos',
        items: [
          'Entrada — El Semáforo Inteligente: el conductor escanea el QR gigante desde la ventana, ingresa su CI/RUC y presiona "OK". El semáforo pasa a VERDE, ingreso registrado digitalmente sin un solo papel.',
          'Estancia — El Pago Ubicuo: en paredes y columnas hay QRs de "PAGUE AQUÍ". El cliente paga con TC, TD, PIX o billeteras digitales. Instantáneo, sin filas, sin APP.',
          'Salida — Validación en Tiempo Real: escanea el QR de salida, el sistema verifica el pago en la nube en milisegundos y el semáforo pasa a VERDE.',
        ],
      },
      {
        title: 'Modelo ganar-ganar (0% riesgo)',
        items: [
          '$0 en insumos',
          'mínima inversión',
          'mínimo mantenimiento',
          '3% de facturación',
        ],
      },
    ],
    sectors: [
      'Estacionamientos comerciales',
      'edificios de oficinas',
      'shoppings',
      'clínicas',
    ],
    cardy: [
      'Estacionamiento III es la \'Era del SIN\': sin cámaras, sin barreras, sin cajeros, sin tótems, sin papel… SOLO rentabilidad.',
      'El celular del cliente es la llave: escanea el QR gigante en la entrada, paga donde quiera con los QR de las columnas y sale con luz verde.',
      'Modelo ganar-ganar: vos no comprás nada, ganamos juntos. ¿Vemos el video?',
    ],
    videos: [
      'BoWfreivbhM',
    ],
    // Documento: "pendiente confirmar redacción exacta con el cliente"
    price: 'La inversión es de 2.500.000 Gs + IVA por entrada o salida, con el 70% del saldo abonado al término. Entrega en 30 días. ¿Te paso los detalles a tu WhatsApp? Dejame tu nombre y número.',
  },
  'doorway-estacionamiento-iv': {
    slug: 'doorway-estacionamiento-iv',
    seoTitle: 'Doorway Estacionamiento IV: control de estacionamientos gratuitos | Cardnet',
    meta: 'Para playas de uso gratuito: control de acceso-salida con QR y CI/RUC, filtro de intrusos 24/7, trazabilidad legal y datos de tus clientes.',
    body: [
      'Doorway Estacionamiento IV optimiza y automatiza la gestión de accesos en estacionamientos de uso gratuito, reemplazando tickets físicos, tarjetas magnéticas y control manual por una experiencia 100% digital y sin contacto.',
      'Para el usuario: rapidez, cero colas, sin contacto y usando herramientas que ya posee (su smartphone y su identificación).',
    ],
    bullets: [
      {
        title: 'Pensado para',
        items: [
          'supermercados y grandes tiendas (rotación y espacio para clientes)',
          'hospitales y centros de salud (registro ordenado de pacientes y visitantes)',
          'clubes sociales y deportivos (acceso exclusivo de socios)',
          'empresas y corporativos (plazas para empleados y visitas autorizadas)',
        ],
      },
      {
        title: 'Funcionamiento',
        items: [
          'Ingreso: el usuario escanea el QR sin bajarse del vehículo, ingresa su CI/RUC en la interfaz web y presiona OK. La barrera se abre o el semáforo pasa de ROJO a VERDE, registrando el inicio de la estadía.',
          'Gestión: el sistema registra en tiempo real el tiempo de permanencia y el punto de acceso/salida utilizado.',
          'Salida: escanea el QR de salida, el sistema valida y libera el egreso.',
        ],
      },
      {
        title: 'Beneficios para la empresa',
        items: [
          'filtro inmediato de intrusos (las personas ajenas se retiran solas)',
          'base de datos y perfiles de consumo (cruce con su ERP para conocer frecuencia y hábitos de sus clientes top)',
          'ahorro drástico en ticketeras, papel y tarjetas',
          'trazabilidad y seguridad legal ante incidentes (registro exacto de qué CI/RUC ingresó y salió a cada hora)',
          'automatización y reducción de personal en accesos',
          'inteligencia de datos (flujos, horas pico, ocupación)',
          'escalabilidad',
        ],
      },
    ],
    sectors: [
      'Supermercados',
      'hospitales',
      'clubes',
      'corporativos',
      'municipios',
    ],
    cardy: [
      'Estacionamiento IV es para playas GRATUITAS: el usuario escanea el QR desde el auto, deja su CI/RUC y entra. Igual para salir.',
      'Resultado: se van los que no son clientes, y vos sabés quién entra, cuánto se queda y cada cuánto vuelve. Hasta lo cruzás con tu sistema de facturación.',
      'Y si pasa un incidente en la playa, tenés el registro legal exacto de cada ingreso y salida. ¿Vemos el video?',
    ],
    videos: [
      'gRiEJY56HV4',
    ],
    price: 'Depende de la cantidad de accesos a automatizar. ¿Me dejás tu nombre, WhatsApp y qué tipo de local tenés? Un asesor te lo cotiza.',
  },
  'doorway-seguro-alert': {
    slug: 'doorway-seguro-alert',
    seoTitle: 'Doorway Seguro Alert: siniestros con video en vivo | Cardnet',
    meta: 'El asegurado escanea un QR y el NOC de la aseguradora lo ve, lo escucha y sabe dónde está en menos de 5 segundos. Scan & Talk, sin apps.',
    body: [
      'Doorway Seguro Alert transforma el concepto de "llamada de auxilio" en una intervención visual inmediata: un salto evolutivo en la gestión de siniestros y asistencia al asegurado.',
      'Respuesta "Zero Fricción": en momentos de alta tensión (accidentes, robos, incendios) se eliminan las barreras tecnológicas y psicológicas. Sin aplicativos: el usuario no descarga nada; usa el QR nativo de cualquier smartphone moderno. El escaneo activa un túnel de comunicación cifrado que aterriza directamente en el NOC (Centro de Operaciones de Red) de la aseguradora, sin usar líneas telefónicas.',
      'El factor diferencial: video en vivo. Al escanear el código, el operador del NOC no solo escucha al usuario: lo ve a él y a lo que él está viendo, y sabe dónde está físicamente (GPS). Esto permite evaluar la gravedad del accidente al instante, identificar daños estructurales, verificar heridos o terceros, y dar instrucciones precisas mientras llega el auxilio.',
    ],
    bullets: [
      {
        title: 'Implementación física por tipo de póliza',
        items: [
          'tarjetas plásticas en la billetera (personales)',
          'stickers de alta resistencia en el parabrisas o tarjetas en la guantera (automotores)',
          'placas o stickers en accesos (hogar y comercio)',
          'puntos de auxilio señalizados (grandes depósitos, industria, fábricas)',
          'QR visibles en el interior de ómnibus (transporte público)',
        ],
      },
      {
        title: 'Ventajas',
        items: [
          'para el asegurado — conexión en menos de 5 segundos, acompañamiento experto en tiempo real, simplicidad Scan & Talk',
          'para la aseguradora — prevención de fraude (el video del siniestro es evidencia irrefutable), eficiencia operativa (despacho exacto del recurso: grúa, ambulancia o perito) y fidelización como marca tecnológica',
        ],
      },
    ],
    sectors: [
      'Aseguradoras',
      'prepagas',
      'brokers',
      'asistencia al viajero',
    ],
    cardy: [
      'Seguro Alert cambia el \'llamá a la aseguradora\' por \'escaneá el QR\': en menos de 5 segundos el operador del NOC te ve, te escucha y sabe dónde estás.',
      'El operador ve el siniestro EN VIVO desde el celular del asegurado: evalúa la gravedad y manda exactamente el recurso que hace falta. Y el video queda como prueba anti-fraude.',
      'Funciona con stickers en autos, tarjetas en billetera, placas en comercios y hasta QR dentro de ómnibus. ¿Te comunico con un especialista para tu aseguradora?',
    ],
    videos: [
      'fbKmu1IrVVM',
    ],
    videoNote: 'Pendiente: video propio, hoy comparte ID con City Alert',
  },
  'doorway-ruta-alert': {
    slug: 'doorway-ruta-alert',
    seoTitle: 'Doorway Ruta Alert: auxilio vial en rutas con QR | Cardnet',
    meta: 'Avería o accidente en ruta: escaneá el QR del ticket de peaje y el centro de operaciones te ve, te escucha y sabe tu ubicación exacta. Sin apps.',
    body: [
      'Doorway Ruta Alert es el salto evolutivo en la asistencia al viajante: transforma la "llamada de auxilio" en una intervención visual inmediata en rutas y autopistas.',
      'Respuesta "Zero Fricción": ante un accidente propio o de terceros, un incendio o una avería, el usuario escanea con la cámara de su celular (sin APP) y activa un túnel de comunicación cifrado que aterriza directamente en el Centro de Operaciones del concesionario de la ruta.',
      'Video en vivo: el operador del NOC no solo escucha: ve lo que el usuario está viendo y sabe dónde está físicamente. Permite evaluar la gravedad del incidente de inmediato, identificar daños en vehículos propios o de terceros, verificar heridos o terceros involucrados, y dar instrucciones de seguridad mientras llega el auxilio.',
      'La innovación en rutas — El QR en el Ticket: se eliminan los carteles con números telefónicos de 5 o más cifras (difíciles de recordar y ver bajo lluvia o de noche): el QR de Ruta Alert va integrado directamente en el ticket de peaje, físico o virtual. En un momento de nerviosismo, el usuario solo toma su ticket y escanea: el sistema envía la geolocalización precisa al NOC, eliminando el error humano al describir kilómetros remotos.',
    ],
    bullets: [
      {
        title: 'Ventajas',
        items: [
          'para el viajante — conexión en menos de 5 segundos, acompañamiento experto, simplicidad Scan & Talk',
          'para el concesionario — prevención de fraude con evidencia de video, despacho exacto del recurso (grúa, ambulancia o perito) y posicionamiento como marca tecnológica',
        ],
      },
    ],
    sectors: [
      'Concesionarias de rutas y autopistas',
      'corredores viales',
      'asistencia mecánica',
    ],
    cardy: [
      'Ruta Alert pone el auxilio vial en el ticket de peaje: si te quedás tirado en la ruta, escaneás el QR y el operador del concesionario te ve en vivo y sabe tu ubicación exacta.',
      'Nada de buscar carteles con números de teléfono bajo la lluvia o de noche: el QR está en tu ticket. El sistema despacha la grúa o ambulancia que realmente hace falta.',
      'Menos fraude de reportes inflados y mejor imagen para la concesionaria. ¿Vemos el video?',
    ],
    videos: [
      'pQi2-XOG-N0',
    ],
    price: 'Se implementa por corredor vial. ¿Me dejás tu nombre, WhatsApp y qué ruta o tramo concesionado manejás? Un asesor arma la propuesta.',
  },
  'doorvi-edificios': {
    slug: 'doorvi-edificios',
    seoTitle: 'DoorVi Edificios: citofonía QR sin cables ni obras | Cardnet',
    meta: 'Reemplazá el videoportero por una placa QR: videollamada al residente desde el celular del visitante, sin instalar apps. Cero costo de instalación, mantenimiento cero.',
    body: [
      'DoorVi Edificios desmaterializa la citofonía tradicional en edificios y barrios cerrados: reemplaza por completo el hardware pesado, el cableado estructurado y el consumo eléctrico constante por una solución inteligente basada al 100% en códigos QR y aplicaciones móviles.',
      'Concepto central: el visitante inicia una videollamada o llamada de audio instantánea de forma remota sin instalar ninguna aplicación en su smartphone. El acceso no requiere cableado físico, fuentes de alimentación, baterías ni conexión a la red eléctrica.',
      'Arquitectura: una placa matriz (acrílico, plástico de alta resistencia o aluminio anodizado) en el lobby, portón principal o garita. Al escanear el QR, el visitante accede a un directorio virtual cifrado que protege la privacidad ocultando números y nombres: solo muestra la nomenclatura física (ej. Torre A — Depto 1802). Al seleccionar la unidad, se genera una videollamada HD web hacia la app DoorVi de los residentes autorizados, con apertura remota del acceso desde la propia llamada.',
      'Conclusión comercial: DoorVi Edificios reduce el costo de instalación de corrientes débiles en un 100% y lleva el mantenimiento físico a cero.',
    ],
    bullets: [
      {
        title: 'Ventajas estratégicas',
        items: [
          'Centralización costo cero: toda la comunicación y bitácora en una sola plataforma (app-to-app y web-to-app), sin central telefónica física, cables ni UPS.',
          'Seguridad y trazabilidad: registro fotográfico automático del visitante, bitácora digital forense en la nube con marcas de tiempo exactas, invitaciones QR temporales por WhatsApp para invitados.',
          'Privacidad y experiencia: anonimato end-to-end del residente, modo "No Molestar" programable, bloqueo de usuarios no deseados, integración API con cerraduras electrónicas (Smart Locks).',
          'Sostenibilidad y resiliencia: la placa es pasiva (inmune a rayos, sobretensiones y humedad), logística inteligente para entregas de paquetería y certificación eco-friendly (Green Buildings).',
        ],
      },
    ],
    sectors: [
      'Edificios residenciales',
      'barrios cerrados',
      'desarrollos inmobiliarios',
      'administradoras',
    ],
    cardy: [
      'DoorVi Edificios mata al videoportero: una placa QR en la entrada y el visitante hace una videollamada al depto desde su celu, SIN instalar nada.',
      'El residente ve quién es, habla y abre el portón desde la misma llamada. Todo queda registrado con foto y hora en la bitácora.',
      'Lo mejor para la administradora: cero instalación de cables, cero mantenimiento, invitados con QR temporales. ¿Vemos el video?',
    ],
    videos: [
      'NwekjsbAR98',
    ],
    price: 'El costo depende de la cantidad de unidades del edificio. ¿Me dejás tu nombre, WhatsApp y cuántas unidades tiene? Un asesor te lo calcula.',
  },
  'doorvi-residencias': {
    slug: 'doorvi-residencias',
    seoTitle: 'DoorVi Residencias: timbre QR para tu casa | Cardnet',
    meta: 'Un sticker QR en tu portón: el visitante te hace una videollamada a tu celular estés donde estés, sin obras, cables ni perforaciones.',
    body: [
      'DoorVi Residencias reemplaza por completo los intercomunicadores cableados, videoporteros tradicionales y timbres físicos por un sistema inteligente basado en un único código QR. Diseñado para casas, villas, residencias unifamiliares y propiedades en barrios cerrados: digitaliza el acceso a tu hogar sin obras, cables ni perforaciones.',
      'DoorVi no es solo un timbre: es la evolución de la infraestructura de comunicación y automatización del hogar, elevando la seguridad y la plusvalía de tu residencia. (*) opcional.',
    ],
    bullets: [
      {
        title: 'Una experiencia sin fricciones',
        items: [
          'Instalación instantánea: se coloca un sticker QR de DoorVi en tu portón, entrada o fachada. Pégalo y listo, sin alterar la estética de tu propiedad.',
          'Escaneo sin aplicaciones: el visitante escanea el QR con la cámara de su propio teléfono. No descarga nada. Al instante se genera la interfaz para llamarte.',
          'Conexión global: recibís una videollamada instantánea en la app DoorVi de tu smartphone, estés donde estés (en casa, en la oficina o en cualquier parte del mundo).',
        ],
      },
      {
        title: 'Características clave',
        items: [
          'Seguridad fotográfica automatizada: cada escaneo genera un registro fotográfico de la visita: historial claro de quién estuvo en tu puerta.',
          'Control de accesos remoto: con un toque abrís puertas y portones vehiculares a distancia.',
          'Hogar inteligente expandido: la app también controla luces, bombas de riego, sistemas de piscina (*) y otros dispositivos.',
          'Versatilidad absoluta: funciona igual para una residencia unifamiliar o comunidades cerradas sin límite de unidades.',
        ],
      },
    ],
    sectors: [
      'Casas',
      'villas',
      'quintas',
      'barrios cerrados',
      'residencias de alquiler',
    ],
    cardy: [
      'DoorVi Residencias es un sticker QR en tu portón: el visitante lo escanea y te llega una videollamada al celu, estés donde estés.',
      'Lo ves, hablás y abrís con un toque. Cada visita queda registrada con foto y hora.',
      'Sin obras ni cables: lo instalás vos mismo en un minuto. ¿Vemos el video?',
    ],
    videos: [
      'U7hWpAeY5w8',
    ],
    price: 'Depende de si es para una casa o para un barrio cerrado completo. ¿Me dejás tu nombre, WhatsApp y cuál es tu caso? Un asesor te lo confirma.',
  },
  'doorway-bio-cuantico': {
    slug: 'doorway-bio-cuantico',
    seoTitle: 'Doorway Bio-Cuántico: escáner de bienestar corporal | Cardnet',
    meta: 'Análisis de bienestar en 100 segundos con IA: más de 400 puntos medidos a través de la mano, con reporte claro por áreas y sistemas del cuerpo.',
    body: [
      'El escáner de Doorway Bio-Cuántico es una herramienta tecnológica que analiza el bienestar de tu cuerpo mediante impulsos naturales.',
    ],
    bullets: [
      {
        title: 'Cómo funciona',
        items: [
          'Tu cuerpo habla a través de energía: cada célula, órgano y tejido produce pequeñas señales eléctricas y magnéticas. Cuando estás estresado, cansado o te faltan nutrientes, esas señales cambian. El escáner está diseñado para escuchar y leer esos cambios.',
          'Lee las señales a través de tu mano: la palma y los dedos concentran una enorme cantidad de terminaciones nerviosas y puntos de energía (meridianos) que dan lecturas muy exactas y estables. El sistema está calibrado exclusivamente para la piel de la mano.',
          'Una señal suave que te conecta: el equipo envía un impulso eléctrico súper suave y seguro a través de tu mano — tan sutil que ni lo sentís, similar a la energía de la pantalla de tu celular — y mide cómo reacciona tu cuerpo.',
          'Inteligencia Artificial que compara: la IA contrasta tus datos con una gran base de datos de cómo "vibra" un cuerpo sano (órganos, defensas, nutrientes, niveles de estrés) y analiza más de 400 puntos de bienestar en solo 100 segundos.',
          'Resultados claros: un reporte ordenado por áreas y sistemas del cuerpo, mostrando dónde hay equilibrio y en qué puntos conviene prestar más atención.',
        ],
      },
    ],
    sectors: [
      'Farmacias',
      'centros de bienestar',
      'gimnasios',
      'spas',
      'consultorios',
      'tiendas de salud',
    ],
    cardy: [
      'Bio-Cuántico analiza tu bienestar en 100 segundos: apoyás la mano en el escáner y la IA mide más de 400 puntos del cuerpo.',
      'Te va un reporte clarito por áreas y sistemas: dónde estás en equilibrio y dónde conviene poner atención. Ojo: es una guía de bienestar, no reemplaza al médico.',
      'Ideal para farmacias, gimnasios y centros de bienestar que quieren sumar un servicio estrella. ¿Vemos el video?',
    ],
    videos: [
      'QQn7f2hQurk',
    ],
    price: 'Depende de si es para uso profesional o para tu local comercial. ¿Me dejás tu nombre, WhatsApp y cómo lo querés usar? Un asesor te lo confirma.',
    disclaimer: 'Nota importante: este equipo no da diagnósticos médicos, no trata enfermedades ni reemplaza tus análisis de laboratorio. Lo que hace es medir la energía de tu cuerpo para darte una guía clara de cómo te encuentras.',
  },
  'doorway-cortex': {
    slug: 'doorway-cortex',
    seoTitle: 'Doorway Cortex: soluciones con IA por WhatsApp | Cardnet',
    meta: 'Reservas, cobros, triajes y gestiones con Inteligencia Artificial que opera 100% sobre WhatsApp. Sin instalar apps, 24/7, en menos de 10 segundos.',
    body: [
      'La familia Doorway Cortex despliega una capa de inteligencia operativa 100% conversacional sobre WhatsApp Business API: los clientes, socios, pacientes o colaboradores gestionan lo que necesitan escribiendo o mandando una nota de voz, en lenguaje natural, en menos de 10 segundos y a cualquier hora.',
      'La IA entiende texto libre, notas de voz y fotos (OCR), en español, guaraní, jopara, portugués e inglés, aplica las reglas de negocio de cada organización, cobra, confirma, deriva a un humano cuando corresponde y deja todo registrado con trazabilidad completa.',
    ],
    cardy: [
      'Doorway Cortex pone a la IA a trabajar por WhatsApp para tu negocio: turnos, cobros, triajes y gestiones sin instalar nada. ¿Qué área te interesa?',
    ],
    cardyMenu: [
      'Barberías',
      'Salud: telemedicina y turnos',
      'Farmacias',
      'Edificios',
      'Hospitales',
      'Emergencias ID',
      'Seguros',
      'Ver todo',
    ],
    videos: [],
  },
  'cortex-barberias': {
    slug: 'cortex-barberias',
    seoTitle: 'Cortex Barberías: turnos por WhatsApp con pago anticipado',
    meta: 'Turnos por WhatsApp con pago anticipado, cero no-show y liquidación automática de comisiones al barbero. Multi-sucursal y cero fricción.',
    body: [
      'Doorway Cortex Barberías automatiza todo el ciclo comercial y operativo de redes y cadenas de barberías con múltiples sucursales, mediante bots conversacionales con IA en WhatsApp.',
      'Reserva con pago anticipado: el cliente elige sucursal y su barbero de cabecera (o asignación automática al primer disponible). Para bloquear el turno, el sistema exige el pago anticipado por pasarelas digitales integradas: el compromiso es real y el ausentismo financiero (no-show) desaparece.',
      'Política de cambios automatizada: primer cambio gratuito dentro del plazo; segundo cambio con penalización automática del 30% del valor abonado, reteniendo ese porcentaje y reprogramando el saldo.',
      'Liquidación y pago automático al barbero: al retirarse el cliente, el barbero marca el servicio como "Finalizado". La plataforma calcula al instante las comisiones según la regla acordada y ejecuta una orden de pago automática directo a la cuenta bancaria o billetera del barbero, con comprobante digital inmediato en su WhatsApp y panel de control.',
      'Panel multi-sucursal: ocupación de todas las sucursales, ingresos brutos diarios y flujo de pagos a profesionales en tiempo real. Cero cierres de caja manuales, cero planillas de cálculo y cero disputas salariales. Retención y motivación del talento (el barbero cobra al toque), cero riesgo financiero, automatización integral Zero Touch y escalabilidad instantánea para franquicias.',
    ],
    sectors: [
      'Cadenas de barberías',
      'franquicias',
      'peluquerías',
      'estéticas con sillas alquiladas',
    ],
    cardy: [
      'Cortex Barberías: tus clientes piden turno por WhatsApp y pagan ANTES. El no-show desaparece de tu agenda.',
      'Cuando termina el corte, el sistema calcula la comisión y le transfiere el dinero al barbero automáticamente, con comprobante al toque. Cero disputas de fin de semana.',
      'Primer cambio gratis, segundo con 30% de penalización: la agenda se ordena sola. ¿Vemos el video?',
    ],
    videos: [
      '_6xU1p3FN4o',
    ],
    videoNote: 'Verificar ID',
    price: 'El costo depende de la cantidad de sucursales y sillas. ¿Me dejás tu nombre, WhatsApp y cuántas sucursales tenés? Un asesor te lo confirma hoy.',
  },
  'cortex-bio-pass': {
    slug: 'cortex-bio-pass',
    seoTitle: 'Bio-Pass: historial clínico y Emergency ID con QR | Cardnet',
    meta: 'Un sticker QR con tu historial de emergencia: tipo de sangre, alergias y SOS. Tu ficha médica privada con PIN. Todo por WhatsApp.',
    body: [
      'Doorway Cortex Bio-Pass (Mobile Health Passport) resuelve dos grandes desafíos: la fragmentación de la información médica y la respuesta inmediata ante emergencias (Emergency ID).',
      'Un sticker QR adhesivo de alta durabilidad (para el smartphone, carnet o casco) vinculado a una infraestructura en la nube respaldada por IA, con doble capa de acceso:',
      'A. Modo Emergencia (público, sin PIN) — para paramédicos, brigadistas y rescatistas: identificación completa (nombre, foto, tipo de sangre, domicilio) · botón SOS directo al familiar o tutor en un clic · alertas visibles de riesgo (diabetes, epilepsia, hipertensión, marcapasos o válvulas) · alergias severas (penicilina, ibuprofeno, picaduras) y medicamentos de riesgo (anticoagulantes).',
      'B. Modo Consulta (privado, con PIN) — para el médico de cabecera: autenticación fuerte con PIN de 4 dígitos o biometría (FaceID/huella) · ficha médica unificada (consultas, antecedentes quirúrgicos, vacunas) · estudios en la nube (análisis, radiografías, ecografías, tomografías).',
      'Gestión inteligente por WhatsApp: el usuario envía una foto de su estudio o receta y la IA la lee (OCR), clasifica y archiva. Actualizaciones en tiempo real por mensaje, y alertas de seguridad con ubicación, fecha y hora de cada escaneo.',
      'Seguridad: cifrado Cero-Conocimiento — la información privada se encripta con una clave derivada del PIN; ni los servidores ni los administradores acceden a los registros. Kits co-branded con la marca de tu empresa o club.',
    ],
    bullets: [
      {
        title: 'Aplicación por sector',
        items: [
          'empresas e industrias (salud ocupacional)',
          'clubes deportivos (ficha médica de atletas y socios)',
          'aseguradoras y prepagas (menos duplicación de exámenes)',
          'usuarios en general (toda su historia en un solo lugar)',
        ],
      },
    ],
    sectors: [
      'Usuarios en general',
      'clubes',
      'aseguradoras',
      'prepagas',
      'medicina laboral',
    ],
    cardy: [
      'Bio-Pass convierte un sticker QR en tu historial de emergencia: los rescatistas escanean y al instante ven tu tipo de sangre, alergias y contacto SOS.',
      'Tu ficha médica privada va con PIN: consultas, estudios y vacunas en la nube, protegida con cifrado donde ni nosotros podemos verla.',
      'Lo mejor: cargás todo mandando la foto de tu receta por WhatsApp y la IA la archiva sola. ¿Vemos el video?',
    ],
    videos: [
      'PWQSRtCLiu8',
    ],
    price: 'Depende de si es personal, para tu club o para una empresa. ¿Me dejás tu nombre, WhatsApp y cuál es tu caso? Un asesor te lo confirma.',
  },
  'cortex-edificios': {
    slug: 'cortex-edificios',
    seoTitle: 'Cortex Edificios: reservas de áreas comunes por WhatsApp',
    meta: 'Reservá quinchos, canchas y salas por WhatsApp en 10 segundos. Validación de expensas, QR para invitados y tickets de mantenimiento.',
    body: [
      'La administración tradicional de edificios sufre una fricción constante: libros de actas perdidos, llamadas interminables, disputas por horarios de quinchos y pésima trazabilidad de expensas y multas. Doorway Cortex resuelve todo por WhatsApp, las 24 horas.',
      'Flujo conversacional: el residente escribe o manda una nota de voz ("quiero reservar el quincho el sábado al mediodía para 15") y la IA: (1) valida el padrón — bloqueo automático si hay expensas atrasadas o sanciones previas; (2) bloquea el cupo y calcula arancel o garantía si aplica; (3) emite el comprobante digital con QR de acceso.',
      'Facility Management: el vecino reporta una falla con foto y geolocalización ("el portón del subsuelo 2 está traba"), la IA categoriza, genera el ticket y deriva a mantenimiento con seguimiento del tiempo de resolución.',
    ],
    bullets: [
      {
        title: 'Gestión de áreas comunes',
        items: [
          'quinchos y parrillas (turnos, disponibilidad y capacidad máxima)',
          'salas de reuniones y business center',
          'salas de juegos, pool y SUM',
          'gimnasio con control de aforo y turnos de clases',
          'canchas de pádel/tenis',
          'piscinas',
          'estacionamiento temporal para visitas',
        ],
      },
      {
        title: 'Infraestructura conectada',
        items: [
          'cada invitado recibe su QR temporal por WhatsApp para la portería',
          'luces y climatización encendidas solo durante la ventana horaria de la reserva (ahorro energético masivo)',
          'alertas de ruido 30 minutos antes del fin del turno',
          'coordinación de mudanzas con bloqueo automático del ascensor de servicio',
        ],
      },
      {
        title: 'Para el consorcio',
        items: [
          '-80% de carga operativa en administración y portería',
          '+100% de transparencia en asignaciones',
          'aumento de la recaudación de expensas (las reservas se condicionan al estado de cuenta)',
          'pagos integrados en el chat',
          'panel analítico con ocupación, historial y métricas para asambleas',
        ],
      },
    ],
    sectors: [
      'Edificios residenciales',
      'conjuntos habitacionales',
      'administradoras',
      'constructoras',
    ],
    cardy: [
      'Cortex Edificios: los vecinos reservan el quincho o la cancha por WhatsApp en 10 segundos, y el sistema valida que estén al día con las expensas.',
      'Cada invitado recibe su QR temporal, las luces y el aire se prenden solos durante la reserva, y las mudanzas se coordinan sin conflictos.',
      'Y si un vecino reporta una gotera con una foto, se genera el ticket de mantenimiento al toque. ¿Vemos el video?',
    ],
    videos: [
      'avHeTzh4r_E',
    ],
    price: 'Depende del tamaño del edificio y las áreas a gestionar. ¿Me dejás tu nombre, WhatsApp y tu edificio o administradora? Un asesor arma la propuesta.',
  },
  'cortex-farmacias': {
    slug: 'cortex-farmacias',
    seoTitle: 'Cortex Farmacias: atención y venta 24/7 por WhatsApp',
    meta: 'Stock, recetas con OCR y delivery por WhatsApp 24/7. La farmacia que nunca cierra, con protocolos de seguridad y compliance.',
    body: [
      'En el sector farmacéutico, la velocidad de respuesta define la venta. Hoy los clientes enfrentan líneas colapsadas, demoras para confirmar stock y frustración a altas horas buscando un remedio. Doorway Cortex convierte WhatsApp en el mostrador digital de la farmacia, 24/7.',
      'Lo que provee la farmacia: API de stock y precios, número dedicado de WhatsApp Business, pasarela de pagos (Bancard, Visión u otros), matriz de restricciones de venta y genéricos equivalentes, protocolo para recetas con retención física, calendario de farmacias de turno, catálogo de productos de paso para up-selling y definición de stock fraccionado.',
      'Seguridad y compliance: si el cliente describe síntomas graves ("me duele el pecho, me falta el aire"), la IA no vende ni aconseja: deriva inmediatamente a emergencias o al regente farmacéutico. El tono del bot se configura para transmitir empatía y calma, no comerciales.',
    ],
    bullets: [
      {
        title: 'Casos de uso',
        items: [
          'Búsqueda inteligente de medicamentos: el cliente pregunta "¿tienen Metformina 850mg?" y la IA consulta el sistema central en tiempo real: precios, presentaciones y sucursales cercanas con stock.',
          'Recetas con visión artificial (OCR): el cliente manda una foto de su receta; el sistema la lee, valida vigencia, verifica disponibilidad y genera el carrito o la orden de delivery automáticamente.',
          'Delivery o Click & Collect: la IA procesa el GPS del cliente, calcula la farmacia más cercana con stock y coordina pago seguro con links integrados.',
          'Recordatorios de medicación crónica: alertas automatizadas de reposición para tratamientos prolongados, con envío a domicilio.',
        ],
      },
      {
        title: 'Impacto',
        items: [
          '-90% en tiempo de respuesta',
          '+35% de conversión en delivery',
          '-60% de carga en mostradores y call centers',
          'fidelización 24/7 (captura pedidos de madrugada, feriados y fines de semana)',
        ],
      },
    ],
    sectors: [
      'Farmacias',
      'cadenas de salud',
      'distribuidoras farmacéuticas',
    ],
    cardy: [
      'Cortex Farmacias: el cliente pregunta por WhatsApp si tenés un remedio en stock y responde la IA en segundos, a cualquier hora.',
      'Manda la foto de su receta, la IA la lee, arma el carrito y coordina el delivery o el retiro. Venta 24/7 sin cola telefónica.',
      'Con protocolos de seguridad: si describe un síntoma grave, deriva directo a emergencias. ¿Vemos el video?',
    ],
    videos: [
      'nDrcB8Cpl1Q',
    ],
    price: 'El costo depende de la cantidad de sucursales y la integración con tu sistema. ¿Me dejás tu nombre, WhatsApp y tu cadena? Un asesor te lo detalla.',
  },
  'cortex-hospital-universidad': {
    slug: 'cortex-hospital-universidad',
    seoTitle: 'Cortex Hospital: gestión integral conversacional 24/7',
    meta: 'Turnos, admisiones, quirófanos, prevención de glosas y compliance en un solo asistente conversacional 24/7 para hospitales y universidades.',
    body: [
      'La gestión de un hospital de alta densidad y un complejo universitario integrado enfrenta fricción permanente: disputas por quirófanos, congestión en admisiones, glosas de aseguradoras, falta de trazabilidad biomédica y logística académica paralela. Doorway Cortex – Edición Integral resuelve todo por WhatsApp, en menos de 10 segundos, las 24 horas, sin instalar aplicaciones.',
      'Panel de dirección: métricas de aseguradoras y glosas, indicadores financieros por unidad, ocupación de camas y quirófanos, cobertura de guardias y trazabilidad completa en tiempo real.',
    ],
    bullets: [
      {
        title: 'Módulos de gestión',
        items: [
          'Seguros, admisión y prevención de glosas: validación de cobertura en tiempo real con APIs de aseguradoras, pre-auditoría de facturación (CIE-10, nomencladores, firmas) para reducir rechazos a cero, autorizaciones, cálculo y cobro de co-pagos con enlace de pago en el chat.',
          'Pacientes ambulatorios: turnos con recordatorios automáticos, check-in por QR en tótems que notifica al especialista.',
          'Diagnóstico y hemodiálisis: órdenes por foto o texto, resultados encriptados al WhatsApp del paciente, turnos optimizados de tomógrafos y resonadores, agendas fijas de tratamientos crónicos.',
          'Farmacia hospitalaria: receta electrónica vinculada, dispensación con control de lotes y vencimientos.',
          'Quirófanos e internación: agendas diferenciadas, bloqueo automático ante observaciones pendientes, protocolo de limpieza activado por alta médica.',
          'Desinfección y residuos: certificación fotográfica de sanitización, alertas de contenedores con tickets de retiro prioritario.',
          'Accesos, RRHH y guardias: QRs temporales diferenciados para familiares y estudiantes, control de asistencia, bolsa dinámica de reemplazos.',
          'Alimentación: dietas clínicas vinculadas a la prescripción médica, comedor para personal, cafetería universitaria y control bromatológico.',
          'Legal y compliance: aceptación digital de términos y consentimientos informados, Modo Inspección con reportes certificados e inalterables para auditorías del Ministerio de Salud y habilitaciones académicas.',
          'Facility Management: reportes de fallas por foto con tickets y seguimiento de SLA.',
        ],
      },
    ],
    sectors: [
      'Hospitales',
      'sanatorios',
      'universidades',
      'complejos hospital-academia',
    ],
    cardy: [
      'Cortex Hospital-Universidad es la edición integral: turnos, admisiones, quirófanos, camas, laboratorio, dietas clínicas y guardias, todo conversacional por WhatsApp.',
      'Su fortaleza: prevención de glosas con aseguradoras y trazabilidad total para auditorías con reportes inalterables.',
      'Y para la dirección: panel analytics en tiempo real de ocupación, recaudación y cumplimiento. Este proyecto se asesora personalmente: ¿te comunico con un especialista?',
    ],
    videos: [
      'wHfik6ZldkE',
    ],
  },
  'cortex-bio-pass-empresas': {
    slug: 'cortex-bio-pass-empresas',
    seoTitle: 'Cortex Bio-Pass Empresas: Emergency ID para tu personal',
    meta: 'Sticker QR con ficha de emergencia para industrias, retail y logística: respuesta ágil en accidentes y salud ocupacional ordenada.',
    body: [
      'En una planta, un depósito o un supermercado, los rescatistas pierden minutos valiosos identificando alergias, condiciones preexistentes o contactos familiares. Doorway Cortex Bio-Pass Empresas elimina la atención a ciegas en los minutos más críticos y ordena la información de salud ocupacional.',
      'Cómo funciona: cada colaborador lleva un sticker QR de alta durabilidad (adhesivo para smartphone, carnet corporativo o casco) vinculado a la nube con IA. Administración por WhatsApp, sin descargar apps. Doble acceso:',
      'Gestión inteligente: el colaborador manda la foto de su estudio, receta o certificado de aptitud por WhatsApp y la IA la lee, clasifica y archiva (OCR). Cada escaneo genera una notificación con ubicación, fecha y hora.',
      'Cifrado Cero-Conocimiento: ni los servidores ni los administradores acceden a los registros confidenciales.',
    ],
    bullets: [
      {
        title: 'El problema que resuelve',
        items: [
          'atención a ciegas en accidentes',
          'dispersión de estudios y diagnósticos entre múltiples profesionales',
          'lentitud y errores en la prevención ocupacional (fichas médicas y certificados de aptitud)',
          'riesgo operativo y legal por demora en conocer datos vitales',
        ],
      },
      {
        title: 'Cómo funciona',
        items: [
          'Modo Emergencia (público, sin PIN): nombre, foto, tipo de sangre, domicilio, botón SOS al familiar, alertas de riesgo y alergias severas.',
          'Modo Consulta (privado, con PIN): PIN de 4 dígitos o biometría, ficha unificada de consultas y vacunas, estudios en la nube.',
        ],
      },
      {
        title: 'Impacto por tipo de organización',
        items: [
          'industrias y fábricas (respuesta ágil, cultura de prevención)',
          'centros logísticos y depósitos (identificación rápida en turnos rotativos)',
          'supermercados y retail (cobertura de piso, depósito y turnos extendidos)',
          'transporte (historial disponible sin archivos físicos)',
        ],
      },
      {
        title: 'Beneficios para la empresa',
        items: [
          'respuesta más rápida y precisa en accidentes',
          'fichas y certificados actualizados con menor carga administrativa',
          'trazabilidad de quién escaneó, cuándo y desde dónde',
          'kits co-branded con el escudo de la empresa',
        ],
      },
    ],
    sectors: [
      'Industrias',
      'fábricas',
      'centros logísticos',
      'supermercados',
      'retail',
      'transporte',
    ],
    cardy: [
      'Bio-Pass Empresas: cada colaborador lleva su ficha de emergencia en un sticker QR del casco o del carnet. En un accidente, la brigada ve alergias y tipo de sangre al instante.',
      'Medicina laboral carga certificados y estudios por WhatsApp con OCR: se acabaron los archivos físicos dispersos.',
      'Y con trazabilidad total de quién escaneó, cuándo y dónde. ¿Vemos el video?',
    ],
    videos: [
      'jTZ19uQYMjw',
    ],
    price: 'Depende de la cantidad de colaboradores. ¿Me dejás tu nombre, WhatsApp y cuánto personal tenés? Un asesor te cotiza hoy.',
  },
  'cortex-medical-center': {
    slug: 'cortex-medical-center',
    seoTitle: 'Medical Center: telemedicina 24/7 por WhatsApp | Cardnet',
    meta: 'Telemedicina 24/7 por WhatsApp: triaje con IA, médicos matriculados y recetas con firma digital. Hasta 70% más económico.',
    body: [
      'Doorway Cortex Medical Center es una plataforma integral de Telemedicina y Orientación Médica 24/7 que funciona a través de WhatsApp, combinando un motor de IA para el triaje con médicos especialistas matriculados. Consultas, diagnósticos preliminares y recetas con firma digital, sin desplazamientos físicos.',
      'Objetivo: transformar WhatsApp en un consultorio digital accesible, seguro y económico — hasta 60-70% más barato que una consulta presencial — eliminando esperas en salas de urgencia.',
      'Base técnica: cloud AWS/GCP, PostgreSQL y Redis, Meta Cloud API, motor LLM guiado por reglas estrictas, motor de firma digital PKI y webhooks de pagos.',
    ],
    bullets: [
      {
        title: 'El flujo continuo',
        items: [
          'Ingreso e identificación: el paciente escribe por WhatsApp y se identifica con su C.I.',
          'Triaje inteligente (IA): si detecta riesgo de vida, frena la consulta remota y deriva de inmediato al 911 o al centro hospitalario más cercano.',
          'Aceptación de términos: consentimiento informado explícito.',
          'Pago Express in-chat: QR dinámico, link o suscripción; la IA valida la transacción.',
          'Atención médica: el médico de guardia atiende por chat, voz o videollamada cifrada, sin revelar su número privado.',
          'Receta digital: PDF con Firma Digital Avanzada (código QR) de validez jurídica, enviado automáticamente al chat.',
          'Liquidación: pago automatizado a doctores y encuesta post-consulta.',
        ],
      },
      {
        title: 'Implementación en 6 fases',
        items: [
          'infraestructura segura (cumplimiento HIPAA/GDPR)',
          'backend y calibración del triaje IA',
          'panel médico web con vademécum y firma digital',
          'pasarela de pagos',
          'QA y auditoría con médicos auditores (simulación de casos límite y pentesting)',
          'despliegue por etapas (piloto acotado y luego activación 24/7)',
        ],
      },
    ],
    sectors: [
      'Centros médicos',
      'seguros de salud',
      'prepagas',
      'médicos independientes',
    ],
    cardy: [
      'Medical Center: telemedicina 24/7 por WhatsApp. La IA hace el triaje y, si es riesgo vital, manda directo al 911.',
      'El paciente paga en el chat, atiende el médico de guardia por chat o videollamada cifrada, y la receta llega en PDF con firma digital.',
      'Hasta 60-70% más barato que la consulta presencial. ¿Vemos el video?',
    ],
    videos: [
      'CCbQp0aBwkY',
    ],
    price: 'El costo depende del modelo (centro médico propio o marca blanca). ¿Me dejás tu nombre, WhatsApp y tu organización? Un asesor te lo detalla.',
  },
  'cortex-reserva-consultas-medicas': {
    slug: 'cortex-reserva-consultas-medicas',
    seoTitle: 'Reserva de Consultas Médicas con IA por WhatsApp',
    meta: 'Agendamiento con IA que entiende voz y texto en varios idiomas. Turnos confirmados con pago, recordatorios y cero ausencias.',
    body: [
      'Doorway Cortex Reserva de Consultas Médicas es un ecosistema conversacional e inteligente de agendamiento que opera 100% sobre WhatsApp. A diferencia de los bots rígidos ("Marque 1, Marque 2"), la IA conversacional es multimodal y multilingüe: el paciente envía notas de voz o texto libre en español, guaraní, jopara, portugués, inglés u otros idiomas, y el sistema interpreta, gestiona disponibilidad, cobra y confirma sin fricción.',
    ],
    bullets: [
      {
        title: 'Matriz de operación y reglas de negocio',
        items: [
          'Horario: lunes a viernes, 08:00 a 18:00 (bloques de 30 minutos)',
          'Cobro: la reserva se confirma únicamente tras validar el pago',
          'Inasistencia: retención del 50% en caso de no-show',
          'Re-agendamientos: 1er cambio gratuito · 2do cambio con recargo del 30% · 3er cambio deriva a operador humano',
          'Recordatorios: automáticos 24 horas y 3 horas antes, con ubicación en Google Maps',
        ],
      },
      {
        title: 'Impacto esperado',
        items: [
          '+35% en conversión de turnos agendados',
          '-50% de ausentismo (no-shows)',
          '-70% de carga operativa en recepción y call center',
        ],
      },
      {
        title: 'Para el médico',
        items: [
          'protección de honorarios (el turno solo se bloquea con el pago; el no-show retiene el 50%)',
          'ficha previa limpia del paciente con su motivo de consulta estructurado',
          'si el doctor debe reprogramar, la IA reacomoda a todos sus pacientes automáticamente',
        ],
      },
      {
        title: 'Módulos complementarios',
        items: [
          'panel web de gestión humana (handoff a recepcionistas cuando la IA lo activa)',
          'lista de espera inteligente que recupera cancelaciones ofreciendo el turno a otros pacientes',
          'deslinde de responsabilidad antes del pago',
          'verificación de comprobantes con OCR y factura electrónica',
          'acreditación en línea del pago a cada doctor según cierra consultas',
        ],
      },
    ],
    sectors: [
      'Consultorios',
      'centros médicos',
      'sanatorios',
      'doctores independientes',
      'policonsultorios',
    ],
    cardy: [
      'Reserva de Consultas: el paciente escribe o manda un audio en guaraní, jopara, español o portugués, y la IA agenda, cobra y confirma.',
      'El turno se bloquea solo con el pago; si no va, se retiene el 50%. Recordatorios 24 y 3 horas antes con el mapa.',
      'Resultado: +35% de turnos agendados y -50% de ausencias. ¿Vemos el video?',
    ],
    videos: [
      'vqCeR9IUzHA',
    ],
    price: 'El costo depende de la cantidad de médicos y consultorios. ¿Me dejás tu nombre, WhatsApp y tu centro? Un asesor te lo confirma.',
  },
  'cortex-seguros': {
    slug: 'cortex-seguros',
    seoTitle: 'Cortex Seguros: siniestros y asistencia vial 24/7',
    meta: 'Siniestros y asistencia vial por WhatsApp 24/7: validación de póliza en segundos y despacho automático de grúas. Anti-fraude con evidencia.',
    body: [
      'Los call centers de seguros tradicionales dejan a los asegurados esperando minutos u horas en el peor momento de su vida. Doorway Cortex Seguros reemplaza el teléfono por un asistente conversacional inteligente disponible 24/7/365 en WhatsApp: el asegurado escribe o manda un audio de inmediato.',
    ],
    bullets: [
      {
        title: 'El flujo operativo del asegurado',
        items: [
          'Reporte inmediato: "choqué en la esquina", "se me pinchó la goma", "me quedé sin batería" — por texto, nota de voz o fotos del accidente, en español, guaraní, jopara, portugués o inglés.',
          'Triaje y geolocalización automática: la IA procesa la ubicación GPS en tiempo real y categoriza el evento (siniestro grave, asistencia menor, grúa).',
          'Validación de póliza: estado de la póliza, cobertura vigente y deducible en segundos, mediante la cédula o número de contrato.',
          'Despacho automatizado: coordina y despacha la grúa, el auxilio mecánico o la patrulla más cercana, con confirmación directa y hora estimada de llegada.',
        ],
      },
      {
        title: 'Reglas del sistema',
        items: [
          'cobertura total 24/7/365',
          'canal WhatsApp Business API',
          'verificación en tiempo real contra el core de la aseguradora',
          'derivación a la red de grúas, talleres y prestadores aliados por zona geográfica',
          'handoff humano inmediato ante colisiones múltiples, heridos graves o reclamos complejos',
        ],
      },
      {
        title: 'Retorno de inversión',
        items: [
          '-90% en tiempo de respuesta (menos de 30 segundos)',
          '-60% de carga en el call center',
          '+40% de satisfacción del asegurado (NPS)',
        ],
      },
      {
        title: 'Para los ejecutivos de seguros',
        items: [
          'control de fraudes y auditoría (registro inalterable de hora, GPS exacto, fotos y trazabilidad completa desde el primer segundo)',
          'reducción de costos por despacho inteligente de flotas (sin traslados duplicados)',
          'gestión documental por OCR: el asegurado envía fotos de su registro de conducir, cédula verde o daños, y la IA los archiva en el expediente',
        ],
      },
    ],
    sectors: [
      'Aseguradoras',
      'brokers',
      'prepagas con asistencia vial',
      'flotas corporativas',
    ],
    cardy: [
      'Cortex Seguros: el asegurado choca o se pincha, manda un audio por WhatsApp y la IA valida su póliza en segundos.',
      'El sistema despacha la grúa o auxilio más cercano con hora de llegada, y queda todo registrado con GPS y fotos para el expediente.',
      'Cero esperas telefónicas: -90% en tiempo de respuesta y +40% de satisfacción. ¿Vemos alguno de los 3 videos?',
    ],
    videos: [
      'hagmPLesexE',
      '66kaXx3hoqo',
      '-LN6UA5nnpI',
    ],
    videoNote: 'Galería de 3 videos',
    price: 'El costo depende del volumen de pólizas y la integración con tu core. ¿Me dejás tu nombre, WhatsApp y tu aseguradora? Un asesor arma la propuesta.',
  },
};
