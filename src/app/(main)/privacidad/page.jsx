import Link from 'next/link'

import { Wrap } from '@/components/SectionHeading'
import { vigenciaMeses } from '@/config/precios'
import { actualizado, responsable } from '@/config/privacidad'
import { ogBase, site } from '@/config/site'

const titulo = 'Aviso de privacidad'
const descripcion = `Qué datos pide ${site.brand} para hacer tu invitación, para qué los usa y cómo pedir que se borren.`

export const metadata = {
  title: titulo,
  description: descripcion,
  alternates: { canonical: '/privacidad' },
  openGraph: {
    ...ogBase,
    title: titulo,
    description: descripcion,
    url: '/privacidad',
  },
}

function Parte({ titulo, children }) {
  return (
    <section className="mt-10">
      <h2 className="font-serif text-2xl font-semibold text-balance">
        {titulo}
      </h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  )
}

function Lista({ children }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-violet">{children}</ul>
  )
}

const enlace =
  'text-violet underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-violet'

// El contenido sigue el artículo 15 de la Ley Federal de Protección de Datos
// Personales en Posesión de los Particulares. Los plazos de borrado son los de
// docs/plan-creador.md, en el repo invitaciones: si cambian allá, cambian aquí.
export default function Privacidad() {
  return (
    <Wrap className="py-16 font-body text-base leading-7 text-on-surface">
      <article className="max-w-2xl">
        <h1 className="font-serif text-4xl font-semibold tracking-[-0.01em] text-balance">
          Aviso de privacidad
        </h1>
        <p className="mt-2 text-sm text-on-surface-variant">
          Actualizado el {actualizado}
        </p>
        <p className="mt-6">
          Este aviso es para quien crea su invitación en{' '}
          <Link href="/crear" className={enlace}>
            nuestro chat
          </Link>{' '}
          o nos contacta para contratarla.
        </p>

        <Parte titulo="Quién responde por tus datos">
          <p>
            {responsable.nombre}, con domicilio en {responsable.domicilio}.
          </p>
          <p>
            Correo:{' '}
            <a href={`mailto:${responsable.correo}`} className={enlace}>
              {responsable.correo}
            </a>
            . Teléfono: {responsable.telefono}.
          </p>
        </Parte>

        <Parte titulo="Qué datos usamos">
          <Lista>
            <li>
              <strong>Tuyos:</strong> nombre, WhatsApp y los servicios que
              elijas.
            </li>
            <li>
              <strong>Del evento:</strong> nombre de quien festeja, fecha, hora,
              lugares, mensaje, nombres de padres y padrinos, programa,
              vestimenta y colores.
            </li>
            <li>
              <strong>De la conversación:</strong> lo que escribes en el chat y
              las imágenes de ejemplo que mandes.
            </li>
            <li>
              <strong>Técnicos:</strong> un código calculado a partir de tu
              dirección IP, para evitar abusos. En tu navegador se guarda una
              clave para que puedas retomar tu invitación.
            </li>
          </Lista>
          <p>
            No te pedimos datos sensibles, como los de salud. Si tu evento
            incluye una ceremonia religiosa, usamos ese dato sólo para mostrarlo
            en la invitación.
          </p>
        </Parte>

        <Parte titulo="Para qué los usamos">
          <p>Son necesarios para darte el servicio:</p>
          <Lista>
            <li>Armar tu invitación y enseñarte la vista previa.</li>
            <li>
              Escribirte por WhatsApp para confirmar detalles, el pago y los
              cambios.
            </li>
            <li>Publicar la invitación y dar los servicios que contrates.</li>
            <li>Evitar abusos y solicitudes falsas.</li>
          </Lista>
          <p>
            No los usamos para publicidad, no los vendemos y no los usamos para
            entrenar inteligencia artificial.
          </p>
        </Parte>

        <Parte titulo="Menores de edad">
          <p>
            Si la invitación es de una persona menor de edad, la solicitud debe
            hacerla su madre, su padre o su tutor, o alguien con su permiso. Si
            alguna imagen de ejemplo muestra a otras personas, mándala sólo si
            tienes su autorización.
          </p>
        </Parte>

        <Parte titulo="Quién más interviene">
          <p>
            Para dar el servicio usamos estas empresas, que pueden guardar o
            procesar datos fuera de México:
          </p>
          <Lista>
            <li>
              <strong>Cloudflare:</strong> guarda la información, comprueba que
              no seas un robot y opera la inteligencia artificial que lee tus
              mensajes en el chat.
            </li>
            <li>
              <strong>Telegram:</strong> nos avisa cuando llega una solicitud,
              con tu nombre, tu WhatsApp, los datos principales del evento y el
              total.
            </li>
            <li>
              <strong>WhatsApp:</strong> por ahí hablamos contigo.
            </li>
          </Lista>
          <p>
            Fuera de eso, sólo entregaríamos tus datos si una autoridad lo exige
            conforme a la ley.
          </p>
        </Parte>

        <Parte titulo="Quién puede ver tu invitación">
          <p>
            La vista previa se abre con un enlace difícil de adivinar y no
            aparece en buscadores, pero cualquiera que tenga el enlace puede
            verla. Tu nombre y WhatsApp de contacto, el chat y las imágenes de
            ejemplo no se muestran ahí. Si pones un WhatsApp para que te
            confirmen, ése sí queda a disposición de quien abra la invitación.
          </p>
        </Parte>

        <Parte titulo="Cuánto tiempo los guardamos">
          <Lista>
            <li>
              Si no mandas tu solicitud, se borran 30 días después de tu último
              cambio.
            </li>
            <li>
              Si la mandas pero no la contratas, se borran 30 días después de la
              fecha del evento.
            </li>
            <li>
              Si la contratas, tu invitación está en línea hasta {vigenciaMeses}{' '}
              meses después del evento. Conservamos los datos de la venta el
              tiempo que haga falta para aclaraciones y obligaciones legales.
            </li>
            <li>
              Las copias de respaldo pueden conservar lo borrado hasta 90 días
              más.
            </li>
          </Lista>
        </Parte>

        <Parte titulo="Cómo limitar su uso o pedir que se borren">
          <p>
            Puedes pedirnos ver tus datos, corregirlos, borrarlos u oponerte a
            que los usemos (derechos ARCO), y también retirar tu consentimiento
            o limitar su uso. Escríbenos a{' '}
            <a href={`mailto:${responsable.correo}`} className={enlace}>
              {responsable.correo}
            </a>{' '}
            con:
          </p>
          <Lista>
            <li>Tu nombre y un medio para contestarte.</li>
            <li>
              Un documento que acredite tu identidad o, si actúas por alguien
              más, que lo representas.
            </li>
            <li>
              Qué datos son y qué quieres que hagamos. Para corregirlos, el dato
              correcto y con qué se comprueba.
            </li>
            <li>Tu folio, si lo tienes: nos ayuda a encontrarlos.</li>
          </Lista>
          <p>
            Te contestamos en un máximo de 20 días y, si procede, lo hacemos en
            los 15 días siguientes. Si la invitación todavía no se publica,
            retirar tu consentimiento puede significar que no podamos
            terminarla.
          </p>
          <p>
            Si crees que no atendimos bien tu solicitud, puedes acudir a la
            Secretaría Anticorrupción y Buen Gobierno.
          </p>
        </Parte>

        <Parte titulo="Cambios a este aviso">
          <p>
            Si cambia, publicaremos la nueva versión en esta página con su
            fecha. Si el cambio afecta una solicitud en curso, además te
            avisaremos por WhatsApp.
          </p>
        </Parte>
      </article>
    </Wrap>
  )
}
