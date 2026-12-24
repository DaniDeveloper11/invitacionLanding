import clsx from 'clsx'

import { LineIcon } from '@/components/LineIcon'
import { SectionHeading, Wrap } from '@/components/SectionHeading'
import { invitacion, pesos } from '@/config/precios'
import { site } from '@/config/site'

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

export function Sections() {
  return (
    <section
      id="secciones"
      aria-labelledby="secciones-title"
      className="border-t border-outline-variant/60 font-body"
    >
      <Wrap className="py-16">
        <SectionHeading
          id="secciones-title"
          eyebrow="04 / Incluido en su invitación"
          title={
            <>
              Todo esto ya viene en su invitación de{' '}
              <em className="font-normal text-violet italic">
                {pesos(invitacion.precio)}
              </em>
            </>
          }
        >
          Escoja las secciones que su evento necesite, sin costo extra. Si
          quiere algo que no está en la lista,{' '}
          <a
            href={site.whatsapp}
            className="text-violet underline underline-offset-4 hover:text-on-violet-container"
          >
            dígame qué tiene en mente
          </a>
          .
        </SectionHeading>

        <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-violet/25 bg-violet-container/35 px-4 py-1.5">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-brand-magenta"
          />
          <span className="font-mono text-[0.8125rem] font-medium text-on-surface">
            Incluido en la invitación · Sin costo extra
          </span>
        </div>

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
              <LineIcon
                name={icono}
                className={clsx('h-5 w-5', tonos[tono][1])}
              />
              {nombre}
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  )
}
