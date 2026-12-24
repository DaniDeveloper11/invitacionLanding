import clsx from 'clsx'

import { Button } from '@/components/Button'
import {
  Eyebrow,
  PrismBar,
  SectionHeading,
  Wrap,
} from '@/components/SectionHeading'
import { StudioDemo } from '@/components/StudioDemo'
import {
  gananciaEstudio,
  paqueteEstudio,
  pesos,
  sugeridoEstudio,
  vigenciaMeses,
} from '@/config/precios'
import { ogBase, site } from '@/config/site'

export const metadata = {
  title: 'Programa de revendedores para foto estudios',
  description: `Venda el paquete completo de invitación digital con la marca de su estudio y gane ${pesos(gananciaEstudio)} por evento.`,
  // Sin esto hereda el canonical del layout ('/') y Google trata esta página
  // como duplicado de la portada.
  alternates: {
    canonical: '/revendedores',
  },
  openGraph: {
    ...ogBase,
    title: 'Programa de revendedores para foto estudios',
    description: `Venda la invitación digital con su marca y gane ${pesos(gananciaEstudio)} por evento.`,
    url: '/revendedores',
  },
}

const margen = Math.round((gananciaEstudio / sugeridoEstudio) * 100)

const pasos = [
  {
    name: 'Cierra la venta',
    description: 'Usted cierra con su cliente y me manda el material.',
  },
  {
    name: 'Yo la diseño',
    description: 'Desde cero, con los colores y el concepto del evento.',
  },
  {
    name: 'Usted la presenta',
    description: 'Revisa, se la muestra a su cliente y cobra.',
  },
  {
    name: 'Se publica y se envía',
    description:
      'Publico el sitio, mando los pases por WhatsApp y usted me paga el resto.',
  },
]

const argumentos = [
  {
    publico: 'A su cliente',
    puntos: [
      [
        'Cuesta menos que imprimir.',
        `150 impresas y repartidas pasan de $6,000. Aquí va todo por ${pesos(sugeridoEstudio)}.`,
      ],
      [
        'Si cambia algo, se corrige.',
        'Cambió la hora o el lugar: se edita y todos ven la versión nueva.',
      ],
      [
        'Sabe quién va.',
        'Cada invitado recibe su pase por WhatsApp y las confirmaciones llegan en lista.',
      ],
    ],
  },
  {
    publico: 'A usted',
    puntos: [
      [
        'Sube el ticket en la misma junta.',
        'Ya está cerrando el paquete de fotos; la invitación se ofrece ahí mismo.',
      ],
      [
        'Usa fotos que ya cobró.',
        'La sesión de compromiso alimenta la portada y la galería.',
      ],
      [
        'Las fotos de los invitados le llegan a usted.',
        'Más material del evento y su marca frente a 200 invitados.',
      ],
    ],
  },
]

const condiciones = [
  [
    'Pago',
    '50% al mandar el material, 50% antes de publicar. Transferencia o depósito.',
  ],
  ['Sin mi marca', 'Siempre. La portada y el pie llevan la de su estudio.'],
  [
    'Vigencia',
    `En línea hasta ${vigenciaMeses} meses después del evento, sea cuando sea.`,
  ],
  [
    'Cancelación',
    'Anticipo completo de vuelta si aún no empiezo. Ya iniciada, no hay devolución.',
  ],
]

const material = [
  'Fecha, hora y dirección exacta',
  'Nombres como deben aparecer',
  'Una foto de portada y de 6 a 15 para la galería',
  'Los textos ya revisados',
  'La lista de invitados con sus teléfonos y número de pases',
  'El logo de su estudio',
]

// Círculo del número de cada paso, en el orden de los tonos de la portada.
const circulos = [
  'bg-prism-cyan-container border-prism-cyan/30 text-on-prism-cyan-container',
  'bg-violet-container border-violet/30 text-on-violet-container',
  'bg-prism-amber-container border-prism-amber/30 text-on-prism-amber-container',
  'bg-prism-green-container border-prism-green/30 text-on-prism-green-container',
]

const puntos = [
  'bg-brand-violet',
  'bg-brand-amber',
  'bg-brand-cyan',
  'bg-brand-green',
  'bg-brand-magenta',
  'bg-brand-sun',
]

const chips = [
  'Lista en 3 días',
  `En línea hasta ${vigenciaMeses} meses después del evento`,
  '2 rondas de cambios',
]

// Fondo y color de la etiqueta de cada condición.
const tonosCondicion = [
  ['bg-prism-green-container/35 border-prism-green/20', 'text-prism-green'],
  ['bg-prism-cyan-container/35 border-prism-cyan/20', 'text-prism-cyan'],
  ['bg-prism-amber-container/35 border-prism-amber/20', 'text-prism-amber'],
  ['bg-violet-container/30 border-violet/20', 'text-violet'],
]

const tonosArgumento = [
  'bg-prism-cyan-container/35 border-prism-cyan/20',
  'bg-violet-container/30 border-violet/20',
]

function DownloadIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 4v11m0 0-4-4m4 4 4-4M5 18h14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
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

function Seccion({ id, className, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={clsx(
        'border-t border-outline-variant/60 font-body',
        className,
      )}
    >
      <Wrap className="py-16">{children}</Wrap>
    </section>
  )
}

function Paquete() {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-stretch">
      <article className="flex flex-col overflow-hidden rounded-2xl border border-violet/50 bg-white shadow-[0_24px_56px_-12px_rgba(140,102,184,0.34)] lg:w-5/12">
        <div
          aria-hidden="true"
          className="h-1.5 w-full bg-linear-to-r from-brand-violet via-brand-magenta to-brand-amber"
        />
        <div className="flex flex-col gap-5 p-7">
          <header className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif text-[1.75rem] leading-[2.125rem] font-medium text-on-surface">
              {paqueteEstudio.nombre}
            </h3>
            <span className="rounded-full bg-violet-container px-2.5 py-1 text-xs tracking-[0.04em] text-on-violet-container">
              Diseño desde cero
            </span>
          </header>
          <dl className="divide-y divide-outline-variant/60 border-y border-outline-variant/60">
            <div className="flex items-baseline justify-between py-3">
              <dt className="text-sm text-on-surface-variant">Usted paga</dt>
              <dd className="font-mono text-lg text-on-surface tabular-nums">
                {pesos(paqueteEstudio.precio)}
              </dd>
            </div>
            <div className="flex items-baseline justify-between py-3">
              <dt className="text-sm text-on-surface-variant">
                Vende en <span className="text-xs">(sugerido)</span>
              </dt>
              <dd className="font-mono text-lg text-on-surface tabular-nums">
                {pesos(sugeridoEstudio)}
              </dd>
            </div>
          </dl>
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[0.8125rem] font-medium tracking-[0.06em] text-violet uppercase">
                Usted gana
              </p>
              <p className="font-serif text-[3.5rem] leading-none font-semibold text-on-surface tabular-nums">
                {pesos(gananciaEstudio)}
              </p>
            </div>
            <span className="rounded-full border border-current/25 px-2.5 py-1 font-mono text-xs font-medium text-violet tabular-nums">
              {margen}% de margen
            </span>
          </div>
          <p className="text-[0.8125rem] leading-5 text-on-surface-variant">
            Por cada evento. Si su cliente pide algo más elaborado, usted puede
            cobrarlo más caro: el diseño ya es a la medida.
          </p>
        </div>
      </article>

      <div className="flex flex-col gap-5 rounded-2xl border border-outline-variant bg-white p-7 lg:w-7/12">
        <p className="font-mono text-[0.8125rem] font-medium tracking-[0.12em] text-violet uppercase">
          Qué incluye
        </p>
        <ul
          role="list"
          className="grid grid-cols-1 gap-x-7 gap-y-4 sm:grid-cols-2"
        >
          {paqueteEstudio.incluye.map(([titulo, texto], index) => (
            <li key={titulo} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className={clsx(
                  'mt-1.5 h-2.5 w-2.5 flex-none rounded-full',
                  puntos[index % puntos.length],
                )}
              />
              <span className="flex flex-col gap-0.5">
                <strong className="text-base font-normal text-on-surface">
                  {titulo}
                </strong>
                <span className="text-[0.8125rem] leading-5 text-on-surface-variant">
                  {texto}
                </span>
              </span>
            </li>
          ))}
        </ul>
        <ul role="list" className="mt-auto flex flex-wrap gap-2">
          {chips.map((chip) => (
            <li
              key={chip}
              className="rounded-full border border-outline-variant bg-surface-low px-3 py-1.5 font-mono text-xs text-on-surface-variant"
            >
              {chip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Revendedores() {
  return (
    <>
      <section className="relative overflow-hidden font-body">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-linear-to-br from-brand-cyan/20 via-brand-violet/15 to-transparent blur-3xl"
        />
        <Wrap className="relative grid grid-cols-1 items-center gap-12 py-16 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <Eyebrow>Programa de revendedores · Foto estudios</Eyebrow>
            <h1 className="font-serif text-[2.125rem] leading-[1.1] font-semibold tracking-[-0.015em] text-balance text-on-surface md:text-[3.5rem]">
              Usted la vende. Yo la hago. Gane{' '}
              <em className="font-normal text-violet italic">
                {pesos(gananciaEstudio)} por evento
              </em>
              .
            </h1>
            <p className="max-w-xl text-[1.0625rem] leading-[1.7rem] text-pretty text-on-surface-variant">
              Un solo paquete, completo y diseñado desde cero para cada evento:
              invitación, pases, envío por WhatsApp y fotos de invitados. Sale
              con la marca de su estudio y la mía no aparece en ningún lado.
            </p>
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-violet/25 bg-violet-container/35 px-4 py-1.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-brand-magenta"
              />
              <span className="font-mono text-[0.8125rem] font-medium text-on-surface tabular-nums">
                Un paquete · Diseño desde cero · Con su marca
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Button
                href={site.whatsappEstudios}
                variant="pill"
                className="min-h-12 px-7 text-[0.9375rem]"
              >
                Pedir el paquete de estudio
              </Button>
              <Button
                href={site.folleto}
                variant="pill"
                color="outline"
                className="min-h-12 px-7 text-[0.9375rem]"
                download
                target="_blank"
                rel="noopener"
              >
                <DownloadIcon className="h-5 w-5 flex-none" />
                Descargar folleto (PDF)
              </Button>
            </div>
            <p className="max-w-lg border-t border-outline-variant/70 pt-5 text-sm leading-[1.4rem] text-on-surface-variant">
              Así la ve su cliente: con el nombre de su estudio en la portada y
              en la firma.
            </p>
          </div>
          <div className="lg:col-span-5">
            <StudioDemo />
          </div>
        </Wrap>
      </section>

      <Seccion id="paquete">
        <SectionHeading
          id="paquete-title"
          eyebrow="01 / El paquete de estudio"
          title="Un solo paquete, con todo"
        >
          Pesos mexicanos. El precio de venta lo decide usted; el sugerido es lo
          mismo que pagaría su cliente en mi página.
        </SectionHeading>
        <Paquete />
      </Seccion>

      <Seccion id="proceso" className="bg-surface-low/75">
        <SectionHeading
          id="proceso-title"
          eyebrow="02 / Proceso"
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
                    circulos[index],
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
      </Seccion>

      <Seccion id="argumentos">
        <SectionHeading
          id="argumentos-title"
          eyebrow="03 / Cómo venderla"
          title="Los argumentos"
        />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {argumentos.map((bloque, index) => (
            <div
              key={bloque.publico}
              className={clsx('rounded-2xl border p-6', tonosArgumento[index])}
            >
              <h3 className="font-mono text-[0.8125rem] font-medium tracking-[0.06em] text-on-surface uppercase">
                {bloque.publico}
              </h3>
              <ul role="list" className="mt-4 flex flex-col gap-4">
                {bloque.puntos.map(([titulo, texto]) => (
                  <li
                    key={titulo}
                    className="text-sm leading-[1.4rem] text-on-surface-variant"
                  >
                    <strong className="block text-base font-normal text-on-surface">
                      {titulo}
                    </strong>
                    {texto}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="relative mt-6 overflow-hidden rounded-2xl border border-violet/40 bg-white p-8 shadow-[0_24px_56px_-16px_rgba(140,102,184,0.3)] sm:p-10">
          <PrismBar className="absolute inset-x-0 top-0" />
          <h3 className="font-serif text-[1.75rem] leading-[2.125rem] font-semibold text-on-surface">
            El cierre{' '}
            <em className="font-normal text-violet italic">más fácil</em>
          </h3>
          <p className="mt-3 max-w-3xl text-[1.0625rem] leading-[1.7rem] text-on-surface-variant">
            Métala en el paquete de fotografía como cortesía, con los{' '}
            {pesos(paqueteEstudio.precio)} ya absorbidos en el precio total. El
            cliente siente que ganó algo y usted no negocia el extra por
            separado.
          </p>
        </div>
      </Seccion>

      <Seccion id="condiciones">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              id="condiciones-title"
              className="mb-6 font-mono text-[0.8125rem] leading-[1.125rem] font-medium tracking-[0.12em] text-violet uppercase"
            >
              04 / Condiciones
            </h2>
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {condiciones.map(([nombre, texto], index) => (
                <div
                  key={nombre}
                  className={clsx(
                    'flex flex-col gap-1.5 rounded-2xl border p-5',
                    tonosCondicion[index][0],
                  )}
                >
                  <dt
                    className={clsx(
                      'font-mono text-[0.8125rem] font-medium tracking-[0.06em] uppercase',
                      tonosCondicion[index][1],
                    )}
                  >
                    {nombre}
                  </dt>
                  <dd className="text-sm leading-[1.3rem] text-balance text-on-surface-variant">
                    {texto}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-5">
            <p className="mb-6 font-mono text-[0.8125rem] leading-[1.125rem] font-medium tracking-[0.12em] text-violet uppercase">
              Para cada invitación necesito
            </p>
            <ul
              role="list"
              className="flex flex-col gap-3 rounded-2xl border border-outline-variant bg-white p-6"
            >
              {material.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-[1.3rem] text-on-surface"
                >
                  <CheckIcon className="mt-0.5 h-[18px] w-[18px] flex-none text-violet" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Seccion>

      <section id="contacto" className="font-body">
        <Wrap className="pb-12">
          <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center shadow-[0_24px_60px_-16px_rgba(140,102,184,0.35)]">
            <PrismBar className="absolute inset-x-0 top-0" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div className="h-96 w-96 max-w-full rounded-full bg-linear-to-tr from-brand-violet/40 via-brand-magenta/35 to-brand-cyan/40 blur-3xl" />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -bottom-12 h-72 w-72 rounded-full bg-linear-to-tl from-brand-amber/30 via-brand-sun/20 to-transparent blur-3xl"
            />
            <div className="relative mx-auto flex max-w-xl flex-col items-center gap-4">
              <h2 className="font-serif text-[2.125rem] leading-[1.1] font-semibold tracking-[-0.015em] text-surface md:text-[3.5rem]">
                ¿Cuántas bodas cubre al año?
              </h2>
              <p className="text-[1.0625rem] leading-[1.7rem] text-outline-variant">
                Dígame el número y le mando el folleto, las condiciones de marca
                y un ejemplo con el nombre de su estudio.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <Button
                  href={site.whatsappEstudios}
                  variant="pill"
                  color="inverse"
                  className="min-h-12 px-8 text-[0.9375rem]"
                >
                  Escribir por WhatsApp
                </Button>
                <Button
                  href={site.folleto}
                  variant="pill"
                  className="min-h-12 border border-surface/30 px-7 text-[0.9375rem] hover:border-surface"
                  download
                  target="_blank"
                  rel="noopener"
                >
                  <DownloadIcon className="h-5 w-5 flex-none" />
                  Descargar folleto
                </Button>
              </div>
            </div>
          </div>
        </Wrap>
      </section>
    </>
  )
}
