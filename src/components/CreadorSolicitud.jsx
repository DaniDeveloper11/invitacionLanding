import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

import { Button } from '@/components/Button'
import { Campo } from '@/components/CreadorFormulario'
import { AvisoCorto } from '@/components/CreadorPrivacidad'
import { cotizar, invitacion, pesos, servicios } from '@/config/precios'

// Los de precios.js hablan de usted; el creador, de tú.
const EXPLICACION = {
  pases:
    'Cada invitado confirma desde su propio enlace y tú ves la lista de quiénes van.',
  whatsapp:
    'Nosotros mandamos las invitaciones y los recordatorios, hasta 150 pases. Necesita la confirmación con pases.',
  fotos: 'Un QR en las mesas para que tus invitados suban sus fotos.',
}

/** Marca o quita un servicio, junto con lo que necesita o lo que depende de él. */
function alternar(elegidos, servicio) {
  if (elegidos.includes(servicio.id)) {
    const dependen = servicios
      .filter((s) => s.requiere === servicio.id)
      .map((s) => s.id)
    return elegidos.filter((id) => id !== servicio.id && !dependen.includes(id))
  }
  return [...new Set([...elegidos, servicio.id, servicio.requiere])].filter(
    Boolean,
  )
}

/**
 * Contacto y servicios extra. `alSolicitar({ nombre, telefono, servicios })`
 * devuelve los errores por campo, o null si se envió.
 */
export function Solicitud({ enviando, alSolicitar, alVolver }) {
  const titulo = useRef(null)
  const formulario = useRef(null)
  const [nombre, setNombre] = useState('')
  const [telefono, setTelefono] = useState('')
  const [elegidos, setElegidos] = useState([])
  const [errores, setErrores] = useState({})
  const { lineas, total, ahorro } = cotizar({ servicios: elegidos })

  useEffect(() => titulo.current.focus(), [])
  /** Quita el aviso de un campo en cuanto se cambia. */
  const corregido = (campo) =>
    errores[campo] && setErrores({ ...errores, [campo]: undefined })

  async function solicitar(evento) {
    evento.preventDefault()
    const malos = await alSolicitar({ nombre, telefono, servicios: elegidos })
    if (!malos) return
    // Ya pintados los avisos, lleva al primero.
    flushSync(() => setErrores(malos))
    formulario.current.querySelector('[aria-invalid], [role=alert]')?.focus()
  }

  return (
    <form
      ref={formulario}
      onSubmit={solicitar}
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
              ¿A quién le escribimos?
            </h2>
            <p className="mt-1 text-sm text-on-surface-variant">
              Aquí no pagas nada. Te escribimos por WhatsApp para confirmar los
              detalles y el pago, y después publicamos tu invitación.
            </p>
          </div>

          <Campo id="contacto" etiqueta="Tu nombre" error={errores.nombre}>
            {(c) => (
              <input
                type="text"
                autoComplete="name"
                maxLength={80}
                {...c}
                value={nombre}
                onChange={(e) => {
                  setNombre(e.target.value)
                  corregido('nombre')
                }}
              />
            )}
          </Campo>
          <Campo
            id="whatsapp"
            etiqueta="Tu WhatsApp"
            ayuda="10 dígitos. Sólo lo ve nuestro equipo."
            error={errores.telefono}
          >
            {(c) => (
              <input
                type="tel"
                autoComplete="tel"
                {...c}
                value={telefono}
                onChange={(e) => {
                  setTelefono(e.target.value)
                  corregido('telefono')
                }}
              />
            )}
          </Campo>

          <fieldset>
            <legend className="font-serif text-xl font-semibold">
              ¿Quieres agregar algo?
            </legend>
            <p className="mt-1 text-sm text-on-surface-variant">
              Es opcional. Con la invitación sola, tus invitados te confirman
              por WhatsApp y tú llevas la cuenta.
            </p>
            {errores.servicios && (
              <p
                role="alert"
                tabIndex={-1}
                className="mt-2 text-sm text-berry focus:outline-hidden"
              >
                {errores.servicios}
              </p>
            )}
            <div className="mt-3 flex flex-col gap-2">
              {servicios.map((s) => (
                <label
                  key={s.id}
                  className="flex cursor-pointer items-start gap-3 rounded-2xl border border-outline-variant bg-white p-4 transition-colors hover:border-violet/40 has-checked:border-violet"
                >
                  <input
                    type="checkbox"
                    checked={elegidos.includes(s.id)}
                    onChange={() => setElegidos(alternar(elegidos, s))}
                    className="mt-0.5 size-5 flex-none rounded border-violet text-violet focus:ring-violet"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex justify-between gap-3">
                      <span>{s.nombre}</span>
                      <span className="flex-none">+ {pesos(s.precio)}</span>
                    </span>
                    <span className="mt-1 block text-sm text-on-surface-variant">
                      {EXPLICACION[s.id]}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <p className="text-sm text-on-surface-variant">
            Si la invitación es de una persona menor de edad, la solicitud debe
            hacerla su madre, su padre o su tutor, o alguien con su permiso.
          </p>
          <AvisoCorto />
        </div>
      </div>

      <div className="flex-none border-t border-outline-variant/60 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:px-1">
        <div className="mx-auto max-w-2xl lg:max-w-none">
          {errores.general && (
            <p
              role="alert"
              tabIndex={-1}
              className="mb-2 text-sm text-berry focus:outline-hidden"
            >
              {errores.general}
            </p>
          )}
          <div
            aria-live="polite"
            className="mb-3 flex items-baseline justify-between gap-4"
          >
            <p className="text-sm text-on-surface-variant">
              {lineas.length > 1
                ? `Invitación y ${lineas.length - 1} ${lineas.length === 2 ? 'servicio' : 'servicios'}`
                : invitacion.nombre}
              {ahorro > 0 && `. Ahorras ${pesos(ahorro)}`}
            </p>
            <p className="flex-none text-xl">
              <span className="sr-only">Total: </span>
              {pesos(total)}
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              type="submit"
              variant="pill"
              disabled={enviando}
              className="flex-1 disabled:opacity-60"
            >
              {enviando ? 'Enviando…' : 'Enviar solicitud'}
            </Button>
            <Button
              type="button"
              variant="pill"
              color="outline"
              disabled={enviando}
              onClick={alVolver}
            >
              Volver
            </Button>
          </div>
        </div>
      </div>
    </form>
  )
}

/** Lo que queda después de enviarla. `total` sólo se sabe recién enviada. */
export function SolicitudEnviada({ folio, total }) {
  return (
    <section
      aria-labelledby="enviada"
      className="rounded-2xl bg-primary p-5 text-white"
    >
      <h2 id="enviada" className="font-serif text-2xl font-semibold">
        Recibimos tu solicitud
      </h2>
      <p className="mt-3 text-sm text-white/80">Tu folio</p>
      <p className="font-mono text-3xl tracking-[0.12em]">{folio}</p>
      {total && (
        <p className="mt-3">
          Total: {pesos(total)}. Lo confirmamos contigo antes de que pagues.
        </p>
      )}
      <p className="mt-3">
        Nuestro equipo te escribe por WhatsApp para terminarla. Tu invitación
        todavía no está publicada; si quieres un cambio, pídelo ahí.
      </p>
    </section>
  )
}
