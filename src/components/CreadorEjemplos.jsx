import { useEffect, useState } from 'react'

import { pedirImagen } from '@/lib/creador'

/** Una imagen ya enviada. Es privada: se pide con el token, no con un enlace. */
function Miniatura({ acceso, nombre, numero, alQuitar, ocupado }) {
  const [direccion, setDireccion] = useState(null)

  useEffect(() => {
    let url
    let sigue = true
    pedirImagen(`/v1/borradores/${acceso.id}/ejemplos/${nombre}`, acceso.token)
      .then((imagen) => {
        if (!sigue) return
        url = URL.createObjectURL(imagen)
        setDireccion(url)
      })
      // Sin miniatura se queda el cuadro, que también se puede quitar.
      .catch(() => {})
    return () => {
      sigue = false
      if (url) URL.revokeObjectURL(url)
    }
  }, [acceso, nombre])

  return (
    <li className="relative">
      <a
        href={direccion ?? undefined}
        target="_blank"
        rel="noreferrer"
        aria-label={`Ver imagen de ejemplo ${numero}`}
        className="block size-14 overflow-hidden rounded-xl border border-outline-variant bg-surface-low focus-visible:outline-2 focus-visible:outline-violet"
      >
        {direccion && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={direccion} alt="" className="size-full object-cover" />
        )}
      </a>
      {alQuitar && (
        <button
          type="button"
          disabled={ocupado}
          aria-label={`Quitar imagen de ejemplo ${numero}`}
          onClick={() => alQuitar(nombre)}
          // El círculo es chico, pero el área que se toca mide 40 px.
          className="absolute -top-4 -right-4 grid size-10 place-content-center rounded-full focus-visible:outline-2 focus-visible:outline-violet disabled:opacity-50"
        >
          <span
            aria-hidden="true"
            className="grid size-6 place-content-center rounded-full bg-primary text-sm leading-none text-white"
          >
            ×
          </span>
        </button>
      )}
    </li>
  )
}

export function Ejemplos({ acceso, nombres, alQuitar, ocupado }) {
  return (
    <section aria-label="Tus imágenes de ejemplo">
      <ul className="flex gap-4 pt-1">
        {nombres.map((nombre, i) => (
          <Miniatura
            key={nombre}
            acceso={acceso}
            nombre={nombre}
            numero={i + 1}
            alQuitar={alQuitar}
            ocupado={ocupado}
          />
        ))}
      </ul>
    </section>
  )
}
