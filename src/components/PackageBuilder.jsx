'use client'

import { useState } from 'react'
import clsx from 'clsx'

import { Eyebrow, PrismBar, Wrap } from '@/components/SectionHeading'
import {
  cotizar,
  disenos,
  invitacion,
  pesos,
  servicios,
  vigenciaMeses,
} from '@/config/precios'
import { site } from '@/config/site'

function CheckIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

// WhatsApp con el paquete ya escrito, para que la cotización llegue completa.
function enlaceWhatsapp(lineas, total) {
  const numero = site.whatsapp.split('?')[0]
  const texto =
    `Hola, quiero una invitación digital con: ` +
    lineas.map((linea) => linea.nombre.toLowerCase()).join(', ') +
    `. Total ${pesos(total)}. Mi evento es el:`
  return `${numero}?text=${encodeURIComponent(texto)}`
}

export function PackageBuilder() {
  let [elegidos, setElegidos] = useState(['pases'])
  let [diseno, setDiseno] = useState(disenos[0].id)

  function alternar(servicio) {
    if (elegidos.includes(servicio.id)) {
      // Al quitar un servicio se quitan también los que dependen de él.
      setElegidos(
        elegidos.filter(
          (id) =>
            id !== servicio.id &&
            servicios.find((s) => s.id === id).requiere !== servicio.id,
        ),
      )
    } else {
      setElegidos(
        [...elegidos, servicio.id, servicio.requiere].filter(
          (id, i, lista) => id && lista.indexOf(id) === i,
        ),
      )
    }
  }

  const { lineas, total, ahorro, combo, conServicios } = cotizar({
    servicios: elegidos,
    diseno,
  })

  return (
    <section
      id="arma"
      aria-labelledby="arma-title"
      className="border-t border-outline-variant/60 bg-surface-low/75 font-body"
    >
      <Wrap className="grid grid-cols-1 items-start gap-8 py-16 lg:grid-cols-5">
        <div className="flex flex-col gap-4 lg:col-span-3">
          <div className="flex flex-col gap-1.5">
            <Eyebrow>04 / Arme su paquete</Eyebrow>
            <h2
              id="arma-title"
              className="font-serif text-[1.75rem] leading-[1.14] font-semibold tracking-[-0.01em] text-balance text-on-surface md:text-[2.75rem]"
            >
              ¿Qué le suma a su invitación?
            </h2>
          </div>
          <p className="mb-2 text-sm leading-[1.4rem] text-on-surface-variant">
            Su invitación de {pesos(invitacion.precio)} ya está incluida. Marque
            los servicios y vea el total al momento.
          </p>

          {servicios.map((servicio) => {
            const activo = elegidos.includes(servicio.id)
            return (
              <button
                key={servicio.id}
                type="button"
                aria-pressed={activo}
                onClick={() => alternar(servicio)}
                className={clsx(
                  'flex w-full items-center gap-4 rounded-2xl border bg-white px-5 py-4 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet',
                  activo
                    ? 'border-violet/60 shadow-[0_12px_28px_-10px_rgba(140,102,184,0.45)]'
                    : 'border-outline-variant hover:border-violet/40',
                )}
              >
                <span
                  className={clsx(
                    'flex h-[22px] w-[22px] flex-none items-center justify-center rounded-md border-[1.5px] border-violet',
                    activo ? 'bg-violet text-white' : 'bg-white text-white',
                  )}
                >
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span className="flex flex-auto flex-col gap-0.5">
                  <span className="text-base text-on-surface">
                    {servicio.nombre}
                  </span>
                  <span className="text-[0.8125rem] text-on-surface-variant">
                    {servicio.nota}
                  </span>
                </span>
                <span className="flex-none font-mono text-base text-on-surface tabular-nums">
                  {pesos(servicio.precio)}
                </span>
              </button>
            )
          })}

          <fieldset className="flex flex-col gap-2.5 pt-2">
            <legend className="mb-2.5 text-base text-on-surface">Diseño</legend>
            <div className="flex flex-wrap gap-2">
              {disenos.map((opcion) => {
                const activo = diseno === opcion.id
                return (
                  <button
                    key={opcion.id}
                    type="button"
                    aria-pressed={activo}
                    onClick={() => setDiseno(opcion.id)}
                    className={clsx(
                      'inline-flex min-h-11 items-center rounded-full border px-5 text-sm tracking-[0.03em] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet',
                      activo
                        ? 'border-primary bg-primary text-white'
                        : 'border-outline-variant bg-white text-on-surface hover:bg-surface-low',
                    )}
                  >
                    {opcion.nombre} ·{' '}
                    {opcion.precio ? pesos(opcion.precio) : 'incluido'}
                  </button>
                )
              })}
            </div>
          </fieldset>
        </div>

        <div
          aria-live="polite"
          className="overflow-hidden rounded-2xl bg-primary text-surface shadow-[0_24px_56px_-12px_rgba(140,102,184,0.34)] lg:sticky lg:top-6 lg:col-span-2"
        >
          <PrismBar />
          <div className="flex flex-col gap-3.5 p-7">
            <p className="font-mono text-[0.8125rem] font-medium tracking-[0.12em] text-violet-container uppercase">
              Su paquete
            </p>
            {lineas.map((linea) => (
              <div
                key={linea.nombre}
                className="flex justify-between gap-3 text-[0.9375rem]"
              >
                <span>{linea.nombre}</span>
                <span className="font-mono tabular-nums">
                  {pesos(linea.precio)}
                </span>
              </div>
            ))}
            <div className="h-px bg-on-surface-variant" />
            {combo && (
              <div className="flex justify-between gap-3 text-sm text-prism-green-container">
                <span>Descuento {combo}</span>
                <span className="font-mono tabular-nums">−{pesos(ahorro)}</span>
              </div>
            )}
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[1.0625rem]">Total</span>
              <span className="font-mono text-[2.5rem] leading-none tabular-nums">
                {pesos(total)}
              </span>
            </div>
            <p className="text-[0.8125rem] leading-5 text-outline-variant">
              {conServicios
                ? 'Paga 50 % al apartar y 50 % al publicar.'
                : 'Pago completo al apartar.'}{' '}
              En línea hasta {vigenciaMeses} meses después de su evento.
            </p>
            <a
              href={enlaceWhatsapp(lineas, total)}
              className="mt-1 inline-flex min-h-12 items-center justify-center rounded-full bg-surface px-6 py-2 text-center text-[0.9375rem] tracking-[0.03em] text-primary transition hover:bg-surface-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-container"
            >
              Pedir esta invitación por WhatsApp
            </a>
          </div>
        </div>
      </Wrap>
    </section>
  )
}
