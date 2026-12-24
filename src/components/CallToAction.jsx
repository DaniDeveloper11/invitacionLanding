import Link from 'next/link'

import { Button } from '@/components/Button'
import { PrismBar, Wrap } from '@/components/SectionHeading'
import { invitacion, pesos } from '@/config/precios'
import { site } from '@/config/site'

export function CallToAction() {
  return (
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
              Empiece con su invitación de {pesos(invitacion.precio)}
            </h2>
            <p className="text-[1.0625rem] leading-[1.7rem] text-outline-variant">
              Lista en 3 días. Mándeme la fecha y el tipo de evento y le paso la
              propuesta, sin compromiso.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 pt-2">
              <Button
                href={site.whatsapp}
                variant="pill"
                color="inverse"
                className="min-h-12 px-8 text-[0.9375rem]"
              >
                Cotizar por WhatsApp
              </Button>
              <Link
                href="/#ejemplos"
                className="inline-flex min-h-11 items-center text-[0.9375rem] text-surface underline underline-offset-4 hover:text-outline-variant"
              >
                Ver ejemplos
              </Link>
            </div>
          </div>
        </div>
      </Wrap>
    </section>
  )
}
