'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import clsx from 'clsx'

import { Button } from '@/components/Button'
import { Logo } from '@/components/Logo'
import { PrismBar } from '@/components/SectionHeading'
import { creador, inicio, opcionales } from '@/config/creador'
import {
  comprobarPersona,
  guardarAcceso,
  leerAcceso,
  olvidarAcceso,
  pedir,
} from '@/lib/creador'

/** Los datos que se ven en el preliminar, para saber si cambió. */
const loVisible = ({ saltadas, ...datos } = {}) => JSON.stringify(datos)

// Sección del preliminar donde se ve cada dato, en el orden de la página. Lo que
// no está aquí (nombre, colores) se ve desde la portada.
const SECCIONES = {
  fecha: 'fecha',
  hora: 'fecha',
  mensaje: 'mensaje',
  familia: 'familia',
  lugares: 'lugares',
  itinerario: 'itinerario',
  vestimenta: 'vestimenta',
  telefono: 'rsvp',
}

/** La primera sección que cambió, o null para quedarse en la portada. */
function seccionCambiada(antes = {}, datos) {
  const cambio = (campo) =>
    datos[campo] !== undefined &&
    JSON.stringify(antes[campo]) !== JSON.stringify(datos[campo])
  if (['nombre', 'colores'].some(cambio)) return null
  return SECCIONES[Object.keys(SECCIONES).find(cambio)] ?? null
}

/**
 * En iOS el teclado tapa la página en vez de encogerla: se le da a `ref` el alto
 * que de verdad se ve, para que la caja de texto quede arriba del teclado.
 */
function useAltoVisible(ref) {
  useEffect(() => {
    const vista = window.visualViewport
    if (!vista) return
    const ajustar = () => {
      // Con zoom, el alto visible cambia por otra razón.
      if (vista.scale > 1.01) return
      ref.current?.style.setProperty('height', `${vista.height}px`)
      window.scrollTo(0, 0)
    }
    vista.addEventListener('resize', ajustar)
    return () => vista.removeEventListener('resize', ajustar)
  }, [ref])
}

export function Creador() {
  const pagina = useRef(null)
  const casilla = useRef(null)
  const [fase, setFase] = useState('cargando') // cargando | chat | sin_abrir
  const [acceso, setAcceso] = useState(null)
  const [borrador, setBorrador] = useState(null)
  // Cada cambio visible es una versión nueva del preliminar.
  const [vista, setVista] = useState({ version: 0, seccion: null })
  const [pendiente, setPendiente] = useState(null) // { mensaje, cambios }
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState(null)
  const [aviso, setAviso] = useState(null)
  const [pestana, setPestana] = useState('chat')
  const [novedad, setNovedad] = useState(false)
  useAltoVisible(pagina)

  function recibir(nuevo, anterior) {
    setBorrador(nuevo)
    if (loVisible(nuevo.datos) !== loVisible(anterior?.datos)) {
      setVista(({ version }) => ({
        version: version + 1,
        seccion: anterior && seccionCambiada(anterior.datos, nuevo.datos),
      }))
      if (anterior && nuevo.preliminar) setNovedad(true)
    }
  }

  function empezarDeNuevo(texto = null) {
    olvidarAcceso()
    setAcceso(null)
    setBorrador(null)
    setVista({ version: 0, seccion: null })
    setPendiente(null)
    setError(null)
    setNovedad(false)
    setPestana('chat')
    setAviso(texto)
    setFase('chat')
  }

  async function abrir() {
    const guardado = leerAcceso()
    if (!guardado) return setFase('chat')
    try {
      const nuevo = await pedir(`/v1/borradores/${guardado.id}`, guardado)
      setAcceso(guardado)
      recibir(nuevo)
      setFase('chat')
    } catch (err) {
      if (err.codigo === 'no_existe' || err.codigo === 'sin_acceso') {
        empezarDeNuevo(
          'La invitación que tenías ya no está disponible. Puedes empezar otra.',
        )
      } else {
        setError(err.message)
        setFase('sin_abrir')
      }
    }
  }

  useEffect(() => {
    // En un microtask: el servidor pinta "cargando" y aquí se lee el dispositivo.
    Promise.resolve().then(abrir)
    // Pegar otro enlace de edición en esta pestaña no recarga la página.
    const recargar = () => window.location.reload()
    window.addEventListener('hashchange', recargar)
    return () => window.removeEventListener('hashchange', recargar)
    // Sólo al abrir la página.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function enviar(mensaje, cambios) {
    if (enviando) return
    setPendiente({ mensaje, cambios })
    setError(null)
    setAviso(null)
    setEnviando(true)
    let quien = acceso
    let anterior = borrador
    try {
      // La invitación se crea con el primer mensaje, no al abrir la página.
      if (!quien) {
        const turnstile = await comprobarPersona(casilla.current)
        const { token, ...nuevo } = await pedir('/v1/borradores', {
          metodo: 'POST',
          cuerpo: { turnstile },
        })
        quien = { id: nuevo.id, token }
        anterior = nuevo
        guardarAcceso(quien)
        setAcceso(quien)
        setBorrador(nuevo)
      }
      const nuevo = await pedir(`/v1/borradores/${quien.id}/mensajes`, {
        metodo: 'POST',
        token: quien.token,
        cuerpo: { mensaje, cambios },
      })
      recibir(nuevo, anterior)
      setPendiente(null)
    } catch (err) {
      if (err.codigo === 'no_existe') {
        empezarDeNuevo(
          'Esta invitación ya no está disponible. Puedes empezar otra.',
        )
      } else if (err.codigo === 'solicitado') {
        // Se mandó desde otra pestaña.
        setPendiente(null)
        await abrir()
      } else {
        setError(err.message)
      }
    } finally {
      setEnviando(false)
    }
  }

  function verPestana(cual) {
    setPestana(cual)
    if (cual === 'invitacion') setNovedad(false)
  }

  return (
    <div
      ref={pagina}
      className="flex h-dvh flex-col overflow-hidden bg-surface font-body text-on-surface"
    >
      <Encabezado
        conInvitacion={Boolean(borrador)}
        alEmpezarDeNuevo={() => empezarDeNuevo()}
        ocupado={enviando}
      />

      <div
        role="group"
        aria-label="Qué ver"
        className="flex flex-none gap-1 border-b border-outline-variant/60 px-4 py-2 lg:hidden"
      >
        {[
          ['chat', 'Chat'],
          ['invitacion', 'Mi invitación'],
        ].map(([id, texto]) => (
          <button
            key={id}
            type="button"
            aria-pressed={pestana === id}
            onClick={() => verPestana(id)}
            className={clsx(
              'inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full text-sm whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-violet',
              pestana === id
                ? 'bg-primary text-white'
                : 'text-on-surface-variant hover:bg-surface-low',
            )}
          >
            {texto}
            {id === 'invitacion' && novedad && pestana === 'chat' && (
              <span className="rounded-full bg-violet-container px-2 text-xs text-on-violet-container">
                Nuevo
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Las dos partes siguen montadas: cambiar de pestaña no recarga nada. */}
      <main className="relative min-h-0 flex-1 lg:mx-auto lg:grid lg:w-full lg:max-w-6xl lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-10 lg:px-6">
        <h1 className="sr-only">Crea tu invitación digital</h1>
        <section
          aria-label="Chat"
          className={clsx(
            'absolute inset-0 flex min-h-0 flex-col lg:visible lg:static',
            pestana !== 'chat' && 'invisible',
          )}
        >
          {fase === 'sin_abrir' ? (
            <div className="m-auto flex max-w-sm flex-col items-center gap-4 p-6 text-center">
              <p>{error}</p>
              <Button
                variant="pill"
                onClick={() => {
                  setError(null)
                  setFase('cargando')
                  abrir()
                }}
              >
                Volver a intentar
              </Button>
            </div>
          ) : (
            <Chat
              cargando={fase === 'cargando'}
              borrador={borrador}
              pendiente={pendiente}
              enviando={enviando}
              error={error}
              aviso={aviso}
              casilla={casilla}
              alEnviar={enviar}
            />
          )}
        </section>
        <section
          aria-label="Mi invitación"
          className={clsx(
            'absolute inset-0 flex min-h-0 flex-col lg:visible lg:static lg:py-6',
            pestana !== 'invitacion' && 'invisible',
          )}
        >
          <Preliminar borrador={borrador} vista={vista} />
        </section>
      </main>
    </div>
  )
}

function Encabezado({ conInvitacion, alEmpezarDeNuevo, ocupado }) {
  const [seguro, setSeguro] = useState(false)
  const enlace =
    'min-h-11 rounded-md px-2 text-sm text-on-surface-variant underline-offset-4 hover:text-violet hover:underline focus-visible:outline-2 focus-visible:outline-violet disabled:opacity-50'

  return (
    <header className="flex-none border-b border-outline-variant/60">
      <PrismBar />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 lg:px-6">
        <Link
          href="/"
          aria-label="Inicio"
          // En el teléfono no caben el logo y la pregunta.
          className={clsx(
            seguro && conInvitacion && 'max-sm:hidden',
            'rounded-md focus-visible:outline-2 focus-visible:outline-violet',
          )}
        >
          <Logo />
        </Link>
        {conInvitacion && !seguro && (
          <button
            type="button"
            disabled={ocupado}
            className={enlace}
            onClick={() => setSeguro(true)}
          >
            Empezar otra
          </button>
        )}
        {conInvitacion && seguro && (
          <div className="flex items-center text-sm max-sm:w-full">
            <span className="mr-auto pr-2">Ya no podrás editar ésta.</span>
            <button
              type="button"
              disabled={ocupado}
              className={clsx(enlace, 'flex-none text-violet')}
              onClick={() => {
                setSeguro(false)
                alEmpezarDeNuevo()
              }}
            >
              Dejar ésta
            </button>
            <button
              type="button"
              className={enlace}
              onClick={() => setSeguro(false)}
            >
              Cancelar
            </button>
          </div>
        )}
      </div>
    </header>
  )
}

function Burbuja({ de, children }) {
  return (
    <p
      className={clsx(
        'max-w-[85%] rounded-2xl px-4 py-2.5 text-base break-words whitespace-pre-line',
        de === 'cliente'
          ? 'self-end rounded-br-sm bg-primary text-white'
          : 'self-start rounded-bl-sm border border-outline-variant/60 bg-white',
      )}
    >
      <span className="sr-only">{de === 'cliente' ? 'Tú: ' : ''}</span>
      {children}
    </p>
  )
}

function Opcion(props) {
  return (
    <button
      type="button"
      className="inline-flex min-h-11 items-center rounded-full border border-violet/40 bg-white px-4 text-sm text-violet transition-colors hover:bg-violet-container/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
      {...props}
    />
  )
}

function Chat({
  cargando,
  borrador,
  pendiente,
  enviando,
  error,
  aviso,
  casilla,
  alEnviar,
}) {
  const [texto, setTexto] = useState('')
  const lista = useRef(null)
  const caja = useRef(null)
  const chat = borrador?.chat ?? []
  const cerrado = Boolean(borrador && !borrador.puedeEditar)
  const siguiente = borrador ? borrador.siguiente : inicio
  const opciones = siguiente?.opciones ?? []
  const sePuedeSaltar = siguiente?.campo && !siguiente.obligatoria

  // Siempre a la vista lo último.
  useEffect(() => {
    lista.current?.scrollTo({ top: lista.current.scrollHeight })
  }, [chat.length, pendiente, error, cargando])

  // La caja crece con el texto, hasta cinco renglones.
  useEffect(() => {
    caja.current.style.height = 'auto'
    caja.current.style.height = `${Math.min(caja.current.scrollHeight + 2, 146)}px`
  }, [texto])

  function mandar(evento) {
    evento.preventDefault()
    const mensaje = texto.trim()
    if (!mensaje || enviando || cargando) return
    setTexto('')
    alEnviar(mensaje)
  }

  /** Deja preguntas para después, además de las que ya se saltaron. */
  const saltar = (mensaje, campos) =>
    alEnviar(mensaje, {
      saltadas: [...(borrador.datos.saltadas ?? []), ...campos],
    })

  return (
    <>
      <div
        ref={lista}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
      >
        <div className="mx-auto flex min-h-full max-w-2xl flex-col justify-end gap-3 p-4 lg:max-w-none lg:px-1 lg:py-6">
          {borrador?.solicitado && borrador.puedeEditar && (
            <p className="rounded-xl bg-prism-amber-container px-4 py-3 text-sm text-on-prism-amber-container">
              Edición del equipo · solicitud {borrador.folio}. El cliente ve los
              cambios en su mismo enlace.
            </p>
          )}
          {aviso && (
            <p role="status" className="text-sm text-on-surface-variant">
              {aviso}
            </p>
          )}
          <div role="log" aria-label="Conversación" className="contents">
            {cargando ? (
              <p className="text-sm text-on-surface-variant">
                Abriendo tu invitación…
              </p>
            ) : (
              <Burbuja de="sistema">{inicio.texto}</Burbuja>
            )}
            {chat.map((m, i) => (
              <Burbuja key={i} de={m.de}>
                {m.texto}
              </Burbuja>
            ))}
            {pendiente && <Burbuja de="cliente">{pendiente.mensaje}</Burbuja>}
            {enviando && (
              <p className="self-start px-1 text-sm text-on-surface-variant motion-safe:animate-pulse">
                Escribiendo…
              </p>
            )}
          </div>
          {/* Aquí sale la casilla de Turnstile, si hace falta. */}
          <div ref={casilla} className="empty:hidden" />
          {error && pendiente && !enviando && (
            <div
              role="alert"
              className="flex flex-col items-end gap-2 text-right text-sm text-berry"
            >
              <p>{error}</p>
              <Opcion
                onClick={() => alEnviar(pendiente.mensaje, pendiente.cambios)}
              >
                Reintentar
              </Opcion>
            </div>
          )}
          {!cargando && !pendiente && !cerrado && (
            <div className="flex flex-wrap gap-2 empty:hidden">
              {opciones.map((o) => (
                <Opcion
                  key={o.valor}
                  onClick={() => alEnviar(o.texto, { tipo: o.valor })}
                >
                  {o.texto}
                </Opcion>
              ))}
              {sePuedeSaltar && (
                <>
                  <Opcion onClick={() => saltar('Saltar', [siguiente.campo])}>
                    Saltar
                  </Opcion>
                  <Opcion onClick={() => saltar('Con eso basta', opcionales)}>
                    Con eso basta
                  </Opcion>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {cerrado ? (
        <p className="flex-none border-t border-outline-variant/60 bg-surface-low p-4 text-center text-sm">
          Ya enviaste tu solicitud. Tu folio es{' '}
          <strong className="font-mono text-base">{borrador.folio}</strong>.
          Nuestro equipo te escribe por WhatsApp; ahí puedes pedir cambios.
        </p>
      ) : (
        <form
          onSubmit={mandar}
          className="mx-auto flex w-full max-w-2xl flex-none items-end gap-2 border-t border-outline-variant/60 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:max-w-none lg:px-1"
        >
          <label htmlFor="mensaje" className="sr-only">
            Tu mensaje
          </label>
          <textarea
            ref={caja}
            id="mensaje"
            rows={1}
            maxLength={1500}
            enterKeyHint="send"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            onKeyDown={(e) => {
              if (
                e.key === 'Enter' &&
                !e.shiftKey &&
                !e.nativeEvent.isComposing
              )
                mandar(e)
            }}
            placeholder={
              borrador ? 'Escribe tu respuesta' : 'Ej. Los XV de mi hija Ana'
            }
            className="min-h-12 flex-1 resize-none rounded-3xl border-outline-variant bg-white px-4 py-2.5 text-base placeholder:text-on-surface-variant/80 focus:border-violet focus:ring-violet"
          />
          <button
            type="submit"
            aria-label="Enviar"
            disabled={!texto.trim() || enviando || cargando}
            className="grid size-12 flex-none place-content-center rounded-full bg-primary text-white transition-colors hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet disabled:opacity-40"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="size-5"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </button>
        </form>
      )}
    </>
  )
}

function Preliminar({ borrador, vista }) {
  const { version } = vista
  const [visible, setVisible] = useState(vista)
  const [copiado, setCopiado] = useState(false)
  const ruta = borrador?.preliminar
  const enlace = ruta && creador.api + ruta

  async function compartir() {
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Mi invitación', url: enlace })
      } else {
        await navigator.clipboard.writeText(enlace)
        setCopiado(true)
        setTimeout(() => setCopiado(false), 2500)
      }
    } catch {
      // Cerró el menú de compartir.
    }
  }

  return (
    <>
      <div className="relative min-h-0 flex-1 overflow-hidden bg-surface-low lg:mx-auto lg:max-h-[800px] lg:w-full lg:rounded-[40px] lg:border-8 lg:border-primary lg:shadow-[0_28px_64px_-16px_rgba(140,102,184,0.42)]">
        {ruta ? (
          // La nueva carga detrás de la anterior y la sustituye ya lista, para
          // que no parpadee con cada cambio.
          [visible, vista]
            .filter(
              (v, i) =>
                v.version > 0 &&
                v.version <= version &&
                (i === 1 || v.version !== version),
            )
            .map((v) => (
              <iframe
                key={`${ruta}:${v.version}`}
                src={`${enlace}?v=${v.version}${v.seccion ? `&ver=${v.seccion}` : ''}`}
                title="Vista previa de tu invitación"
                onLoad={() => setVisible(v)}
                className={clsx(
                  'absolute inset-0 size-full transition-opacity duration-300',
                  v.version !== visible.version && 'opacity-0',
                )}
              />
            ))
        ) : (
          <div className="grid h-full place-content-center gap-2 p-8 text-center">
            <p className="font-serif text-2xl font-semibold">
              {borrador?.datos.tipo
                ? 'El equipo te enseña el diseño'
                : 'Aquí verás tu invitación'}
            </p>
            <p className="mx-auto max-w-xs text-base text-on-surface-variant">
              {borrador?.datos.tipo
                ? 'Para este evento todavía no hay vista previa. Termina tus datos en el chat y te mandamos la propuesta por WhatsApp.'
                : 'Se va llenando con lo que nos cuentes en el chat.'}
            </p>
          </div>
        )}
      </div>
      {ruta && (
        <div className="flex flex-none items-center justify-center p-3 lg:pb-0">
          <Button
            type="button"
            variant="pill"
            color="outline"
            onClick={compartir}
          >
            {copiado ? 'Enlace copiado' : 'Compartir vista previa'}
          </Button>
        </div>
      )}
    </>
  )
}
