import clsx from 'clsx'

import { Wrap } from '@/components/SectionHeading'

const condiciones = [
  {
    name: 'Pago',
    tone: 'bg-prism-green-container/35 border-prism-green/20',
    label: 'text-prism-green',
    description:
      '50% para apartar la fecha y 50% antes de publicar. Transferencia o depósito.',
  },
  {
    name: 'Rondas de cambios',
    tone: 'bg-prism-cyan-container/35 border-prism-cyan/20',
    label: 'text-prism-cyan',
    description: 'Los que incluya su paquete. Cada ronda adicional, $350.',
  },
  {
    name: 'Tiempo de entrega',
    tone: 'bg-violet-container/30 border-violet/20',
    label: 'text-violet',
    description:
      'Empieza a contar desde que recibo el material completo, no desde el anticipo.',
  },
  {
    name: 'Cancelación',
    tone: 'bg-prism-amber-container/35 border-prism-amber/20',
    label: 'text-prism-amber',
    description:
      'Anticipo completo de vuelta si todavía no empiezo. Ya iniciado el diseño, no hay devolución.',
  },
]

export function Conditions() {
  return (
    <section
      id="condiciones"
      aria-labelledby="condiciones-title"
      className="border-t border-outline-variant/60 font-body"
    >
      <Wrap className="py-12">
        <h2
          id="condiciones-title"
          className="mb-6 font-mono text-[0.8125rem] leading-[1.125rem] font-medium tracking-[0.12em] text-violet uppercase"
        >
          08 / Condiciones
        </h2>
        <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {condiciones.map((condicion) => (
            <div
              key={condicion.name}
              className={clsx(
                'flex flex-col gap-1.5 rounded-2xl border p-6',
                condicion.tone,
              )}
            >
              <dt
                className={clsx(
                  'font-mono text-[0.8125rem] font-medium tracking-[0.06em] uppercase',
                  condicion.label,
                )}
              >
                {condicion.name}
              </dt>
              <dd className="text-sm leading-[1.3rem] text-balance text-on-surface-variant">
                {condicion.description}
              </dd>
            </div>
          ))}
        </dl>
      </Wrap>
    </section>
  )
}
