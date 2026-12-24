// Precios del modelo "invitación + servicios". Todas las secciones leen de
// aquí: para cambiar un precio basta con editar este archivo.
// Montos en pesos mexicanos, sin formato (el formato lo da `pesos()`).

// Tiempo en línea, para todo lo contratado, contado desde la fecha del evento.
export const vigenciaMeses = 2

export const invitacion = {
  nombre: 'Invitación digital',
  precio: 399,
  incluye: [
    'Sitio propio: sunombre.evento.casa',
    'Fecha, lugar con mapa y dress code',
    'Galería de fotos y música',
    'Vista previa al compartir en WhatsApp',
    'Botón para que le confirmen por WhatsApp',
    'Las secciones que su evento necesite',
    '1 ronda de cambios',
  ],
}

// `requiere` es el id de otro servicio que se agrega solo al elegir este.
// `tono` es la barra de color de la tarjeta (ver Services.jsx).
export const servicios = [
  {
    id: 'pases',
    nombre: 'Confirmación con pases',
    precio: 349,
    tono: 'cyan',
    etiqueta: 'El más pedido',
    descripcion:
      'Cada invitado recibe su enlace con sus lugares. Usted ve en un panel quién confirmó y cuántos van.',
    nota: 'Enlace por invitado y panel de confirmaciones',
  },
  {
    id: 'whatsapp',
    nombre: 'Envío por WhatsApp',
    precio: 349,
    tono: 'green',
    requiere: 'pases',
    descripcion:
      'Mandamos invitaciones y recordatorios desde nuestro número y usted ve si llegaron. Hasta 150 pases; +$150 por cada 100 más.',
    nota: 'Hasta 150 pases · incluye confirmación con pases',
  },
  {
    id: 'fotos',
    nombre: 'Fotos de invitados',
    precio: 299,
    tono: 'magenta',
    descripcion:
      'Un QR en las mesas para que sus invitados suban sus fotos. Al final descarga todas en un ZIP.',
    nota: 'QR en mesas y descarga en ZIP',
  },
]

// Opciones de diseño. La primera va incluida en la invitación.
export const disenos = [
  { id: 'plantilla', nombre: 'Plantilla', precio: 0 },
  { id: 'colores', nombre: 'Sus colores', precio: 299 },
  { id: 'cero', nombre: 'Desde cero', precio: 599 },
]

// Combos con descuento. Se aplica el primero cuyos servicios estén todos
// elegidos; `precio` sustituye a la invitación más esos servicios.
export const combos = [
  {
    nombre: 'Todo incluido',
    servicios: ['pases', 'whatsapp', 'fotos'],
    precio: 1199,
  },
  { nombre: 'Invitación + pases', servicios: ['pases'], precio: 699 },
]

// Cada ronda de cambios después de la incluida (se menciona en Preguntas).
export const rondaExtra = 350

export function pesos(monto) {
  return '$' + monto.toLocaleString('es-MX')
}

// Total de una selección: { servicios: ['pases', …], diseno: 'colores' }.
// Devuelve el desglose, el combo aplicado y lo que se ahorra.
export function cotizar({ servicios: elegidos, diseno }) {
  const lineas = [{ nombre: invitacion.nombre, precio: invitacion.precio }]
  for (const servicio of servicios) {
    if (elegidos.includes(servicio.id)) {
      lineas.push({ nombre: servicio.nombre, precio: servicio.precio })
    }
  }
  const opcion = disenos.find((d) => d.id === diseno) ?? disenos[0]
  if (opcion.precio > 0) {
    lineas.push({
      nombre: `Diseño: ${opcion.nombre.toLowerCase()}`,
      precio: opcion.precio,
    })
  }

  const lista = lineas.reduce((suma, linea) => suma + linea.precio, 0)
  const combo = combos.find((c) =>
    c.servicios.every((id) => elegidos.includes(id)),
  )
  let total = lista
  if (combo) {
    const cubierto =
      invitacion.precio +
      servicios
        .filter((s) => combo.servicios.includes(s.id))
        .reduce((suma, s) => suma + s.precio, 0)
    total = lista - cubierto + combo.precio
  }

  return {
    lineas,
    total,
    ahorro: lista - total,
    combo: combo && lista > total ? combo.nombre : null,
    conServicios: lineas.length > 1,
  }
}

// Paquete único para foto estudios (página /revendedores): todo incluido con
// diseño desde cero. El sugerido es lo que pagaría el cliente en la portada.
export const paqueteEstudio = {
  nombre: 'Paquete Estudio',
  precio: 1099,
  incluye: [
    [
      'Diseño desde cero',
      'Colores, tipografía y concepto del evento. Sin plantillas.',
    ],
    [
      'Todas las secciones',
      'Itinerario, mesa de regalos, hoteles, galería, música y las que pida.',
    ],
    [
      'Pases y confirmaciones',
      'Un pase por invitado y la lista de confirmados al día.',
    ],
    ['Envío por WhatsApp', 'Cada invitado recibe su pase en su celular.'],
    ['Fotos de invitados', 'QR en las mesas y descarga de todas las fotos.'],
    [
      'Con la marca de su estudio',
      'En la portada y en el pie. La mía no aparece.',
    ],
  ],
}

export const sugeridoEstudio =
  combos[0].precio + disenos.find((d) => d.id === 'cero').precio
export const gananciaEstudio = sugeridoEstudio - paqueteEstudio.precio
