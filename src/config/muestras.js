import adrian from '@/images/landing/muestras/adrian.jpg'
import atziri from '@/images/landing/muestras/atziri.jpg'
import camila from '@/images/landing/muestras/camila.jpg'
import dyd from '@/images/landing/muestras/dyd.jpg'
import victoria from '@/images/landing/muestras/victoria.jpg'

// Invitaciones reales que se muestran en la sección "Ejemplos". Al pulsar una
// tarjeta se abre la invitación dentro de un iframe, con este resumen al lado.
//
// Para agregar una: ponga su portada (1200×630) en
// src/images/landing/muestras/, impórtela arriba y sume un objeto a la lista.
// `tono` es uno de: violeta, cyan, magenta, grafito, ambar.
// `icono` de cada elemento es una llave de src/components/LineIcon.jsx.
export const muestras = [
  {
    slug: 'camila',
    url: 'https://camila.evento.casa/',
    tipo: 'XV Años',
    titulo: 'Camila',
    evento: 'Mis XV Años',
    fecha: 'Sábado 19 de diciembre de 2026',
    lugar: 'Parroquia San Francisco de Asís · Kinta 3 Reinas',
    descripcion:
      'Corona dorada, sesión con caballo y todo lo que necesitan los invitados que vienen de fuera.',
    imagen: camila,
    tono: 'violeta',
    elementos: [
      { icono: 'sobre', titulo: 'Apertura tipo sobre', detalle: '“Toca para abrir” antes de entrar' },
      { icono: 'musica', titulo: 'Música de fondo', detalle: 'Con botón para pausarla' },
      { icono: 'mensaje', titulo: 'Mensaje de bienvenida' },
      { icono: 'personas', titulo: 'Padres y padrinos' },
      { icono: 'reloj', titulo: 'Cuenta regresiva', detalle: 'Días, horas, minutos y segundos' },
      { icono: 'calendario', titulo: 'Calendario del gran día' },
      { icono: 'pin', titulo: 'Misa y recepción', detalle: 'Cada sede con su botón de ubicación' },
      { icono: 'lista', titulo: 'Itinerario', detalle: 'Misa, recepción, cena, vals y baile' },
      { icono: 'cama', titulo: 'Hoteles cercanos', detalle: 'Tres opciones con llamar y ubicación' },
      { icono: 'vestido', titulo: 'Código de vestimenta', detalle: 'Formal, con ejemplos y colores a evitar' },
      { icono: 'camara', titulo: 'Álbum compartido', detalle: 'Los invitados suben sus fotos del evento' },
      { icono: 'check', titulo: 'Confirmación con pase personal', detalle: 'Por enlace individual o con código' },
    ],
  },
  {
    slug: 'atziri',
    url: 'https://atziri.evento.casa/',
    tipo: 'XV Años',
    titulo: 'Atziri',
    evento: 'Mis XV Años',
    fecha: 'Sábado 20 de febrero de 2027',
    lugar: 'San Juanito de Escobedo, Jalisco',
    descripcion:
      'Estilo rancho: flores aqua, sello para abrir y dress code vaquero formal.',
    imagen: atziri,
    tono: 'cyan',
    elementos: [
      { icono: 'sobre', titulo: 'Sobre con sello', detalle: 'Se abre al tocar el sello' },
      { icono: 'musica', titulo: 'Música de fondo' },
      { icono: 'mensaje', titulo: 'Frase de bienvenida' },
      { icono: 'reloj', titulo: 'Cuenta regresiva' },
      { icono: 'personas', titulo: 'Padres y padrinos' },
      { icono: 'camara', titulo: 'Galería de la sesión', detalle: 'Carrusel de 6 fotos' },
      { icono: 'pin', titulo: 'Misa y recepción', detalle: 'Horario, dirección y mapa de cada sede' },
      { icono: 'lista', titulo: 'Itinerario', detalle: 'Seis momentos, del arreglo al baile' },
      { icono: 'vestido', titulo: 'Dress code vaquero formal', detalle: 'Sugerencias para ellos y ellas, colores reservados y ejemplos' },
      { icono: 'check', titulo: 'Confirmación por WhatsApp', detalle: 'Cuatro respuestas listas para enviar' },
    ],
  },
  {
    slug: 'victoria',
    url: 'https://victoria.evento.casa/',
    tipo: 'Primera Comunión',
    titulo: 'Victoria',
    evento: 'Mi Primera Comunión',
    fecha: 'Miércoles 3 de febrero de 2027',
    lugar: 'Templo de la Cuevita Santa, Etzatlán',
    descripcion:
      'Ilustración en acuarela y una sola página ligera, directo a lo esencial.',
    imagen: victoria,
    tono: 'magenta',
    elementos: [
      { icono: 'mensaje', titulo: 'Mensaje para el invitado' },
      { icono: 'calendario', titulo: 'Guarda la fecha' },
      { icono: 'reloj', titulo: 'Cuenta regresiva' },
      { icono: 'pin', titulo: 'Ceremonia y recepción', detalle: 'Cada una con su mapa' },
      { icono: 'check', titulo: 'Confirmación por WhatsApp', detalle: 'Incluye si puede llevar un invitado' },
    ],
  },
  {
    slug: 'adrian',
    url: 'https://adrian.evento.casa/',
    tipo: 'Cumpleaños',
    titulo: 'Mis 40',
    evento: 'Te invito a mi cumpleaños',
    fecha: 'Domingo 10 de enero de 2027',
    lugar: 'Becerra’s Bar, Etzatlán',
    descripcion:
      'Blanco y negro, foto de estudio y un mensaje con humor para los cuarenta.',
    imagen: adrian,
    tono: 'grafito',
    elementos: [
      { icono: 'musica', titulo: 'Música de fondo' },
      { icono: 'calendario', titulo: 'Guarda la fecha' },
      { icono: 'reloj', titulo: 'Cuenta regresiva' },
      { icono: 'mensaje', titulo: 'Mensaje personal', detalle: 'En el tono del festejado' },
      { icono: 'pin', titulo: 'Lugar con mapa' },
      { icono: 'vestido', titulo: 'Dress code Blanco & Negro', detalle: 'Con ejemplos para inspirarse' },
      { icono: 'camara', titulo: 'Galería' },
      { icono: 'check', titulo: 'Confirmación por WhatsApp', detalle: 'También para felicitar o resolver dudas' },
    ],
  },
  {
    slug: 'dyd',
    url: 'https://dyd.evento.casa/',
    tipo: 'Boda',
    titulo: 'Daniela & Daniel',
    evento: 'Nuestra boda',
    fecha: null,
    lugar: 'Etzatlán, Jalisco',
    descripcion:
      'Boda en blanco y negro con su historia, mesa de regalos y un recorrido guiado al entrar.',
    imagen: dyd,
    tono: 'ambar',
    elementos: [
      { icono: 'brujula', titulo: 'Recorrido guiado', detalle: 'Bienvenida paso a paso al abrir' },
      { icono: 'reloj', titulo: 'Cuenta regresiva' },
      { icono: 'personas', titulo: 'Padres de los novios' },
      { icono: 'libro', titulo: 'Nuestra historia' },
      { icono: 'camara', titulo: 'Galería', detalle: '12 fotos con miniaturas' },
      { icono: 'calendario', titulo: 'Save the date', detalle: 'Calendario del mes' },
      { icono: 'pin', titulo: 'Templo y recepción en el mapa' },
      { icono: 'lista', titulo: 'Itinerario', detalle: 'Siete momentos, del arreglo al cierre' },
      { icono: 'telefono', titulo: 'Contacto con los novios' },
      { icono: 'vestido', titulo: 'Dress code formal', detalle: 'Ideas para ellas y ellos y colores a evitar' },
      { icono: 'regalo', titulo: 'Mesa de regalos', detalle: 'Y datos bancarios' },
      { icono: 'check', titulo: 'Confirmación con código' },
    ],
  },
]
