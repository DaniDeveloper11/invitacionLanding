import clsx from 'clsx'

import { Button } from '@/components/Button'
import { SectionHeading, Wrap } from '@/components/SectionHeading'
import {
  disenos,
  invitacion,
  otrosServicios,
  pesos,
  servicios,
  vigenciaMeses,
} from '@/config/precios'

// Barra de color de cada tarjeta, por `tono` (clases completas para que
// Tailwind las encuentre).
const barras = {
  cyan: 'bg-brand-cyan/70',
  green: 'bg-brand-green/80',
  magenta: 'bg-brand-magenta/70',
  amber: 'bg-brand-amber/80',
}

function CheckIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

function Invitacion() {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-violet/50 bg-white shadow-[0_24px_56px_-12px_rgba(140,102,184,0.34)] lg:col-span-1">
      <div
        aria-hidden="true"
        className="h-1.5 w-full bg-linear-to-r from-brand-violet via-brand-magenta to-brand-amber"
      />
      <div className="flex flex-1 flex-col gap-4 p-6">
        <header className="flex flex-col gap-1 border-b border-outline-variant/60 pb-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-serif text-[1.75rem] leading-[2.125rem] font-medium text-on-surface">
              {invitacion.nombre}
            </h3>
            <span className="rounded-full bg-violet-container px-2.5 py-1 text-xs tracking-[0.04em] text-on-violet-container">
              La base
            </span>
          </div>
          <p className="font-mono text-[2rem] leading-10 text-on-surface tabular-nums">
            {pesos(invitacion.precio)}
          </p>
          <p className="font-mono text-[0.8125rem] font-medium text-violet">
            Pago único · En línea hasta {vigenciaMeses} meses después del evento
          </p>
        </header>
        <ul role="list" className="flex flex-col gap-2.5">
          {invitacion.incluye.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm leading-[1.3rem] text-on-surface"
            >
              <CheckIcon className="mt-0.5 h-[18px] w-[18px] flex-none text-violet" />
              {item}
            </li>
          ))}
        </ul>
        <Button href="/#arma" variant="pill" className="mt-auto w-full">
          Empezar con mi invitación
        </Button>
      </div>
    </article>
  )
}

function Servicio({ nombre, precio, descripcion, tono, etiqueta, requisito }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-outline-variant bg-white">
      <div aria-hidden="true" className={clsx('h-1 w-full', barras[tono])} />
      <div className="flex flex-col gap-2 px-6 py-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-[1.375rem] leading-7 font-medium text-on-surface">
            {nombre}
          </h3>
          <p className="flex-none font-mono text-lg text-on-surface tabular-nums">
            {precio}
          </p>
        </div>
        <p className="text-sm leading-[1.3rem] text-on-surface-variant">
          {descripcion}
        </p>
        {etiqueta && (
          <span className="self-start rounded-full bg-prism-cyan-container px-2.5 py-1 text-xs tracking-[0.04em] text-on-prism-cyan-container">
            {etiqueta}
          </span>
        )}
        {requisito && (
          <p className="font-mono text-xs font-medium text-prism-green">
            {requisito}
          </p>
        )}
      </div>
    </article>
  )
}

export function Services() {
  const [, colores, cero] = disenos
  const tarjetas = [
    ...servicios.map((s) => ({
      nombre: s.nombre,
      precio: pesos(s.precio),
      descripcion: s.descripcion,
      tono: s.tono,
      etiqueta: s.etiqueta,
      requisito: s.requiere
        ? `Requiere ${servicios
            .find((r) => r.id === s.requiere)
            .nombre.toLowerCase()}`
        : null,
    })),
    {
      nombre: 'Diseño a su gusto',
      precio: `desde ${pesos(colores.precio)}`,
      descripcion: `Sus colores y fuentes por ${pesos(colores.precio)}, o un diseño hecho desde cero por ${pesos(cero.precio)}.`,
      tono: 'amber',
    },
  ]

  return (
    <section
      id="servicios"
      aria-labelledby="servicios-title"
      className="border-t border-outline-variant/60 font-body"
    >
      <Wrap className="py-16">
        <SectionHeading
          id="servicios-title"
          eyebrow="03 / Invitación y servicios"
          title="Empiece con la invitación, súmele lo que quiera"
        >
          Paga una sola vez por su invitación y por cada servicio que le
          agregue. Sin mensualidades. Pesos mexicanos, IVA incluido.
        </SectionHeading>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          <Invitacion />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2">
            {tarjetas.map((tarjeta) => (
              <Servicio key={tarjeta.nombre} {...tarjeta} />
            ))}
          </div>
        </div>

        <div className="mt-12">
          <h3 className="font-mono text-[0.8125rem] leading-[1.125rem] font-medium tracking-[0.12em] text-violet uppercase">
            Otros servicios
          </h3>
          <ul
            role="list"
            className="mt-2 grid grid-cols-1 gap-x-8 md:grid-cols-2"
          >
            {otrosServicios.map((otro) => (
              <li
                key={otro.nombre}
                className="flex items-baseline gap-6 border-b border-outline-variant/70 py-4"
              >
                <div className="flex-auto">
                  <p className="text-[1.0625rem] leading-7 text-on-surface">
                    {otro.nombre}
                  </p>
                  <p className="mt-0.5 text-sm leading-[1.3rem] text-on-surface-variant">
                    {otro.descripcion}
                  </p>
                </div>
                <p className="flex-none font-mono text-base font-medium text-on-surface tabular-nums">
                  {otro.precio}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Wrap>
    </section>
  )
}
