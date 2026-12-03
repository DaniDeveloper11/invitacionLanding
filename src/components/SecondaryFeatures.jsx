import clsx from 'clsx'

import { SectionHeading, Wrap } from '@/components/SectionHeading'
import { site } from '@/config/site'

// Trazos de los íconos (24×24, línea).
const iconos = {
  reloj: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  regalo: (
    <>
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8v13" />
      <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
      <path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5" />
    </>
  ),
  cama: (
    <>
      <path d="M2 4v16" />
      <path d="M2 8h18a2 2 0 0 1 2 2v10" />
      <path d="M2 17h20" />
      <path d="M6 8v9" />
    </>
  ),
  personas: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  libro: (
    <>
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </>
  ),
  pregunta: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </>
  ),
  vestido: (
    <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  musica: (
    <>
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </>
  ),
  destello: (
    <>
      <path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z" />
      <path d="M19 17v4" />
      <path d="M17 19h4" />
    </>
  ),
  sobre: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </>
  ),
  video: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m10 8 6 4-6 4z" />
    </>
  ),
}

// Fondo, borde, color del texto y del ícono de cada tono.
const tonos = {
  cyan: [
    'bg-prism-cyan-container/60 border-prism-cyan/20 text-on-prism-cyan-container',
    'text-prism-cyan',
  ],
  violeta: [
    'bg-violet-container/45 border-violet/20 text-on-violet-container',
    'text-violet',
  ],
  ambar: [
    'bg-prism-amber-container/65 border-prism-amber/20 text-on-prism-amber-container',
    'text-prism-amber',
  ],
  magenta: [
    'bg-brand-magenta/15 border-brand-magenta/25 text-on-surface',
    'text-berry',
  ],
  verde: [
    'bg-prism-green-container/50 border-prism-green/20 text-on-prism-green-container',
    'text-prism-green',
  ],
  sol: [
    'bg-prism-sun-container/50 border-prism-sun/20 text-on-prism-sun-container',
    'text-prism-sun',
  ],
}

const secciones = [
  ['Itinerario del evento', 'reloj', 'cyan'],
  ['Mesa de regalos', 'regalo', 'violeta'],
  ['Hoteles cercanos', 'cama', 'ambar'],
  ['Padrinos y damas', 'personas', 'magenta'],
  ['Nuestra historia', 'libro', 'verde'],
  ['Preguntas frecuentes', 'pregunta', 'sol'],
  ['Fotos de referencia del dress code', 'vestido', 'violeta'],
  ['Varias ubicaciones', 'pin', 'cyan'],
  ['Los invitados sugieren canciones', 'musica', 'magenta'],
  ['Muro de felicitaciones', 'destello', 'ambar'],
  ['Apertura tipo sobre', 'sobre', 'sol'],
  ['Video de portada', 'video', 'verde'],
]

export function SecondaryFeatures() {
  return (
    <section
      id="secciones"
      aria-labelledby="secciones-title"
      className="border-t border-outline-variant/60 font-body"
    >
      <Wrap className="py-16">
        <SectionHeading
          id="secciones-title"
          eyebrow="03 / Arquitectura"
          title="Secciones que puede incluir"
        >
          Escoja las que su evento necesite. Si quiere algo que no está en la
          lista, se puede hacer:{' '}
          <a
            href={site.whatsapp}
            className="text-violet underline underline-offset-4 hover:text-on-violet-container"
          >
            dígame qué tiene en mente
          </a>{' '}
          y le paso el precio.
        </SectionHeading>

        <ul
          role="list"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {secciones.map(([nombre, icono, tono]) => (
            <li
              key={nombre}
              className={clsx(
                'flex items-center gap-3.5 rounded-2xl border p-4 text-sm leading-[1.3rem]',
                tonos[tono][0],
              )}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={clsx('h-5 w-5 flex-none', tonos[tono][1])}
              >
                {iconos[icono]}
              </svg>
              {nombre}
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  )
}
