import clsx from 'clsx'

import { SectionHeading, Wrap } from '@/components/SectionHeading'
import { vigenciaMeses } from '@/config/precios'

const etapas = [
  {
    etiqueta: 'Paso 1',
    nombre: 'Contrata',
    detalle: 'Aparta su fecha y me manda sus datos.',
    filete: 'border-brand-cyan',
    color: 'text-prism-cyan',
  },
  {
    etiqueta: 'Paso 2',
    nombre: 'La comparte',
    detalle: 'Sus invitados confirman y ven todos los detalles.',
    filete: 'border-brand-violet',
    color: 'text-violet',
  },
  {
    etiqueta: 'El gran día',
    nombre: 'Su evento',
    detalle: 'Sus invitados suben sus fotos.',
    filete: 'border-brand-magenta',
    color: 'text-berry',
  },
  {
    etiqueta: `+ ${vigenciaMeses} meses`,
    nombre: 'Cierre',
    detalle: 'Descarga sus fotos y su lista, y la invitación se da de baja.',
    filete: 'border-brand-amber',
    color: 'text-prism-amber',
  },
]

export function Validity() {
  return (
    <section
      id="vigencia"
      aria-labelledby="vigencia-title"
      className="border-t border-outline-variant/60 font-body"
    >
      <Wrap className="py-16">
        <SectionHeading
          id="vigencia-title"
          eyebrow="05 / Vigencia"
          title="Una sola fecha que recordar"
        >
          Su invitación y todos sus servicios quedan en línea hasta{' '}
          {vigenciaMeses} meses después de su evento, sin importar cuándo sea.
        </SectionHeading>
        <ol
          role="list"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {etapas.map((etapa) => (
            <li
              key={etapa.nombre}
              className={clsx(
                'flex flex-col gap-1.5 border-t-4 pt-4',
                etapa.filete,
              )}
            >
              <span
                className={clsx(
                  'font-mono text-xs font-medium tracking-[0.06em] uppercase',
                  etapa.color,
                )}
              >
                {etapa.etiqueta}
              </span>
              <span className="text-[1.0625rem] text-on-surface">
                {etapa.nombre}
              </span>
              <span className="text-sm leading-[1.3rem] text-on-surface-variant">
                {etapa.detalle}
              </span>
            </li>
          ))}
        </ol>
      </Wrap>
    </section>
  )
}
