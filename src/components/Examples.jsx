import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { SectionHeading, Wrap } from '@/components/SectionHeading'
import { site } from '@/config/site'
import muestraBautizo from '@/images/landing/muestra-bautizo.jpg'
import muestraBoda from '@/images/landing/muestra-boda.jpg'
import muestraXv from '@/images/landing/muestra-xv.jpg'

const muestras = [
  {
    tipo: 'Boda',
    titulo: 'Ana & Luis · Hacienda',
    descripcion:
      'Papel cálido, serifa editorial y mapa interactivo para invitados.',
    imagen: muestraBoda,
    alt: 'Muestra de invitación digital de boda en tres vistas móviles',
    href: site.muestras.boda,
    filete: 'bg-brand-violet',
    etiqueta: 'bg-violet-container text-on-violet-container',
    enlace: 'text-violet',
    sombra: 'hover:shadow-[0_18px_40px_-12px_rgba(140,102,184,0.28)]',
  },
  {
    tipo: 'XV Años',
    titulo: 'Sofía · Noche de Gala',
    descripcion:
      'Acentos magenta, itinerario por horas y sugerencias de música.',
    imagen: muestraXv,
    alt: 'Muestra de invitación digital de XV años en tres vistas móviles',
    href: site.muestras.xv,
    filete: 'bg-brand-magenta',
    etiqueta: 'bg-prism-amber-container text-on-prism-amber-container',
    enlace: 'text-prism-amber',
    sombra: 'hover:shadow-[0_18px_40px_-12px_rgba(232,74,152,0.28)]',
  },
  {
    tipo: 'Bautizo',
    titulo: 'Mateo · Jardín Botánico',
    descripcion:
      'Tonos cielo y olivo, padrinos destacados y confirmación rápida.',
    imagen: muestraBautizo,
    alt: 'Muestra de invitación digital de bautizo en tres vistas móviles',
    href: site.muestras.bautizo,
    filete: 'bg-brand-cyan',
    etiqueta: 'bg-prism-cyan-container text-on-prism-cyan-container',
    enlace: 'text-prism-cyan',
    sombra: 'hover:shadow-[0_18px_40px_-12px_rgba(74,184,232,0.28)]',
  },
]

function ArrowIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

export function Examples() {
  return (
    <section
      id="ejemplos"
      aria-labelledby="ejemplos-title"
      className="border-t border-outline-variant/60 bg-surface-low/75 font-body"
    >
      <Wrap className="py-16">
        <SectionHeading
          id="ejemplos-title"
          eyebrow="Véalas antes de elegir"
          title={
            <>
              Muestras de invitaciones con{' '}
              <em className="font-normal text-violet italic">
                diseños únicos
              </em>
            </>
          }
        >
          Estas invitaciones son iguales a las que reciben sus invitados.
          Ábralas para recorrer su ritmo, colores y confirmaciones.
        </SectionHeading>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {muestras.map((muestra) => (
            <Link
              key={muestra.tipo}
              href={muestra.href}
              className={clsx(
                'flex flex-col justify-between overflow-hidden rounded-2xl border border-outline-variant bg-white transition duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet',
                muestra.sombra,
              )}
            >
              <div>
                <div
                  aria-hidden="true"
                  className={clsx('h-1 w-full', muestra.filete)}
                />
                <div className="flex flex-col gap-4 p-4">
                  <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-surface-low">
                    <Image
                      src={muestra.imagen}
                      alt={muestra.alt}
                      className="h-full w-full object-cover"
                      placeholder="blur"
                      unoptimized
                    />
                    <span
                      className={clsx(
                        'absolute top-2 left-2 rounded-full px-2.5 py-1 text-xs tracking-[0.08em] uppercase',
                        muestra.etiqueta,
                      )}
                    >
                      {muestra.tipo}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 px-1">
                    <h3 className="text-xl text-on-surface">
                      {muestra.titulo}
                    </h3>
                    <p className="text-sm leading-[1.3rem] text-on-surface-variant">
                      {muestra.descripcion}
                    </p>
                  </div>
                </div>
              </div>
              <div
                className={clsx(
                  'flex items-center gap-1.5 px-5 pt-1 pb-[18px]',
                  muestra.enlace,
                )}
              >
                <span className="text-sm">Abrir muestra</span>
                <ArrowIcon className="h-[18px] w-[18px]" />
              </div>
            </Link>
          ))}
        </div>
      </Wrap>
    </section>
  )
}
