import Link from 'next/link'

import { responsable } from '@/config/privacidad'

/**
 * El aviso corto que pide la ley (artículo 16, fracción II) antes de recibir
 * datos por internet: quién, qué, para qué, cómo limitarlo y dónde está el
 * completo.
 */
export function AvisoCorto() {
  return (
    <details className="rounded-xl border border-outline-variant/70 px-4 py-2 text-sm text-on-surface-variant">
      <summary className="min-h-7 cursor-pointer leading-7 focus-visible:outline-2 focus-visible:outline-violet">
        Usamos tus datos sólo para hacer tu invitación y contactarte.
      </summary>
      <div className="space-y-2 pt-1 pb-2">
        <p>
          Responsable: {responsable.nombre}, {responsable.domicilio}.
        </p>
        <p>
          Usamos lo que escribes, las imágenes que mandes, tu nombre y tu
          WhatsApp para armar la vista previa, escribirte y publicar la
          invitación. Una inteligencia artificial lee tus mensajes del chat. No
          te pedimos datos sensibles.
        </p>
        <p>
          Para limitar su uso o pedir que se borren, escribe a{' '}
          <span className="break-all">{responsable.correo}</span>.
        </p>
        <p>
          <Link
            href="/privacidad"
            target="_blank"
            className="inline-block py-1 text-violet underline underline-offset-4"
          >
            Leer el aviso de privacidad completo
          </Link>
        </p>
      </div>
    </details>
  )
}
