import clsx from 'clsx'

import { SectionHeading, Wrap } from '@/components/SectionHeading'

const pasos = [
  {
    name: 'Apartamos su fecha',
    circle:
      'bg-prism-cyan-container border-prism-cyan/30 text-on-prism-cyan-container',
    description:
      'Elige paquete y con el 50% de anticipo su lugar queda reservado en el calendario.',
  },
  {
    name: 'Me manda el material',
    circle: 'bg-violet-container border-violet/30 text-on-violet-container',
    description:
      'Fotos, textos y datos del evento. Desde que llega completo empieza a correr el tiempo de entrega.',
  },
  {
    name: 'La revisa completa',
    circle:
      'bg-prism-amber-container border-prism-amber/30 text-on-prism-amber-container',
    description:
      'Recibe un enlace privado con la invitación terminada y me manda todos sus comentarios juntos.',
  },
  {
    name: 'Se publica',
    circle:
      'bg-prism-green-container border-prism-green/30 text-on-prism-green-container',
    description:
      'Liquida el resto, publico el sitio y le entrego el enlace definitivo listo para compartir.',
  },
]

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-title"
      className="border-t border-outline-variant/60 font-body"
    >
      <Wrap className="py-16">
        <SectionHeading
          id="como-funciona-title"
          eyebrow="05 / Proceso"
          title="Cómo funciona"
        />
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-x-8 top-8 hidden h-0.5 bg-linear-to-r from-brand-cyan via-brand-magenta to-brand-green opacity-60 lg:block"
          />
          <ol className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {pasos.map((paso, index) => (
              <li key={paso.name} className="flex flex-col gap-2.5">
                <span
                  className={clsx(
                    'inline-flex h-16 w-16 items-center justify-center rounded-full border font-serif text-[1.875rem] italic tabular-nums',
                    paso.circle,
                  )}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-xl text-on-surface">{paso.name}</h3>
                <p className="text-sm leading-[1.4rem] text-on-surface-variant">
                  {paso.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Wrap>
    </section>
  )
}
