'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import clsx from 'clsx'

import { Button } from '@/components/Button'
import { Ejemplos } from '@/components/CreadorEjemplos'
import { Formulario } from '@/components/CreadorFormulario'
import { AvisoCorto } from '@/components/CreadorPrivacidad'
import { Resumen } from '@/components/CreadorResumen'
import { Solicitud, SolicitudEnviada } from '@/components/CreadorSolicitud'
import { Logo } from '@/components/Logo'
import { PrismBar } from '@/components/SectionHeading'
import { creador, inicio, maxEjemplos, opcionales } from '@/config/creador'
import {
  comprobarPersona,
  guardarAcceso,
  leerAcceso,
  olvidarAcceso,
  pedir,
  prepararImagen,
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

const NO_CABE = ['lleno', 'muy_grande', 'tipo_no_valido', 'imagen_ilegible']

export function Creador() {
  const pagina = useRef(null)
  const casilla = useRef(null)
  const [fase, setFase] = useState('cargando') // cargando | chat | sin_abrir
  const [acceso, setAcceso] = useState(null)
  const [borrador, setBorrador] = useState(null)
  // Cada cambio visible es una versión nueva del preliminar.
  const [vista, setVista] = useState({ version: 0, seccion: null })
  const [pendiente, setPendiente] = useState(null) // { mensaje, cambios } o { mensaje, imagenes }
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState(null)
  const [aviso, setAviso] = useState(null)
  // Lo que se abre en lugar del chat: null | 'formulario' | 'solicitud'
  const [panel, setPanel] = useState(null)
  const [total, setTotal] = useState(null)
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
    setPanel(null)
    setTotal(null)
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
        setError(err)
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

  /** El acceso y los datos actuales. La invitación se crea al mandar algo, no al abrir la página. */
  async function asegurar() {
    if (acceso) return { quien: acceso, anterior: borrador }
    const turnstile = await comprobarPersona(casilla.current)
    const { token, ...nuevo } = await pedir('/v1/borradores', {
      metodo: 'POST',
      cuerpo: { turnstile },
    })
    const quien = { id: nuevo.id, token }
    guardarAcceso(quien)
    setAcceso(quien)
    setBorrador(nuevo)
    return { quien, anterior: nuevo }
  }

  /** Lo que cambia toda la página. Devuelve false si el error no era de ésos. */
  async function atenderError(err) {
    if (err.codigo === 'no_existe') {
      empezarDeNuevo(
        'Esta invitación ya no está disponible. Puedes empezar otra.',
      )
      return true
    }
    if (err.codigo === 'solicitado') {
      // Se mandó desde otra pestaña.
      setPendiente(null)
      setPanel(null)
      await abrir()
      return true
    }
    return false
  }

  const mandar = (quien, cuerpo) =>
    pedir(`/v1/borradores/${quien.id}/mensajes`, {
      metodo: 'POST',
      token: quien.token,
      cuerpo,
    })

  async function enviar(mensaje, cambios) {
    if (enviando) return
    setPendiente({ mensaje, cambios })
    setError(null)
    setAviso(null)
    setEnviando(true)
    try {
      const { quien, anterior } = await asegurar()
      recibir(await mandar(quien, { mensaje, cambios }), anterior)
      setPendiente(null)
    } catch (err) {
      if (!(await atenderError(err))) setError(err)
    } finally {
      setEnviando(false)
    }
  }

  /** Manda imágenes de ejemplo, una por una. */
  async function enviarImagenes(imagenes) {
    if (enviando || !imagenes.length) return
    let faltan = imagenes
    setError(null)
    setAviso(null)
    setEnviando(true)
    try {
      while (faltan.length) {
        // Si se corta a la mitad, "Reintentar" sigue con las que faltan.
        setPendiente({ mensaje: 'Imagen de ejemplo', imagenes: faltan })
        const imagen = await prepararImagen(faltan[0])
        const { quien, anterior } = await asegurar()
        const nuevo = await pedir(`/v1/borradores/${quien.id}/ejemplos`, {
          metodo: 'POST',
          token: quien.token,
          imagen,
        })
        recibir(nuevo, anterior)
        faltan = faltan.slice(1)
      }
      setPendiente(null)
    } catch (err) {
      if (await atenderError(err)) return
      if (NO_CABE.includes(err.codigo)) {
        // Reintentar no la arregla: se explica y el chat sigue.
        setPendiente(null)
        setAviso(err.message)
      } else {
        setError(err)
      }
    } finally {
      setEnviando(false)
    }
  }

  async function quitarImagen(nombre) {
    setEnviando(true)
    setAviso(null)
    try {
      const nuevo = await pedir(
        `/v1/borradores/${acceso.id}/ejemplos/${nombre}`,
        { metodo: 'DELETE', token: acceso.token },
      )
      setBorrador(nuevo)
    } catch (err) {
      if (!(await atenderError(err))) setAviso(err.message)
    } finally {
      setEnviando(false)
    }
  }

  /** Guarda el formulario. Devuelve los errores por campo, o null. */
  async function guardarFormulario(cambios) {
    setEnviando(true)
    try {
      const { quien, anterior } = await asegurar()
      const guardado = await pedir(`/v1/borradores/${quien.id}`, {
        metodo: 'PATCH',
        token: quien.token,
        cuerpo: cambios,
      })
      recibir(guardado, anterior)
      setPanel(null)
      setPendiente(null)
      setError(null)
      setAviso(null)
      // Ya está guardado. Esto sólo hace que el chat siga con lo que falte; sin
      // cambios que entender, no usa la IA.
      const mensaje = 'Llené el formulario'
      try {
        recibir(await mandar(quien, { mensaje, cambios: {} }), guardado)
      } catch (err) {
        if (!(await atenderError(err))) {
          setPendiente({ mensaje, cambios: {} })
          setError(err)
        }
      }
      return null
    } catch (err) {
      if (await atenderError(err)) return null
      return err.errores ?? { general: err.message }
    } finally {
      setEnviando(false)
    }
  }

  /** Manda la solicitud al equipo. Devuelve los errores por campo, o null. */
  async function solicitar(contacto) {
    setEnviando(true)
    try {
      const turnstile = await comprobarPersona(casilla.current)
      const enviada = await pedir(`/v1/borradores/${acceso.id}/solicitud`, {
        metodo: 'POST',
        token: acceso.token,
        cuerpo: { ...contacto, turnstile },
      })
      // Lo que contestaría el Worker al volver a abrirla.
      setBorrador({
        ...borrador,
        folio: enviada.folio,
        solicitado: true,
        puedeEditar: false,
      })
      setTotal(enviada.total)
      setPanel(null)
      return null
    } catch (err) {
      if (await atenderError(err)) return null
      // Los datos cambiaron en otra pestaña: hay que volver a ver el resumen.
      if (err.codigo === 'ocupado' || err.codigo === 'faltan_datos') {
        setPanel(null)
        await abrir()
        setAviso('Tus datos cambiaron. Revísalos antes de enviar.')
        return null
      }
      return err.errores ?? { general: err.message }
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
        folio={borrador?.folio}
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
              <p>{error?.message}</p>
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
            <>
              {panel === 'formulario' && (
                <Formulario
                  datos={borrador?.datos}
                  guardando={enviando}
                  alGuardar={guardarFormulario}
                  alCancelar={() => setPanel(null)}
                />
              )}
              {panel === 'solicitud' && (
                <Solicitud
                  enviando={enviando}
                  alSolicitar={solicitar}
                  alVolver={() => setPanel(null)}
                />
              )}
              {/* Oculto y no desmontado: conserva lo que se estaba escribiendo. */}
              <div
                className={clsx(
                  'min-h-0 flex-1 flex-col',
                  panel ? 'hidden' : 'flex',
                )}
              >
                <Chat
                  cargando={fase === 'cargando'}
                  oculto={Boolean(panel)}
                  borrador={borrador}
                  pendiente={pendiente}
                  enviando={enviando}
                  error={error}
                  aviso={aviso}
                  acceso={acceso}
                  alEnviar={enviar}
                  alMandarImagenes={enviarImagenes}
                  alQuitarImagen={quitarImagen}
                  alLlenar={() => setPanel('formulario')}
                  alSolicitar={() => setPanel('solicitud')}
                  total={total}
                />
              </div>
              {/* Aquí sale la casilla de Turnstile, si hace falta. */}
              <div
                ref={casilla}
                className="flex flex-none justify-center empty:hidden"
              />
            </>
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

function Encabezado({ conInvitacion, folio, alEmpezarDeNuevo, ocupado }) {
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
            <span className="mr-auto pr-2">
              {folio
                ? `Guarda tu folio: ${folio}`
                : 'Ya no podrás editar ésta.'}
            </span>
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

/** A la derecha, lo de quien está viendo; el equipo se identifica ante el cliente. */
function Burbuja({ de, soyEquipo = false, children }) {
  const mia = de === (soyEquipo ? 'equipo' : 'cliente')
  const autor = { cliente: 'Cliente', equipo: 'Nuestro equipo' }[de]
  return (
    <p
      className={clsx(
        'max-w-[85%] rounded-2xl px-4 py-2.5 text-base break-words whitespace-pre-line',
        mia
          ? 'self-end rounded-br-sm bg-primary text-white'
          : 'self-start rounded-bl-sm border border-outline-variant/60 bg-white',
      )}
    >
      {mia && <span className="sr-only">Tú: </span>}
      {!mia && autor && (
        <span className="block text-xs text-on-surface-variant">{autor}</span>
      )}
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

// Límites de uso: volver a mandarlo no sirve, sólo queda el formulario.
const SIN_REINTENTO = ['limite_ia', 'limite_mensajes', 'limite_ip']

function Chat({
  cargando,
  oculto,
  borrador,
  pendiente,
  enviando,
  error,
  aviso,
  acceso,
  alEnviar,
  alMandarImagenes,
  alQuitarImagen,
  alLlenar,
  alSolicitar,
  total,
}) {
  const [texto, setTexto] = useState('')
  const lista = useRef(null)
  const caja = useRef(null)
  const selector = useRef(null)
  const chat = borrador?.chat ?? []
  const cerrado = Boolean(borrador && !borrador.puedeEditar)
  // Ya solicitada, sólo el equipo la puede cambiar.
  const soyEquipo = Boolean(borrador?.solicitado && borrador.puedeEditar)
  const ejemplos = borrador?.ejemplos ?? []
  const siguiente = borrador ? borrador.siguiente : inicio
  const opciones = siguiente?.opciones ?? []
  const sePuedeSaltar = siguiente?.campo && !siguiente.obligatoria

  // Siempre a la vista lo último.
  useEffect(() => {
    lista.current?.scrollTo({ top: lista.current.scrollHeight })
  }, [chat.length, pendiente, error, aviso, cargando, oculto, cerrado])

  // La caja crece con el texto, hasta cinco renglones.
  useEffect(() => {
    if (!caja.current) return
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
          {soyEquipo && (
            <p className="rounded-xl bg-prism-amber-container px-4 py-3 text-sm text-on-prism-amber-container">
              Edición del equipo · solicitud {borrador.folio}. El cliente ve los
              cambios en su mismo enlace.
            </p>
          )}
          {!cargando && !chat.length && <AvisoCorto />}
          <div role="log" aria-label="Conversación" className="contents">
            {cargando ? (
              <p className="text-sm text-on-surface-variant">
                Abriendo tu invitación…
              </p>
            ) : (
              <Burbuja de="sistema">{inicio.texto}</Burbuja>
            )}
            {chat.map((m, i) => (
              <Burbuja key={i} de={m.de} soyEquipo={soyEquipo}>
                {m.texto}
              </Burbuja>
            ))}
            {pendiente && <Burbuja de="cliente">{pendiente.mensaje}</Burbuja>}
            {enviando && pendiente && (
              <p className="self-start px-1 text-sm text-on-surface-variant motion-safe:animate-pulse">
                {pendiente?.imagenes ? 'Mandando tu imagen…' : 'Escribiendo…'}
              </p>
            )}
          </div>
          {aviso && (
            <p role="status" className="text-sm text-on-surface-variant">
              {aviso}
            </p>
          )}
          {error && pendiente && !enviando && (
            <div
              role="alert"
              className="flex flex-col items-end gap-2 text-right text-sm text-berry"
            >
              <p>{error.message}</p>
              <div className="flex flex-wrap justify-end gap-2">
                {!SIN_REINTENTO.includes(error.codigo) && (
                  <Opcion
                    onClick={() =>
                      pendiente.imagenes
                        ? alMandarImagenes(pendiente.imagenes)
                        : alEnviar(pendiente.mensaje, pendiente.cambios)
                    }
                  >
                    Reintentar
                  </Opcion>
                )}
                {/* Sin poder crear la invitación, el formulario tampoco sirve. */}
                {error.codigo !== 'limite_ip' && !pendiente.imagenes && (
                  <Opcion onClick={alLlenar}>Llenar el formulario</Opcion>
                )}
              </div>
            </div>
          )}
          {borrador && !borrador.siguiente && !pendiente && (
            <Resumen
              datos={borrador.datos}
              alCorregir={cerrado ? null : alLlenar}
              // El equipo también corrige, pero ya no hay nada que enviar.
              alSeguir={borrador.solicitado ? null : alSolicitar}
            />
          )}
          {cerrado && <SolicitudEnviada folio={borrador.folio} total={total} />}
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
          {!cargando && !chat.length && !pendiente && (
            <button
              type="button"
              onClick={alLlenar}
              className="min-h-11 self-start rounded-md text-sm text-on-surface-variant underline underline-offset-4 hover:text-violet focus-visible:outline-2 focus-visible:outline-violet"
            >
              Prefiero llenar un formulario
            </button>
          )}
        </div>
      </div>

      {ejemplos.length > 0 && (
        <div className="mx-auto w-full max-w-2xl flex-none border-t border-outline-variant/60 px-4 pt-3 pb-2 lg:max-w-none lg:px-1">
          <Ejemplos
            acceso={acceso}
            nombres={ejemplos}
            ocupado={enviando}
            alQuitar={cerrado ? null : alQuitarImagen}
          />
        </div>
      )}
      {!cerrado && (
        <form
          onSubmit={mandar}
          className="mx-auto flex w-full max-w-2xl flex-none items-end gap-2 border-t border-outline-variant/60 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:max-w-none lg:px-1"
        >
          {ejemplos.length < maxEjemplos && (
            <>
              <input
                ref={selector}
                type="file"
                accept="image/*"
                multiple
                hidden
                onChange={(e) => {
                  const elegidas = [...e.target.files]
                  // Vacío, para poder elegir la misma otra vez.
                  e.target.value = ''
                  alMandarImagenes(elegidas)
                }}
              />
              <button
                type="button"
                aria-label="Mandar una imagen de ejemplo"
                title="Mandar una imagen de ejemplo"
                disabled={enviando || cargando || Boolean(pendiente)}
                onClick={() => selector.current.click()}
                className="grid size-12 flex-none place-content-center rounded-full border border-outline-variant bg-white text-violet transition-colors hover:bg-violet-container/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet disabled:opacity-40"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="size-5"
                >
                  <rect x="3" y="4" width="18" height="16" rx="3" />
                  <circle cx="8.5" cy="9.5" r="1.5" />
                  <path d="m4 18 5-5 3.5 3.5L16 13l4.5 4.5" />
                </svg>
              </button>
            </>
          )}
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
