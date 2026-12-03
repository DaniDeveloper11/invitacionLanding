import clsx from 'clsx'

import { SectionHeading, Wrap } from '@/components/SectionHeading'

const extras = [
  {
    name: 'Pase personalizado por invitado',
    price: '$1,250',
    dot: 'bg-brand-violet',
    description:
      'Cada familia recibe su propio enlace con su nombre y el número de lugares que le tocan.',
  },
  {
    name: 'Panel con el conteo de confirmados',
    price: '$900',
    dot: 'bg-brand-cyan',
    description:
      'Entra cuando quiera y ve cuántos van, quién falta y la lista completa para el salón.',
  },
  {
    name: 'Galería del evento en el mismo enlace',
    price: '$900',
    dot: 'bg-brand-magenta',
    description:
      'Después de la fiesta, las fotos se suben al mismo sitio que ya todos tienen guardado.',
  },
  {
    name: 'Dominio propio',
    price: '$800',
    dot: 'bg-brand-amber',
    description: 'Su enlace con sus nombres, en lugar de un subdominio.',
  },
  {
    name: 'Video invitación para Instagram',
    price: '$1,100',
    dot: 'bg-brand-green',
    description: 'Versión vertical de 15 segundos para historias y reels.',
  },
  {
    name: 'Recordatorio automático a los confirmados',
    price: '$700',
    dot: 'bg-brand-sun',
    description:
      'Un mensaje unos días antes con hora, dirección y dress code, sin que usted escriba nada.',
  },
  {
    name: 'Versión en inglés',
    price: '$1,100',
    dot: 'bg-brand-cyan',
    description:
      'La misma invitación en los dos idiomas, con un botón para cambiar.',
  },
  {
    name: 'Entrega en 48 horas',
    price: '+50%',
    dot: 'bg-brand-magenta',
    description: 'Cuando la fecha ya está encima y no hay margen de espera.',
  },
]

export function Extras() {
  return (
    <section
      id="extras"
      aria-labelledby="extras-title"
      className="border-t border-outline-variant/60 bg-surface-low/75 font-body"
    >
      <Wrap className="py-16">
        <SectionHeading
          id="extras-title"
          eyebrow="04 / Complementos"
          title="Extras para cualquier paquete"
        >
          Pesos mexicanos, IVA incluido.
        </SectionHeading>

        <ul role="list" className="grid grid-cols-1 gap-x-8 md:grid-cols-2">
          {extras.map((extra) => (
            <li
              key={extra.name}
              className="flex items-baseline gap-6 border-b border-outline-variant/70 py-4"
            >
              <div className="flex-auto">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={clsx('h-2 w-2 flex-none rounded-full', extra.dot)}
                  />
                  <h3 className="text-[1.1875rem] leading-7 text-on-surface">
                    {extra.name}
                  </h3>
                </div>
                <p className="mt-1 pl-[18px] text-sm leading-[1.3rem] text-balance text-on-surface-variant">
                  {extra.description}
                </p>
              </div>
              <p className="flex-none font-mono text-base font-medium text-on-surface tabular-nums">
                {extra.price}
              </p>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  )
}
