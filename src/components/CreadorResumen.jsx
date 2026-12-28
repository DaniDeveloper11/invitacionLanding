import { Button } from '@/components/Button'
import { inicio } from '@/config/creador'

const fechaLarga = new Intl.DateTimeFormat('es-MX', {
  dateStyle: 'full',
  timeZone: 'UTC',
})
const horaCorta = new Intl.DateTimeFormat('es-MX', {
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
  timeZone: 'UTC',
})
/** '19:30' → '7:30 p.m.' */
const textoHora = (hora) => horaCorta.format(new Date(`2000-01-01T${hora}:00Z`))

const juntar = (partes, entre = ', ') => partes.filter(Boolean).join(entre)

function Fila({ nombre, children }) {
  if (!children) return null
  return (
    <div className="grid gap-x-4 py-2.5 sm:grid-cols-[8rem_1fr]">
      <dt className="text-sm text-on-surface-variant">{nombre}</dt>
      <dd className="min-w-0 text-base break-words whitespace-pre-line">
        {children}
      </dd>
    </div>
  )
}

/** Todo lo que se anotó, para revisarlo antes de mandar la solicitud. */
export function Resumen({ datos, alCorregir, alSeguir }) {
  const tipo =
    datos.tipo === 'otro'
      ? datos.celebracion
      : inicio.opciones.find((o) => o.valor === datos.tipo)?.texto
  const v = datos.vestimenta

  return (
    <section
      aria-labelledby="resumen"
      className="rounded-2xl border border-violet/30 bg-white p-4 sm:p-5"
    >
      <h2 id="resumen" className="font-serif text-xl font-semibold">
        Revisa tus datos
      </h2>
      <dl className="mt-2 divide-y divide-outline-variant/50">
        <Fila nombre="Evento">{tipo}</Fila>
        <Fila nombre="Nombre">{datos.nombre}</Fila>
        <Fila nombre="Fecha">
          {datos.fecha &&
            fechaLarga.format(new Date(`${datos.fecha}T00:00:00Z`))}
        </Fila>
        <Fila nombre="Hora">{datos.hora && textoHora(datos.hora)}</Fila>
        <Fila nombre="Lugar">
          {datos.lugares
            ?.map((l) =>
              juntar(
                [
                  juntar([l.titulo, l.hora && textoHora(l.hora)]),
                  juntar([l.lugar, l.direccion]),
                ],
                '\n',
              ),
            )
            .join('\n\n')}
        </Fila>
        <Fila nombre="Mensaje">{datos.mensaje}</Fila>
        <Fila nombre="Familia">
          {datos.familia
            ?.map((g) => juntar([g.titulo, juntar(g.nombres ?? [])], ': '))
            .join('\n')}
        </Fila>
        <Fila nombre="Programa">
          {datos.itinerario
            ?.map((p) =>
              juntar([p.hora && textoHora(p.hora), p.titulo, p.nota], ' · '),
            )
            .join('\n')}
        </Fila>
        <Fila nombre="Vestimenta">
          {v &&
            juntar(
              [
                v.titulo,
                v.nota,
                (v.paleta || v.evitar) && 'Los tonos se ven en tu invitación.',
              ],
              '\n',
            )}
        </Fila>
        <Fila nombre="Te confirman al">{datos.telefono}</Fila>
      </dl>
      {alCorregir && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {alSeguir && (
            <Button type="button" variant="pill" onClick={alSeguir}>
              Está bien, continuar
            </Button>
          )}
          <Button
            type="button"
            variant="pill"
            color="outline"
            onClick={alCorregir}
          >
            Corregir
          </Button>
          <p className="w-full text-sm text-on-surface-variant">
            También puedes decirme en el chat qué cambio.
          </p>
        </div>
      )}
    </section>
  )
}
