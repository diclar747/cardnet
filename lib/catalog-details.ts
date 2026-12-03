// Detalle de cada solución, tomado de REQUIREMENTS.md (análisis del PDF
// «9-2026-Linea de Productos y Servicios-Esp.pdf»). Las reglas comerciales son
// referencias configurables: se confirman al contratar.

export type ProductDetail = {
  /** Todo lo que cubre la solución. */
  scope: string[];
  /** Submódulos (solo soluciones integrales). */
  modules?: string[];
  /** Reglas comerciales de referencia, configurables por cliente. */
  rules?: string[];
  /** Aclaración visible sobre el alcance. */
  note?: string;
};

const parkingScope = ['Sesiones de estacionamiento', 'Tarifas y aforo', 'Abonados', 'Pagos y facturas', 'Conciliación de la operación', 'Barreras o semáforos', 'Gratuidad y salidas excepcionales', 'Operación de contingencia'];

const biopassScope = ['Perfil público mínimo y configurable', 'Expediente privado', 'Contactos de emergencia', 'Alergias declaradas', 'Estudios y vacunas', 'Permisos de acceso a la información', 'Carga de documentos con lectura revisada (OCR)', 'Variantes por sector'];

export const productDetails: Record<string, ProductDetail> = {
  cloud: { scope: ['Proyectos y recursos', 'Servidores y aplicaciones', 'Dominios y certificados', 'Consumo y disponibilidad', 'Respaldos y restauración', 'Gestión de incidentes', 'Soporte técnico', 'Contratos y planes'] },
  dooh: { scope: ['Pantallas y ubicaciones', 'Anunciantes', 'Biblioteca de contenidos', 'Aprobaciones', 'Campañas y horarios', 'Playlists', 'Contenidos informativos', 'Reproductores', 'Aviso de desconexiones', 'Evidencia de reproducción'] },
  access: { scope: ['Motor común de personas', 'Credenciales', 'Puntos de acceso y zonas', 'Horarios', 'Invitados', 'Permisos temporales', 'Registro de intentos', 'Controladores'] },
  bus: { scope: ['Operadoras', 'Flotas y líneas', 'Rutas', 'Tarifas', 'Recargas', 'Validación QR', 'Débito único por viaje', 'Comprobantes', 'Reclamos y reversos', 'Conciliación'] },
  works: { scope: ['Obras e inspectores', 'Agenda de visitas', 'Entrada y salida', 'Permanencia en obra', 'Desplazamientos', 'Checklists', 'Fotografías como evidencia', 'Informes', 'Acciones correctivas'] },
  delivery: { scope: ['Órdenes', 'Productos y cantidades', 'Responsables', 'Entrega con QR', 'Identificación del receptor', 'Confirmación explícita', 'Entregas parciales', 'Rechazos y devoluciones', 'Comprobantes'] },
  rounds: { scope: ['Guardias y turnos', 'Recorridos', 'Puntos de control QR', 'Verificación del usuario', 'Tolerancias', 'Incidentes', 'Asistencia', 'Supervisión'] },
  parking: { scope: parkingScope, note: 'Incluye las variantes Global, II, III y IV, cada una con su modalidad de operación.' },
  'parking-2': { scope: ['Ingreso y salida sin tótems', ...parkingScope], rules: ['Referencia de comisión de servicio del 3%, separada de las tasas de la operadora.'] },
  'parking-3': { scope: ['Semáforo inteligente', 'Gestión de entradas y salidas', 'Evaluación del espacio', ...parkingScope] },
  'parking-4': { scope: ['Seguimiento de ocupación', 'Control de accesos', 'Reportes operativos', 'Estacionamientos de uso gratuito', 'Salidas excepcionales', 'Operación de contingencia'] },
  club: { scope: ['Padrón de socios', 'Grupos familiares', 'Membresías', 'Invitados', 'Accesos peatonales y vehiculares', 'Sectores', 'Actividades', 'Fiestas y eventos', 'Aforo', 'Reservas'] },
  buildings: { scope: ['Administradoras con múltiples edificios', 'Unidades y residentes', 'Proveedores', 'Rondas', 'Cámaras', 'Iluminación y climatización', 'Riego y piscina', 'Tanques y energía', 'Alarmas'] },
  school: { scope: ['Estudiantes, docentes y empleados', 'Tutores', 'Entradas y salidas', 'Rechazos de acceso', 'Retiros por terceros autorizados', 'Notificaciones a responsables', 'Asistencia'] },
  home: { scope: ['Viviendas y familia', 'Accesos temporales', 'Personal doméstico', 'Cámaras', 'Iluminación', 'Riego y bombas', 'Escenas', 'Sensores y alertas'] },
  visits: { scope: ['Clientes', 'Colaboradores y supervisores', 'Rutas y agenda', 'Registro con QR', 'Inicio y fin de visitas', 'Resultados de cada visita', 'Ubicación disponible', 'Productividad', 'Generación autogestionada de QR (ampliación)'] },
  events: { scope: ['Eventos', 'Formularios de registro', 'Acreditaciones', 'Puntos QR', 'Salas y stands', 'Entrada y salida', 'Permanencia', 'Aforo', 'Recorridos registrados', 'Consentimientos'] },
  attendance: { scope: ['Empleados y sedes', 'Horarios y turnos', 'Marcaciones desde el celular', 'Pausas', 'Tardanzas', 'Correcciones aprobadas', 'Integración con nómina'] },
  smart: { scope: ['Fuentes de afluencia', 'Flujos agregados', 'Horas pico', 'Campañas', 'Permanencia', 'Conversión'], note: 'Los resultados se presentan con su margen de precisión según la fuente de medición.' },
  ai: { scope: ['Cámaras y streaming', 'Grabaciones y retención', 'Conteo de personas y vehículos', 'Lectura de matrículas', 'Zonas y líneas virtuales', 'Alertas con nivel de confianza', 'Revisión humana de falsos positivos'] },
  nocash: { scope: ['Personas y comercios', 'Entidades habilitadas', 'Credenciales virtuales', 'Cuentas', 'Recargas', 'Pagos y transferencias', 'Límites', 'Movimientos', 'Reclamos', 'Conciliación y reversos'] },
  sentinel: { scope: ['Inventario de equipos', 'Conectividad', 'Mantenimiento', 'Inspecciones', 'Documentación', 'Incidentes'], note: 'Supervisión técnica y documental de equipos. No incluye control de armas.' },
  trip: { scope: ['Conductores y flotas', 'Pasajeros', 'Identidad verificada mediante proveedor', 'Viajes', 'GPS autorizado', 'Tarifas', 'Pagos y facturas', 'Asistencia en viaje', 'Salida segura independiente del pago'] },
  toll: { scope: ['Concesionarias', 'Estaciones y carriles', 'Categorías vehiculares', 'Tarifas', 'Pago anticipado', 'Credenciales', 'Validación de paso', 'Conciliación'], note: 'Pensado para operar sin usar el teléfono mientras se conduce.' },
  biopoint: { scope: ['Modelos y capacidades', 'Equipos', 'Métodos de identificación compatibles', 'Usuarios', 'Sincronización', 'Registros', 'Exportaciones', 'Actualizaciones', 'Diagnóstico'] },
  city: { scope: ['Puntos QR', 'Ubicación del punto y del usuario', 'Reportes ciudadanos', 'Consentimiento audiovisual', 'Recepción de alertas', 'Operadores', 'Organismos integrados', 'Recursos y derivaciones', 'Mapas'] },
  'insurance-alert': { scope: ['Aseguradoras', 'Pólizas', 'QR de personas, vehículos e inmuebles', 'Comunicación audiovisual', 'Expediente del incidente', 'Prestadores', 'Seguimiento'] },
  road: { scope: ['Tramos', 'Tickets', 'Puntos de ayuda', 'Ubicación', 'Averías y accidentes', 'Asistencia', 'Grúas', 'Asignación y llegada', 'Cierre del caso'] },
  doorvi: { scope: ['Directorio por unidad', 'Privacidad del residente', 'Llamada web', 'Residentes', 'Fotografía con permiso', 'Llamadas perdidas', 'Invitaciones', 'Modo no molestar', 'Portería', 'Apertura autorizada'] },
  'doorvi-home': { scope: ['QR del hogar', 'Residentes', 'Llamadas simultáneas o escalonadas', 'Horarios', 'Visitas', 'Paquetería', 'Invitados', 'Domótica integrada'] },
  bioquant: { scope: ['Registro documental de equipos', 'Sesiones', 'Consentimientos', 'Informes del fabricante'], note: 'Herramienta informativa de bienestar. No realiza diagnósticos, tratamientos ni inferencias clínicas, y no sustituye una consulta profesional.' },
  barber: { scope: ['Cadenas y sucursales', 'Servicios', 'Profesionales', 'Agenda', 'Prepago', 'Cambios de turno', 'Atención', 'Comisiones y liquidación', 'Comprobantes', 'Excepciones'], rules: ['Pago anticipado de la reserva.', 'Primer cambio gratuito dentro del plazo; el segundo con penalización del 30%.', 'Comisión al finalizar y validar el servicio, distinguiendo comisión calculada, enviada y acreditada.', 'Gestión de devoluciones y contracargos.'] },
  biopass: { scope: biopassScope },
  'biopass-enterprise': { scope: ['Perfiles de emergencia por colaborador', 'Acceso con permisos', 'Protocolos por organización', ...biopassScope.slice(1)] },
  spaces: { scope: ['Recursos comunes', 'Disponibilidad', 'Reservas y aforo', 'Elegibilidad', 'Invitados', 'Garantías', 'Pagos', 'Avisos', 'Automatización', 'Mudanzas', 'Mantenimiento con evidencias'] },
  pharmacy: { scope: ['Sucursales y turnos', 'Stock', 'Precios y presentaciones', 'Recetas', 'Revisión farmacéutica', 'Equivalencias autorizadas', 'Fraccionamiento', 'Carrito y pago', 'Logística', 'Facturación', 'Recordatorios consentidos'] },
  hospital: {
    scope: ['Hospital, universidad y gastronomía en una sola plataforma', 'Submódulos que se activan según la institución', 'Integración con los sistemas existentes', 'Tableros de dirección'],
    modules: [
      'Seguros, prepagas, admisión, autorizaciones, copagos, particulares y prevención de glosas',
      'Turnos ambulatorios, check-in y colas',
      'Laboratorio, órdenes, imágenes, preparación de estudios y resultados protegidos',
      'Hemodiálisis: recurrencias, sillones, asistencia y autorizaciones',
      'Farmacia hospitalaria: prescripción, validación, dispensación, lotes, vencimientos y devoluciones',
      'Quirófanos (agenda, prioridades, recursos y esterilización) e internación (camas, alta, limpieza y liberación)',
      'Desinfección, checklists, evidencias, residuos patológicos y retiros',
      'Accesos diferenciados para personal, familiares, visitas y estudiantes',
      'RRHH: asistencia, guardias, ausencias, disponibilidad y reemplazos confirmados',
      'Dietas clínicas por paciente: cocina, entrega, alergias, insumos y trazabilidad',
      'Gastronomía hospitalaria y universitaria: menús, pedidos, cobros, becas, proveedores e inventarios',
      'Términos y consentimientos versionados; documentación de inspecciones y auditoría',
      'Beneficios de prevención, salud y comunidad académica',
      'Comunicaciones segmentadas y canales alternativos para alertas críticas',
      'Integración con HIS/EHR, laboratorios, imágenes, ERP, aseguradoras y sistemas académicos',
      'Activos, equipos biomédicos, mantenimiento, tickets, proveedores y plazos',
      'Tableros de ocupación, esperas, cobros, autorizaciones y mantenimiento',
      'Ampliación académica: aulas, auditorios, horarios, docentes y asistencia',
    ],
  },
  medical: { scope: ['Pacientes', 'Médicos habilitados y especialidades', 'Solicitud de consulta', 'Protocolos supervisados', 'Consentimiento', 'Pago', 'Sala de espera', 'Atención por videollamada', 'Documentos', 'Recetas emitidas por profesionales', 'Liquidación'] },
  appointments: { scope: ['Agendas', 'Reservas conversacionales', 'Pago y confirmación', 'Cambios', 'Inasistencias', 'Recordatorios', 'Lista de espera', 'Recepción humana', 'Honorarios'], rules: ['Referencia de atención de lunes a viernes, 08:00 a 18:00, en bloques de 30 minutos.', 'La reserva se confirma tras el pago.', 'Retención del 50% por inasistencia.', 'Primer cambio gratuito, segundo con recargo del 30%, el tercero pasa a un operador.', 'Recordatorios 24 horas y 3 horas antes.', 'Los cambios del profesional no penalizan al paciente.'] },
  insurance: { scope: ['Reportes multimodales (texto, audio, foto y video)', 'Pólizas y coberturas', 'Deducibles', 'Clasificación del caso', 'Prestadores', 'Asignación y llegada', 'Documentos', 'Escalamiento', 'Auditoría'] },
  maintenance: { scope: ['Flotas', 'Kilometraje', 'Planes de mantenimiento', 'Reservas de taller', 'Órdenes de trabajo', 'Presupuestos aceptados', 'Repuestos', 'Trabajos', 'Garantías', 'Costos'] },
};

export const detailFor = (id: string): ProductDetail => productDetails[id] ?? { scope: [] };
