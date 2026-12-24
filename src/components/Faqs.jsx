'use client'

import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from '@headlessui/react'

import { SectionHeading } from '@/components/SectionHeading'
import {
  disenos,
  invitacion,
  otrosServicios,
  pesos,
  servicios,
  vigenciaMeses,
} from '@/config/precios'
import { site } from '@/config/site'

const [, colores] = disenos
const pases = servicios.find((s) => s.id === 'pases')
const extra = otrosServicios.find((o) => o.nombre.startsWith('Ronda'))

const faqs = [
  {
    question: `¿Qué incluye la invitación de ${pesos(invitacion.precio)}?`,
    answer: `Un sitio propio para su evento con fecha, lugar con mapa, dress code, galería, música y un botón para que le confirmen por WhatsApp. Usa una de mis plantillas; si la quiere con sus colores son ${pesos(colores.precio)} más.`,
  },
  {
    question: '¿Puedo agregar un servicio después?',
    answer:
      'Sí. Su invitación se queda igual y le sumo el servicio cuando lo necesite, por ejemplo la confirmación con pases cuando ya tenga su lista de invitados.',
  },
  {
    question: '¿Cómo recibo las confirmaciones?',
    answer: `Con la invitación sola le llegan por WhatsApp, una por una. Con la confirmación con pases (${pesos(pases.precio)}) cada invitado confirma en su enlace y la lista se llena sola: entra cuando quiera y ve quién va y cuántos son.`,
  },
  {
    question: '¿Desde qué número llegan los mensajes?',
    answer:
      'Con el envío por WhatsApp las invitaciones y los recordatorios salen desde mi número y usted ve si llegaron. Sin ese servicio, usted comparte su enlace desde su celular.',
  },
  {
    question: '¿Cuánto tiempo estará en línea?',
    answer: `Hasta ${vigenciaMeses} meses después de la fecha de su evento, sin importar cuándo sea. Antes de esa fecha descargue sus fotos y su lista.`,
  },
  {
    question: '¿Cómo se paga?',
    answer:
      'Por transferencia o depósito. La invitación sola se paga completa al apartar. Con servicios, 50% al apartar y 50% antes de publicarla.',
  },
  {
    question: '¿Y si no me gusta el diseño?',
    answer: `Incluye 1 ronda de cambios: primero ve la propuesta completa, ahí ajustamos lo que quiera y hasta que usted la apruebe se publica. Cada ronda adicional cuesta ${extra.precio}.`,
  },
  {
    question: '¿Cuánto tiempo antes tengo que pedirla?',
    answer:
      'Queda lista en 3 días desde que recibo su material completo. Si va con menos tiempo se puede entregar en 48 horas con un cargo del 50%.',
  },
  {
    question: '¿Y si cancelo?',
    answer:
      'Le devuelvo el anticipo completo si todavía no empiezo. Ya iniciado el diseño, no hay devolución.',
  },
  {
    question: 'Mis invitados mayores no usan WhatsApp, ¿cómo le hacen?',
    answer:
      'Abre en cualquier teléfono con solo el enlace, no hay que instalar nada. Y las confirmaciones que le lleguen por teléfono usted las captura a mano, para que toda la lista quede en un solo lugar.',
  },
]

function PlusIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 5v14M5 12h14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Faqs() {
  return (
    <section
      id="preguntas"
      aria-labelledby="preguntas-title"
      className="relative overflow-hidden border-t border-outline-variant/60 font-body"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-linear-to-bl from-brand-violet/15 via-brand-magenta/10 to-transparent blur-3xl"
      />
      <div className="relative mx-auto max-w-4xl px-6 py-16">
        <SectionHeading
          id="preguntas-title"
          eyebrow="06 / Preguntas"
          title="Preguntas frecuentes"
        />
        <ul role="list" className="border-t border-outline-variant">
          {faqs.map((faq, index) => (
            <li key={faq.question}>
              <Disclosure
                as="div"
                defaultOpen={index === 0}
                className="border-b border-outline-variant px-4 py-5 transition-colors data-open:rounded-xl data-open:bg-white/80"
              >
                <DisclosureButton className="group flex min-h-11 w-full items-center justify-between gap-4 rounded-sm text-left focus-visible:outline-2 focus-visible:outline-violet">
                  <h3 className="text-[1.1875rem] leading-7 text-on-surface">
                    {faq.question}
                  </h3>
                  <PlusIcon className="h-[22px] w-[22px] flex-none text-violet transition-transform group-data-open:rotate-45" />
                </DisclosureButton>
                <DisclosurePanel className="mt-3 max-w-prose pr-8 text-base leading-[1.65rem] text-on-surface-variant">
                  {faq.answer}
                </DisclosurePanel>
              </Disclosure>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-on-surface-variant">
          ¿Tiene otra pregunta?{' '}
          <a
            href={site.whatsapp}
            className="text-violet underline underline-offset-4 hover:text-on-violet-container"
          >
            Escríbame por WhatsApp
          </a>
          .
        </p>
      </div>
    </section>
  )
}
