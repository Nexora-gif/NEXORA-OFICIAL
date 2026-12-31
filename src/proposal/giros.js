// Lo que vive cada giro hoy y lo que su página le resuelve. Se usa en las propuestas.

export const GIROS_DATA = {
  cafeteria: {
    label: 'Cafetería',
    article: 'tu cafetería',
    pains: [
      'El menú vive en una foto, un PDF o el Linktree y casi nadie lo abre completo.',
      'Te preguntan precios y horarios por mensaje todo el día.',
      'Las reservaciones llegan por DM y se pierden entre conversaciones.',
    ],
    gains: [
      'Menú con pestañas, fotos y buscador: encuentran su bebida en segundos.',
      'Pedidos para recoger que te llegan a WhatsApp con cantidades y total.',
      'Reservar mesa eligiendo día, hora y número de personas.',
    ],
  },
  restaurante: {
    label: 'Restaurante',
    article: 'tu restaurante',
    pains: [
      'Las apps de delivery se quedan con una parte de cada pedido.',
      'Tu menú en redes está desactualizado o incompleto.',
      'Tomar pedidos por teléfono o mensaje te quita tiempo en hora pico.',
    ],
    gains: [
      'Pedidos a domicilio directo a tu WhatsApp, sin comisiones.',
      'Menú completo con precios siempre al día.',
      'El pedido llega armado: platillos, cantidades, dirección y total.',
    ],
  },
  pasteleria: {
    label: 'Pastelería',
    article: 'tu pastelería',
    pains: [
      'Cotizar cada pastel personalizado por mensaje toma muchas idas y vueltas.',
      'Los clientes no saben qué tamaños, sabores o precios manejas.',
      'Los pedidos para eventos llegan sin la información completa.',
    ],
    gains: [
      'Catálogo con tamaños, sabores y precios claros.',
      'Formulario para pasteles personalizados y eventos con todos los datos.',
      'Pedidos con fecha de entrega directo a tu WhatsApp.',
    ],
  },
  pizzeria: {
    label: 'Pizzería',
    article: 'tu pizzería',
    pains: [
      'Las apps de delivery cobran comisión por cada pizza que vendes.',
      'Explicar tamaños, ingredientes y promociones por mensaje es lento.',
      'En fin de semana se juntan los mensajes y se escapan pedidos.',
    ],
    gains: [
      'Pedidos con tamaño, ingredientes y extras directo a tu WhatsApp, sin comisiones.',
      'Promociones del día visibles en la portada.',
      'El cliente ve el total antes de pedir: menos preguntas, más pedidos.',
    ],
  },
  gym: {
    label: 'Gimnasio',
    article: 'tu gimnasio',
    pains: [
      'Te preguntan precios de mensualidad una y otra vez.',
      'Los horarios de clases cambian y nadie se entera.',
      'Los interesados no dan el paso porque no hay forma fácil de agendar.',
    ],
    gains: [
      'Planes y precios claros, comparados lado a lado.',
      'Horario de clases siempre actualizado.',
      'Botón para agendar una clase de prueba por WhatsApp.',
    ],
  },
  estetica: {
    label: 'Estética o barbería',
    article: 'tu estética',
    pains: [
      'Agendar citas por mensaje es un ir y venir de horarios.',
      'Los clientes no conocen todos tus servicios ni sus precios.',
      'Tus mejores trabajos se pierden entre publicaciones de Instagram.',
    ],
    gains: [
      'Lista de servicios con precio y duración.',
      'Agenda de citas eligiendo servicio, día y hora.',
      'Galería de trabajos que convence antes de escribir.',
    ],
  },
  consultorio: {
    label: 'Consultorio',
    article: 'tu consultorio',
    pains: [
      'Los pacientes nuevos no encuentran información confiable en línea.',
      'Agendar por teléfono depende de que alguien conteste.',
      'Te preguntan lo mismo: costo, ubicación y horarios.',
    ],
    gains: [
      'Página profesional que transmite confianza desde el primer vistazo.',
      'Solicitud de cita por WhatsApp con motivo, día y hora.',
      'Servicios, ubicación y horarios en un solo lugar.',
    ],
  },
  tienda: {
    label: 'Tienda o boutique',
    article: 'tu tienda',
    pains: [
      'Mostrar todo tu catálogo en historias de Instagram no alcanza.',
      'Te preguntan por tallas, colores y precios producto por producto.',
      'Apartar productos por mensaje es desordenado.',
    ],
    gains: [
      'Catálogo con fotos, tallas y precios.',
      'Pedidos y apartados directo a tu WhatsApp.',
      'Novedades y promociones siempre a la vista.',
    ],
  },
  otro: {
    label: 'Otro negocio',
    article: 'tu negocio',
    pains: [
      'Tus clientes no encuentran tu información completa en un solo lugar.',
      'Contestas las mismas preguntas por mensaje todos los días.',
      'Tu negocio se ve igual que todos en redes sociales.',
    ],
    gains: [
      'Una página profesional con todo lo que tus clientes necesitan saber.',
      'Pedidos, citas o cotizaciones directo a tu WhatsApp.',
      'Una imagen a la altura de lo que vale tu negocio.',
    ],
  },
}

export const GIRO_IDS = Object.keys(GIROS_DATA)
