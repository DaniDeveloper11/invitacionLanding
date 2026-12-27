import Image from 'next/image'

import { Button } from '@/components/Button'
import { Eyebrow, Wrap } from '@/components/SectionHeading'
import { invitacion, pesos, vigenciaMeses } from '@/config/precios'
import { site } from '@/config/site'
import fotoBoda from '@/images/landing/boda-ana-luis.jpg'

// Celular con una invitación de muestra y halos de color detrás.
function InvitationPhone() {
  return (
    <div className="relative flex items-center justify-center py-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-96 w-96 max-w-full rounded-full bg-linear-to-tr from-brand-cyan/40 via-brand-magenta/35 to-brand-amber/40 blur-3xl" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -left-6 h-64 w-64 rounded-full bg-linear-to-br from-brand-violet/35 via-brand-green/25 to-brand-sun/35 blur-3xl"
      />

      <div className="relative w-72 rounded-[40px] border-2 border-on-surface-variant/40 bg-primary p-2 shadow-[0_28px_64px_-16px_rgba(140,102,184,0.42)]">
        <div
          aria-hidden="true"
          className="absolute top-24 -left-1 h-8 w-1 rounded-l-sm bg-on-surface-variant/60"
        />
        <div
          aria-hidden="true"
          className="absolute top-36 -left-1 h-12 w-1 rounded-l-sm bg-on-surface-variant/60"
        />
        <div
          aria-hidden="true"
          className="absolute top-28 -right-1 h-14 w-1 rounded-r-sm bg-on-surface-variant/60"
        />

        <div className="flex flex-col overflow-hidden rounded-[32px] bg-surface">
          <div
            aria-hidden="true"
            className="flex h-7 items-center justify-center bg-surface-low"
          >
            <div className="h-[18px] w-20 rounded-full bg-primary" />
          </div>
          <div className="relative h-80 overflow-hidden">
            <Image
              src={fotoBoda}
              alt="Fotografía de boda de Ana y Luis"
              className="h-full w-full object-cover"
              placeholder="blur"
              priority
              unoptimized
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-primary/80 via-primary/20 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 text-center">
              <span className="mb-1 block text-xs tracking-[0.14em] text-surface/90 uppercase">
                Nuestra boda
              </span>
              <p className="font-serif text-[1.75rem] leading-[2.125rem] font-medium text-white">
                Ana &amp; Luis
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 p-4 text-center">
            <span className="font-mono text-[0.8125rem] font-medium tracking-[0.04em] text-violet">
              14 · NOVIEMBRE · 2026
            </span>
            <p className="text-sm text-on-surface-variant">
              {site.ciudad}, {site.estado} · 18:00 h
            </p>
            <span className="mt-1 flex min-h-11 w-full items-center justify-center rounded-full bg-primary text-sm tracking-[0.03em] text-white">
              Confirmar asistencia
            </span>
            <div
              aria-hidden="true"
              className="mt-1 h-1 w-24 rounded-full bg-outline-variant"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section className="relative overflow-hidden font-body">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-linear-to-br from-brand-sun/20 via-brand-amber/15 to-transparent blur-3xl"
      />
      <Wrap className="relative grid grid-cols-1 items-center gap-12 py-16 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-6 lg:col-span-7">
          <Eyebrow>
            01 / Invitaciones digitales · {site.ciudad}, {site.estado}
          </Eyebrow>
          <h1 className="font-serif text-[2.125rem] leading-[1.1] font-semibold tracking-[-0.015em] text-balance text-on-surface md:text-[3.5rem]">
            Su invitación digital desde{' '}
            <em className="font-normal text-violet italic">
              {pesos(invitacion.precio)}
            </em>
          </h1>
          <p className="max-w-xl text-[1.0625rem] leading-[1.7rem] text-pretty text-on-surface-variant">
            Un sitio propio para su boda, XV años o celebración. Empiece con la
            invitación y súmele solo lo que necesite: confirmaciones con pases,
            envío por WhatsApp y fotos de sus invitados.
          </p>
          <ul role="list" className="flex flex-wrap gap-2">
            {[
              {
                texto: `Invitación ${pesos(invitacion.precio)}`,
                chip: 'border-violet/25 bg-violet-container/35',
                punto: 'bg-brand-violet',
              },
              {
                texto: 'Servicios aparte',
                chip: 'border-prism-cyan/25 bg-prism-cyan-container/50',
                punto: 'bg-brand-cyan',
              },
              {
                texto: `En línea hasta ${vigenciaMeses} meses después`,
                chip: 'border-prism-green/25 bg-prism-green-container/45',
                punto: 'bg-brand-green',
              },
              {
                texto: 'Lista en 3 días',
                chip: 'border-prism-amber/25 bg-prism-amber-container/60',
                punto: 'bg-brand-amber',
              },
            ].map(({ texto, chip, punto }) => (
              <li
                key={texto}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 ${chip}`}
              >
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${punto}`}
                />
                <span className="font-mono text-[0.8125rem] font-medium text-on-surface tabular-nums">
                  {texto}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Button
              href="/#arma"
              variant="pill"
              className="min-h-12 px-7 text-[0.9375rem]"
            >
              Arme su paquete
            </Button>
            <Button
              href={site.ejemplo}
              variant="pill"
              color="outline"
              className="min-h-12 px-7 text-[0.9375rem]"
            >
              Ver invitaciones reales
            </Button>
          </div>
        </div>
        <div className="lg:col-span-5">
          <InvitationPhone />
        </div>
      </Wrap>
    </section>
  )
}
