import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import clsx from 'clsx'

import { Button } from '@/components/Button'
import { AvisoCorto } from '@/components/CreadorPrivacidad'
import { inicio } from '@/config/creador'

const MAX_LUGARES = 3

const cajaClases =
  'mt-1 block w-full rounded-xl border-outline-variant bg-white px-3 py-2.5 text-base focus:border-violet focus:ring-violet aria-invalid:border-berry'

/** Etiqueta, control y su error. `children` recibe lo que lleva el control. */
export function Campo({ id, etiqueta, ayuda, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm">
        {etiqueta}
      </label>
      {children({
        id,
        className: cajaClases,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': error || ayuda ? `${id}-nota` : undefined,
      })}
      {(error || ayuda) && (
        <p
          id={`${id}-nota`}
          className={clsx(
            'mt-1 text-sm',
            error ? 'text-berry' : 'text-on-surface-variant',
          )}
        >
          {error || ayuda}
        </p>
      )}
    </div>
  )
}

/**
 * Los datos principales sin pasar por la IA: para corregir, o cuando el chat no
 * puede contestar. Lo que no está aquí (padrinos, programa, colores) no se toca.
 *
 * `alGuardar(cambios)` devuelve los errores por campo, o null si se guardó.
 */
export function Formulario({ datos = {}, guardando, alGuardar, alCancelar }) {
  const titulo = useRef(null)
  const formulario = useRef(null)
  const [valores, setValores] = useState({
    tipo: datos.tipo ?? '',
    celebracion: datos.celebracion ?? '',
    nombre: datos.nombre ?? '',
    fecha: datos.fecha ?? '',
    hora: datos.hora ?? '',
    mensaje: datos.mensaje ?? '',
    telefono: datos.telefono ?? '',
  })
  const [lugares, setLugares] = useState(
    datos.lugares?.length ? datos.lugares : [{}],
  )
  const [errores, setErrores] = useState({})

  useEffect(() => titulo.current.focus(), [])

  /** Quita el aviso de un campo en cuanto se cambia. */
  const corregido = (campo) =>
    errores[campo] && setErrores({ ...errores, [campo]: undefined })

  const control = (campo) => ({
    value: valores[campo],
    onChange: (e) => {
      setValores({ ...valores, [campo]: e.target.value })
      corregido(campo)
    },
  })
  function cambiarLugar(i, parte, valor) {
    setLugares(lugares.map((l, j) => (j === i ? { ...l, [parte]: valor } : l)))
    corregido('lugares')
  }

  async function guardar(evento) {
    evento.preventDefault()
    const { celebracion, ...resto } = valores
    const malos = await alGuardar({
      ...resto,
      celebracion: valores.tipo === 'otro' ? celebracion : null,
      lugares,
    })
    if (!malos) return
    // Ya pintados los avisos, lleva al primero.
    flushSync(() => setErrores(malos))
    formulario.current.querySelector('[aria-invalid], [role=alert]')?.focus()
  }

  return (
    <form
      ref={formulario}
      onSubmit={guardar}
      noValidate
      className="flex min-h-0 flex-1 flex-col"
    >
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="mx-auto flex max-w-2xl flex-col gap-5 p-4 lg:max-w-none lg:px-1 lg:py-6">
          <div>
            <h2
              ref={titulo}
              tabIndex={-1}
              className="font-serif text-2xl font-semibold focus:outline-hidden"
            >
              Los datos de tu evento
            </h2>
            <p className="mt-1 text-sm text-on-surface-variant">
              Si algo no lo sabes todavía, déjalo vacío y sigue después.
            </p>
          </div>
          <AvisoCorto />

          <Campo id="tipo" etiqueta="¿Qué van a celebrar?" error={errores.tipo}>
            {(c) => (
              <select {...c} {...control('tipo')}>
                <option value="">Elige una opción</option>
                {inicio.opciones.map((o) => (
                  <option key={o.valor} value={o.valor}>
                    {o.texto}
                  </option>
                ))}
              </select>
            )}
          </Campo>
          {valores.tipo === 'otro' && (
            <Campo
              id="celebracion"
              etiqueta="¿Cuál es el evento?"
              error={errores.celebracion}
            >
              {(c) => (
                <input
                  type="text"
                  maxLength={80}
                  {...c}
                  {...control('celebracion')}
                />
              )}
            </Campo>
          )}
          <Campo
            id="nombre"
            etiqueta="Nombre como aparece en la invitación"
            error={errores.nombre}
          >
            {(c) => (
              <input
                type="text"
                maxLength={60}
                autoComplete="off"
                {...c}
                {...control('nombre')}
              />
            )}
          </Campo>
          <div className="grid grid-cols-2 gap-4">
            <Campo id="fecha" etiqueta="Fecha" error={errores.fecha}>
              {(c) => <input type="date" {...c} {...control('fecha')} />}
            </Campo>
            <Campo id="hora" etiqueta="Hora de inicio" error={errores.hora}>
              {(c) => <input type="time" {...c} {...control('hora')} />}
            </Campo>
          </div>

          {errores.lugares && (
            <p
              role="alert"
              tabIndex={-1}
              className="text-sm text-berry focus:outline-hidden"
            >
              Revisa los lugares: {errores.lugares}
            </p>
          )}
          {lugares.map((lugar, i) => {
            const parte = (nombre) => ({
              value: lugar[nombre] ?? '',
              onChange: (e) => cambiarLugar(i, nombre, e.target.value),
            })
            return (
              <fieldset
                key={i}
                className="flex flex-col gap-4 rounded-2xl border border-outline-variant/70 p-4"
              >
                <legend className="px-1 text-sm font-bold">
                  {lugares.length > 1 ? `Lugar ${i + 1}` : 'Lugar'}
                </legend>
                <Campo id={`lugar-${i}`} etiqueta="Nombre del lugar">
                  {(c) => (
                    <input
                      type="text"
                      maxLength={100}
                      placeholder="Ej. Salón Los Arcos"
                      {...c}
                      {...parte('lugar')}
                    />
                  )}
                </Campo>
                <Campo id={`direccion-${i}`} etiqueta="Dirección (opcional)">
                  {(c) => (
                    <input
                      type="text"
                      maxLength={200}
                      {...c}
                      {...parte('direccion')}
                    />
                  )}
                </Campo>
                <div className="grid grid-cols-2 gap-4">
                  <Campo id={`titulo-${i}`} etiqueta="Qué hay ahí (opcional)">
                    {(c) => (
                      <input
                        type="text"
                        maxLength={40}
                        placeholder="Ej. Misa"
                        {...c}
                        {...parte('titulo')}
                      />
                    )}
                  </Campo>
                  <Campo id={`hora-${i}`} etiqueta="Hora (opcional)">
                    {(c) => <input type="time" {...c} {...parte('hora')} />}
                  </Campo>
                </div>
                <Campo
                  id={`mapa-${i}`}
                  etiqueta="Enlace de Google Maps (opcional)"
                >
                  {(c) => (
                    <input
                      type="url"
                      inputMode="url"
                      {...c}
                      {...parte('mapsUrl')}
                    />
                  )}
                </Campo>
                {lugares.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setLugares(lugares.filter((_, j) => j !== i))
                    }
                    className="min-h-11 self-start rounded-md text-sm text-on-surface-variant underline underline-offset-4 hover:text-violet focus-visible:outline-2 focus-visible:outline-violet"
                  >
                    Quitar este lugar
                  </button>
                )}
              </fieldset>
            )
          })}
          {lugares.length < MAX_LUGARES && (
            <Button
              type="button"
              variant="pill"
              color="outline"
              className="self-start"
              onClick={() => setLugares([...lugares, {}])}
            >
              Agregar otro lugar
            </Button>
          )}

          <Campo
            id="mensaje-invitados"
            etiqueta="Mensaje para tus invitados (opcional)"
            error={errores.mensaje}
          >
            {(c) => <textarea rows={3} {...c} {...control('mensaje')} />}
          </Campo>
          <Campo
            id="telefono"
            etiqueta="WhatsApp donde te confirman (opcional)"
            ayuda="Lo verá quien reciba la invitación."
            error={errores.telefono}
          >
            {(c) => (
              <input
                type="tel"
                autoComplete="tel"
                {...c}
                {...control('telefono')}
              />
            )}
          </Campo>
        </div>
      </div>

      <div className="flex-none border-t border-outline-variant/60 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:px-1">
        {errores.general && (
          <p
            role="alert"
            tabIndex={-1}
            className="mx-auto mb-2 max-w-2xl text-sm text-berry focus:outline-hidden lg:max-w-none"
          >
            {errores.general}
          </p>
        )}
        <div className="mx-auto flex max-w-2xl gap-2 lg:max-w-none">
          <Button
            type="submit"
            variant="pill"
            disabled={guardando}
            className="flex-1 disabled:opacity-60"
          >
            {guardando ? 'Guardando…' : 'Guardar'}
          </Button>
          <Button
            type="button"
            variant="pill"
            color="outline"
            disabled={guardando}
            onClick={alCancelar}
          >
            Cancelar
          </Button>
        </div>
      </div>
    </form>
  )
}
