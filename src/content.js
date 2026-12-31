// Todo el texto, los precios y los contactos de la página viven aquí.
// Para cambiar un precio o una frase, edita este archivo y vuelve a publicar.

export const WA_NUMBER = '5219611159091'
export const PHONE_LABEL = '961 115 9091'
export const IG_URL = 'https://www.instagram.com/nexora_rm/'
export const IG_HANDLE = '@nexora_rm'
export const CITY = 'Tuxtla Gutiérrez, Chiapas'

export const wa = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`
export const WA_VISIT = wa('Hola Nexora, quiero agendar una visita gratis para cotizar la página de mi negocio.')

export const GIROS = [
  'Cafeterías',
  'Restaurantes',
  'Pastelerías',
  'Gimnasios',
  'Estéticas y barberías',
  'Consultorios',
  'Boutiques',
  'Florerías',
  'Bares',
  'Panaderías',
]

export const BEFORE = [
  'Menú en PDF que nadie abre',
  'Precios por inbox, uno por uno',
  'Pedidos perdidos entre mensajes',
  'Reservaciones en una libreta',
  'Tu marca se ve igual que todas',
]

export const AFTER = [
  'Menú con fotos, pestañas y buscador',
  'Precios siempre visibles y al día',
  'El pedido llega a tu WhatsApp armado y con total',
  'Reservaciones con fecha, hora y personas',
  'Tu negocio se ve como lo que vale',
]

export const PROJECTS = [
  {
    id: 'aroma',
    name: 'Aroma Espresso',
    kind: 'Cafetería de especialidad',
    url: 'https://nexora-aroma.vercel.app',
    host: 'nexora-aroma.vercel.app',
    shots: ['/media/aroma-hero.jpg', '/media/aroma-menu.jpg'],
    text: 'Menú completo con pestañas y buscador, pedidos para recoger o a domicilio y reservaciones de mesa, todo directo a WhatsApp.',
    features: ['75+ productos con precios', 'Reservar mesa', 'Pedidos a WhatsApp', 'Horario en vivo'],
  },
  {
    id: 'sorella',
    name: 'Sorella',
    kind: 'Pastelería y cafetería',
    url: 'https://pasteleria-sorella.vercel.app',
    host: 'pasteleria-sorella.vercel.app',
    shots: ['/media/sorella-hero.jpg', '/media/sorella-menu.jpg'],
    text: 'Catálogo con precios, diseñador de pasteles con vista previa en vivo, cotización de eventos y citas de degustación.',
    features: ['Diseñador de pasteles', 'Cotizador de eventos', 'Citas de degustación', 'Pedidos a WhatsApp'],
  },
]

export const FEATURES = [
  ['ShoppingBag', 'Pedidos a WhatsApp', 'Tu cliente arma su pedido y te llega listo, con cantidades y total. Sin comisiones por venta.'],
  ['Search', 'Menú con buscador', 'Pestañas por categoría y búsqueda instantánea, aunque tengas 100 productos.'],
  ['CalendarCheck', 'Reservaciones y citas', 'Fecha, hora y número de personas, solo en horarios en que abres.'],
  ['Sparkles', 'Herramientas a medida', 'Diseñador de pasteles, cotizador de eventos, armador de paquetes: lo que tu negocio necesite.'],
  ['MapPin', 'Cómo llegar', 'Ubicación con Google Maps y horario que dice si estás abierto ahora.'],
  ['Share2', 'Se ve bien al compartir', 'Vista previa con foto y nombre cuando mandan tu link por WhatsApp o Instagram.'],
  ['Smartphone', 'Hecha para celular', 'Diseñada primero para el teléfono, que es donde están tus clientes.'],
  ['Zap', 'Carga en segundos', 'Rápida incluso con datos móviles. Nadie espera a una página lenta.'],
]

export const STEPS = [
  ['Visita', 'Vamos a tu negocio, sin costo. Conocemos tu menú, tu marca y lo que más te preguntan tus clientes.'],
  ['Propuesta', 'Te decimos qué paquete te conviene y el precio exacto, por escrito y sin letras chiquitas.'],
  ['Diseño', 'Construimos tu página con tus productos y precios reales. La ves funcionando en tu celular antes de lanzarla.'],
  ['Lanzamiento', 'Ajustamos lo que pidas, conectamos tu dominio y la compartes en redes, en tu QR y en Google.'],
]

export const PLANS = [
  {
    id: 'esencial',
    name: 'Esencial',
    price: 3490,
    pitch: 'Para arrancar con una página profesional que ya vende.',
    ideal: 'Negocios nuevos, food trucks, menús cortos',
    time: 'Lista en ~7 días',
  },
  {
    id: 'signature',
    name: 'Signature',
    price: 5990,
    featured: true,
    pitch: 'La experiencia completa, como Aroma y Sorella.',
    ideal: 'Cafeterías, restaurantes, pastelerías, gyms',
    time: 'Lista en ~2 semanas',
  },
  {
    id: 'medida',
    name: 'A la medida',
    price: 9990,
    pitch: 'Para marcas con historia, varias sucursales o un proyecto especial.',
    ideal: 'Marcas reconocidas y cadenas locales',
    time: 'Fecha según el proyecto',
  },
]

/**
 * Qué incluye cada paquete, en orden [Esencial, Signature, A la medida].
 * true = incluido, false = no incluido, texto = incluido con ese detalle.
 * card: true = también se muestra en la tarjeta del paquete.
 */
export const COMPARE = [
  { group: 'Tu página' },
  { label: 'Diseño con tus colores y tu logo', values: [true, true, '100% a la medida'] },
  { label: 'Productos en el menú o catálogo', values: ['Hasta 30', 'Sin límite', 'Sin límite'], card: true },
  { label: 'Hecha para celular y computadora', values: [true, true, true] },
  { label: 'Horario, ubicación y Google Maps', values: [true, true, true] },
  { label: 'Vista previa al compartir en WhatsApp e Instagram', values: [true, true, true] },
  { label: 'Menú con pestañas, buscador y animaciones', values: [false, true, true], card: true },
  { label: 'Varias sucursales, idiomas o menús', values: [false, false, true], card: true },
  { group: 'Ventas' },
  { label: 'Pedidos directo a tu WhatsApp, sin comisiones', values: [true, true, true], card: true },
  { label: 'Herramienta a medida: reservaciones, cotizador o diseñador', values: [false, '1 herramienta', 'Las que necesites'], card: true },
  { label: 'Lista para aparecer en Google', values: [false, true, true], card: true },
  { group: 'Entrega' },
  { label: 'Dominio propio .com o .com.mx por 1 año', values: [false, true, true], card: true },
  { label: 'Ajustes incluidos después de entregar', values: ['15 días', '30 días', '60 días'], card: true },
  { label: 'Acompañamiento prioritario', values: [false, false, true] },
]

/** Lo que ningún paquete incluye, dicho de frente para evitar malentendidos. */
export const NOT_INCLUDED = [
  ['Sesión de fotos profesional', 'Usamos tus fotos; si aún no tienes, fotos de referencia marcadas.'],
  ['Cobro con tarjeta en la página', 'Los pedidos llegan a tu WhatsApp y tú cobras como ya lo haces.'],
  ['Renovación del dominio desde el 2º año', 'Va incluida en el mantenimiento mensual.'],
  ['Cambios después del periodo de ajustes', 'Con mantenimiento mensual, o $150 por cambio suelto.'],
]

export const CARE = [
  {
    id: 'basico',
    name: 'Cuidado',
    price: 390,
    pitch: 'Tu página siempre al día, sin preocuparte.',
  },
  {
    id: 'pro',
    name: 'Cuidado Pro',
    price: 790,
    featured: true,
    pitch: 'Como tener a tu propio equipo digital.',
  },
]

/** Qué incluye cada plan de mantenimiento, en orden [Cuidado, Cuidado Pro]. */
export const CARE_COMPARE = [
  { label: 'Cambios de precios, productos, horarios y fotos', values: ['4 al mes', 'Sin límite'] },
  { label: 'Renovación de tu dominio', values: [true, true] },
  { label: 'Revisión mensual de que todo funcione', values: [true, true] },
  { label: 'Promociones y banners cuando los necesites', values: [false, true] },
  { label: 'Página tematizada por temporada: San Valentín, Día de Muertos, Navidad, Buen Fin…', values: [false, true] },
  { label: 'Productos de temporada y combos nuevos cada mes', values: [false, true] },
  { label: 'Tiempo de respuesta', values: ['48 horas', '24 horas'] },
]

export const SINGLE_CHANGE = 150

export const FAQ = [
  [
    '¿Tengo que pagar mensualidad por la página?',
    'No. La página se paga una sola vez y es tuya. El plan de mantenimiento es opcional: sirve para que nosotros hagamos los cambios por ti.',
  ],
  [
    '¿Por qué los precios dicen “desde”?',
    'Porque cada negocio es distinto: no es lo mismo un menú de 20 productos que uno de 150 con varias sucursales. En la visita vemos lo que necesitas y te damos el precio exacto por escrito.',
  ],
  [
    '¿Cobran comisión por pedido, como las apps de delivery?',
    'No. Los pedidos llegan directo a tu WhatsApp y el dinero es 100% tuyo. Tú decides si entregas, si pasan a recoger y cómo te pagan.',
  ],
  [
    '¿Cuánto tarda en estar lista?',
    'Esencial, alrededor de una semana; Signature, unas dos. Depende de que tengamos tu menú, precios y fotos.',
  ],
  [
    '¿Necesito fotos profesionales?',
    'Ayudan mucho a vender. Si todavía no las tienes, arrancamos con fotos de referencia marcadas como tales y las cambiamos por las tuyas en cuanto las tengas.',
  ],
  [
    '¿Qué pasa con el dominio después del primer año?',
    'Se renueva cada año. Si tienes plan de mantenimiento, la renovación ya va incluida; si no, te avisamos con tiempo.',
  ],
  [
    '¿Puedo cambiar precios o productos después?',
    'Claro. Con el plan de mantenimiento lo hacemos por ti en horas. Sin plan, cada cambio suelto cuesta $150.',
  ],
  [
    '¿Atienden fuera de Tuxtla?',
    'Sí. En Tuxtla vamos a tu negocio; fuera, trabajamos por videollamada y WhatsApp.',
  ],
]

export const NEEDS = [
  ['pedidos', 'Recibir pedidos'],
  ['reservas', 'Reservaciones o citas'],
  ['catalogo', 'Menú grande (+30)'],
  ['cotizador', 'Cotizar eventos'],
  ['sucursales', 'Varias sucursales'],
  ['dominio', 'Dominio propio'],
]

export const mxn = (n) => `$${n.toLocaleString('es-MX')}`
