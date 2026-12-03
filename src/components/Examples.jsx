'use client'

import { useRef, useState, useSyncExternalStore } from 'react'
import Image from 'next/image'
import clsx from 'clsx'
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from '@headlessui/react'

import { Button } from '@/components/Button'
import { LineIcon } from '@/components/LineIcon'
import { SectionHeading, Wrap } from '@/components/SectionHeading'
import { muestras } from '@/config/muestras'
import { site } from '@/config/site'

// Colores de cada tono: filete de la tarjeta, etiqueta, texto de acento,
// sombra al pasar el cursor y fondo de los íconos del resumen.
const tonos = {
  violeta: {
    filete: 'bg-brand-violet',
    etiqueta: 'bg-violet-container text-on-violet-container',
    acento: 'text-violet',
    sombra: 'hover:shadow-[0_18px_40px_-12px_rgba(140,102,184,0.3)]',
    icono: 'bg-violet-container/45 text-violet',
  },
  cyan: {
    filete: 'bg-brand-cyan',
    etiqueta: 'bg-prism-cyan-container text-on-prism-cyan-container',
    acento: 'text-prism-cyan',
    sombra: 'hover:shadow-[0_18px_40px_-12px_rgba(74,184,232,0.3)]',
    icono: 'bg-prism-cyan-container/60 text-prism-cyan',
  },
  magenta: {
    filete: 'bg-brand-magenta',
    etiqueta: 'bg-brand-magenta/15 text-berry',
    acento: 'text-berry',
    sombra: 'hover:shadow-[0_18px_40px_-12px_rgba(232,74,152,0.3)]',
    icono: 'bg-brand-magenta/15 text-berry',
  },
  grafito: {
    filete: 'bg-primary',
    etiqueta: 'bg-primary text-white',
    acento: 'text-on-surface',
    sombra: 'hover:shadow-[0_18px_40px_-12px_rgba(36,35,38,0.3)]',
    icono: 'bg-outline-variant/40 text-on-surface',
  },
  ambar: {
    filete: 'bg-brand-amber',
    etiqueta: 'bg-prism-amber-container text-on-prism-amber-container',
    acento: 'text-prism-amber',
    sombra: 'hover:shadow-[0_18px_40px_-12px_rgba(236,142,74,0.3)]',
    icono: 'bg-prism-amber-container/65 text-prism-amber',
  },
}

// Un solo iframe a la vez: con dos (uno oculto) la invitación se cargaría
// dos veces y la música sonaría doble.
function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      let media = window.matchMedia(query)
      media.addEventListener('change', onChange)
      return () => media.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

function ArrowIcon({ className, direction = 'right' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={clsx(direction === 'left' && 'rotate-180', className)}
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

function CloseIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

function ExternalIcon(props) {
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
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  )
}

function SampleCard({ muestra, onOpen }) {
  let tono = tonos[muestra.tono]

  return (
    <button
      type="button"
      onClick={onOpen}
      className={clsx(
        'group flex flex-col justify-between overflow-hidden rounded-2xl border border-outline-variant bg-white text-left transition duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet',
        tono.sombra,
      )}
    >
      <div className="w-full">
        <div aria-hidden="true" className={clsx('h-1 w-full', tono.filete)} />
        <div className="flex flex-col gap-4 p-4">
          <div className="relative aspect-40/21 overflow-hidden rounded-xl bg-surface-low">
            <Image
              src={muestra.imagen}
              alt=""
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              placeholder="blur"
              unoptimized
            />
            <span
              className={clsx(
                'absolute top-2 left-2 rounded-full px-2.5 py-1 text-xs tracking-[0.08em] uppercase',
                tono.etiqueta,
              )}
            >
              {muestra.tipo}
            </span>
          </div>
          <div className="flex flex-col gap-1 px-1">
            <h3 className="text-xl text-on-surface">{muestra.titulo}</h3>
            <p className="font-mono text-xs tracking-[0.04em] text-on-surface-variant">
              {muestra.fecha ?? muestra.lugar}
            </p>
            <p className="mt-1 text-sm leading-[1.3rem] text-on-surface-variant">
              {muestra.descripcion}
            </p>
          </div>
        </div>
      </div>
      <div
        className={clsx(
          'flex w-full items-center justify-between gap-2 px-5 pt-1 pb-[18px]',
          tono.acento,
        )}
      >
        <span className="flex items-center gap-1.5 text-sm">
          Ver invitación
          <ArrowIcon className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5" />
        </span>
        <span className="font-mono text-xs text-on-surface-variant">
          {muestra.elementos.length} elementos
        </span>
      </div>
    </button>
  )
}

// Dirección del iframe: las invitaciones con guía arrancan su recorrido.
function urlVista(muestra) {
  return muestra.guia ? `${muestra.url}?guia=1` : muestra.url
}

function Summary({ muestra, activa, onIr }) {
  let tono = tonos[muestra.tono]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <p
          className={clsx(
            'font-mono text-[0.8125rem] font-medium tracking-[0.12em] uppercase',
            tono.acento,
          )}
        >
          {muestra.evento}
        </p>
        <p className="text-[0.9375rem] leading-6 text-on-surface-variant">
          {muestra.descripcion}
        </p>
      </div>

      <dl className="grid grid-cols-1 gap-3 rounded-xl border border-outline-variant/70 bg-white/70 p-4 text-sm">
        {muestra.fecha && (
          <div className="flex items-start gap-3">
            <dt className="sr-only">Fecha</dt>
            <LineIcon name="calendario" className="mt-0.5 h-4 w-4 text-on-surface-variant" />
            <dd className="text-on-surface">{muestra.fecha}</dd>
          </div>
        )}
        <div className="flex items-start gap-3">
          <dt className="sr-only">Lugar</dt>
          <LineIcon name="pin" className="mt-0.5 h-4 w-4 text-on-surface-variant" />
          <dd className="text-on-surface">{muestra.lugar}</dd>
        </div>
      </dl>

      <div>
        <h3 className="flex items-baseline justify-between gap-4 border-b border-outline-variant/70 pb-2 font-mono text-xs tracking-[0.08em] text-on-surface-variant uppercase">
          Lo que incluye
          <span className="tabular-nums">{muestra.elementos.length}</span>
        </h3>
        {muestra.guia && (
          <p className="pt-3 text-[0.8125rem] leading-5 text-on-surface-variant">
            Toque un elemento para verlo en la invitación.
          </p>
        )}
        <ul role="list" className="divide-y divide-outline-variant/50">
          {muestra.elementos.map((elemento) => {
            let contenido = (
              <>
                <span
                  className={clsx(
                    'flex h-8 w-8 flex-none items-center justify-center rounded-lg',
                    tono.icono,
                  )}
                >
                  <LineIcon name={elemento.icono} className="h-4 w-4" />
                </span>
                <span className="flex flex-1 flex-col pt-1">
                  <span className="text-sm leading-5 text-on-surface">
                    {elemento.titulo}
                  </span>
                  {elemento.detalle && (
                    <span className="text-[0.8125rem] leading-5 text-on-surface-variant">
                      {elemento.detalle}
                    </span>
                  )}
                </span>
              </>
            )

            return (
              <li key={elemento.titulo}>
                {muestra.guia && elemento.seccion ? (
                  <button
                    type="button"
                    onClick={() => onIr(elemento)}
                    aria-current={activa === elemento.titulo ? 'true' : undefined}
                    className={clsx(
                      'group -mx-2 flex w-[calc(100%+1rem)] items-start gap-3 rounded-lg px-2 py-2.5 text-left transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-violet',
                      activa === elemento.titulo && 'bg-white',
                    )}
                  >
                    {contenido}
                    <ArrowIcon
                      className={clsx(
                        'mt-2 h-4 w-4 flex-none transition',
                        activa === elemento.titulo
                          ? tono.acento
                          : 'text-outline-variant group-hover:translate-x-0.5 group-hover:text-on-surface-variant',
                      )}
                    />
                  </button>
                ) : (
                  <div className="flex items-start gap-3 py-2.5">{contenido}</div>
                )}
              </li>
            )
          })}
        </ul>
      </div>

      <div className="flex flex-col gap-2">
        <Button href={site.whatsapp} variant="pill">
          Quiero una así
        </Button>
        <Button
          href={muestra.url}
          target="_blank"
          rel="noopener"
          variant="pill"
          color="outline"
        >
          Abrir en otra pestaña
          <ExternalIcon className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

// La invitación real, cargada en un iframe. En pantallas grandes va dentro
// de un celular; en el teléfono ocupa toda el área disponible.
function LivePreview({ muestra, framed, iframeRef }) {
  let [cargada, setCargada] = useState(false)

  let iframe = (
    <>
      {!cargada && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-surface-low text-on-surface-variant">
          <span className="h-8 w-8 animate-spin rounded-full border-2 border-outline-variant border-t-violet" />
          <span className="text-sm">Cargando invitación…</span>
        </div>
      )}
      <iframe
        ref={iframeRef}
        src={urlVista(muestra)}
        title={`Invitación de ${muestra.titulo}`}
        onLoad={() => setCargada(true)}
        allow="autoplay; fullscreen; clipboard-write; geolocation"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
        className="h-full w-full border-0 bg-white"
      />
    </>
  )

  if (!framed) {
    return <div className="relative h-full w-full">{iframe}</div>
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[28rem] w-[28rem] rounded-full bg-linear-to-tr from-brand-cyan/30 via-brand-magenta/25 to-brand-amber/30 blur-3xl"
      />
      <div className="relative aspect-[390/844] h-full max-h-[844px] rounded-[44px] border-2 border-on-surface-variant/40 bg-primary p-2.5 shadow-[0_28px_64px_-16px_rgba(140,102,184,0.42)]">
        <div className="relative h-full w-full overflow-hidden rounded-[34px] bg-white">
          {iframe}
        </div>
      </div>
    </div>
  )
}

function SampleViewer({ index, onClose, onNavigate }) {
  let [tab, setTab] = useState('invitacion')
  let [activa, setActiva] = useState(null)
  let iframeRef = useRef(null)
  let esEscritorio = useMediaQuery('(min-width: 1024px)')
  let muestra = muestras[index]
  let tono = tonos[muestra.tono]
  let anterior = (index - 1 + muestras.length) % muestras.length
  let siguiente = (index + 1) % muestras.length

  function navegar(i) {
    setActiva(null)
    onNavigate(i)
  }

  // Cambia solo el ancla del iframe: la invitación no se recarga (la música
  // sigue) y su modo guía salta a esa sección. El navegador permite cambiar
  // la dirección de un iframe de otro dominio, aunque no leerla.
  function irA(elemento) {
    setActiva(elemento.titulo)
    let ventana = iframeRef.current?.contentWindow
    if (!ventana) return
    let destino = `${urlVista(muestra)}#${elemento.seccion}`
    if (esEscritorio) {
      ventana.location.replace(destino)
    } else {
      // En el teléfono primero se muestra la invitación: oculta, no tiene
      // medidas y el recorrido no sabría a dónde desplazarse.
      setTab('invitacion')
      setTimeout(() => ventana.location.replace(destino), 80)
    }
  }

  return (
    <Dialog open onClose={onClose} className="relative z-50 font-body">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-primary/50 backdrop-blur-sm transition duration-200 data-closed:opacity-0"
      />
      <div className="fixed inset-0 flex lg:p-6">
        <DialogPanel
          transition
          className="mx-auto flex h-full w-full max-w-7xl flex-col overflow-hidden bg-surface transition duration-200 data-closed:translate-y-4 data-closed:opacity-0 lg:rounded-3xl lg:shadow-2xl"
        >
          {/* Encabezado */}
          <div className="flex items-center justify-between gap-3 border-b border-outline-variant/70 px-4 py-3 lg:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <span
                className={clsx(
                  'flex-none rounded-full px-2.5 py-1 text-xs tracking-[0.08em] uppercase',
                  tono.etiqueta,
                )}
              >
                {muestra.tipo}
              </span>
              <DialogTitle className="truncate font-serif text-xl font-medium text-on-surface lg:text-2xl">
                {muestra.titulo}
              </DialogTitle>
            </div>
            <div className="flex flex-none items-center gap-1">
              <span className="mr-2 hidden font-mono text-xs text-on-surface-variant tabular-nums sm:inline">
                {index + 1} / {muestras.length}
              </span>
              <button
                type="button"
                onClick={() => navegar(anterior)}
                aria-label={`Anterior: ${muestras[anterior].titulo}`}
                className="flex h-11 w-11 items-center justify-center rounded-full text-on-surface hover:bg-surface-low focus-visible:outline-2 focus-visible:outline-violet"
              >
                <ArrowIcon direction="left" className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => navegar(siguiente)}
                aria-label={`Siguiente: ${muestras[siguiente].titulo}`}
                className="flex h-11 w-11 items-center justify-center rounded-full text-on-surface hover:bg-surface-low focus-visible:outline-2 focus-visible:outline-violet"
              >
                <ArrowIcon className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar"
                className="ml-1 flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant text-on-surface hover:bg-surface-low focus-visible:outline-2 focus-visible:outline-violet"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Pestañas: solo en pantallas chicas */}
          <div
            role="tablist"
            aria-label="Vista"
            className="grid grid-cols-2 gap-1 border-b border-outline-variant/70 p-2 lg:hidden"
          >
            {[
              ['invitacion', 'Invitación'],
              ['resumen', 'Resumen'],
            ].map(([valor, label]) => (
              <button
                key={valor}
                type="button"
                role="tab"
                aria-selected={tab === valor}
                onClick={() => setTab(valor)}
                className={clsx(
                  'min-h-11 rounded-full text-sm transition-colors',
                  tab === valor
                    ? 'bg-primary text-white'
                    : 'text-on-surface-variant hover:bg-surface-low',
                )}
              >
                {label}
                {valor === 'resumen' && (
                  <span className="ml-1.5 font-mono text-xs opacity-70">
                    {muestra.elementos.length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Cuerpo */}
          <div className="flex min-h-0 flex-1">
            <aside
              className={clsx(
                'min-h-0 w-full overflow-y-auto px-5 py-6 lg:block lg:w-[400px] lg:flex-none lg:border-r lg:border-outline-variant/70 lg:px-6',
                tab === 'resumen' ? 'block' : 'hidden',
              )}
            >
              <Summary muestra={muestra} activa={activa} onIr={irA} />
            </aside>
            <div
              className={clsx(
                'min-h-0 flex-1 bg-surface-low lg:block lg:p-8',
                tab === 'invitacion' ? 'block' : 'hidden',
              )}
            >
              <LivePreview
                key={muestra.slug}
                muestra={muestra}
                framed={esEscritorio}
                iframeRef={iframeRef}
              />
            </div>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  )
}

export function Examples() {
  let [abierta, setAbierta] = useState(null)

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
              Invitaciones reales con{' '}
              <em className="font-normal text-violet italic">diseños únicos</em>
            </>
          }
        >
          Son las mismas que recibieron los invitados. Ábralas para recorrerlas
          y ver todo lo que incluye cada una.
        </SectionHeading>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {muestras.map((muestra, index) => (
            <SampleCard
              key={muestra.slug}
              muestra={muestra}
              onOpen={() => setAbierta(index)}
            />
          ))}
        </div>
      </Wrap>

      {abierta !== null && (
        <SampleViewer
          index={abierta}
          onClose={() => setAbierta(null)}
          onNavigate={setAbierta}
        />
      )}
    </section>
  )
}
