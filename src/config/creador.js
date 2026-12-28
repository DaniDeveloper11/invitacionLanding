// Conexión de /crear con el creador de invitaciones (workers/creador, en el
// repo invitaciones). En desarrollo, los valores salen de .env.development.
export const creador = {
  api: process.env.NEXT_PUBLIC_CREADOR_URL || 'https://invita.evento.casa',
  // Llave pública del widget de Turnstile. La de producción se pone aquí cuando
  // se cree el widget; sin ella no se puede empezar una invitación.
  turnstile: process.env.NEXT_PUBLIC_TURNSTILE || '',
}

// Lo que se pregunta antes de que exista el borrador; las demás preguntas las
// manda el Worker. Los valores son los de TIPOS en workers/creador/src/datos.js.
export const inicio = {
  texto:
    'Cuéntame de tu evento y armamos tu invitación aquí mismo. ¿Qué van a celebrar?',
  opciones: [
    { valor: 'xv', texto: 'XV años' },
    { valor: 'boda', texto: 'Boda' },
    { valor: 'bautizo', texto: 'Bautizo' },
    { valor: 'comunion', texto: 'Primera comunión' },
    { valor: 'cumpleanos', texto: 'Cumpleaños' },
    { valor: 'otro', texto: 'Otro evento' },
  ],
}

// Preguntas que se pueden saltar (OPCIONALES en el mismo archivo).
export const opcionales = [
  'mensaje',
  'familia',
  'itinerario',
  'vestimenta',
  'colores',
  'telefono',
]

// Imágenes de ejemplo que caben (MAX_EJEMPLOS en workers/creador/src/ejemplos.js).
export const maxEjemplos = 3
