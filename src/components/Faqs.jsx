'use client'

import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from '@headlessui/react'

import { SectionHeading } from '@/components/SectionHeading'
import { site } from '@/config/site'

const faqs = [
  {
    question: '¿Por qué cuesta más que las de $500 que veo en redes?',
    answer:
      'Esas son plantillas: le cambian el nombre y la fecha a un diseño que ya usaron cuarenta veces. La suya se diseña desde cero con sus colores, su tipografía y su concepto. Si quiere, se las comparo lado a lado.',
  },
  {
    question: '¿Y si no me gusta el diseño?',
    answer:
      'Su paquete incluye entre 1 y 3 rondas de cambios según el que elija. Primero ve la propuesta completa, ahí ajustamos lo que quiera, y hasta que usted la apruebe se publica.',
  },
  {
    question: 'Mis invitados mayores no usan WhatsApp, ¿cómo le hacen?',
    answer:
      'Abre en cualquier teléfono con solo el enlace, no hay que instalar nada. Y las confirmaciones que le lleguen por teléfono usted las captura a mano, para que toda la lista quede en un solo lugar.',
  },
  {
    question: '¿Cuánto tiempo antes tengo que pedirla?',
    answer:
      'Lo ideal son tres semanas antes de la fecha en que quiere empezar a repartirla. Si va con menos tiempo se puede entregar en 48 horas con un cargo del 50%.',
  },
  {
    question: '¿Cómo recibo las confirmaciones?',
    answer:
      'En la Sencilla le llegan por WhatsApp, una por una. En la Completa la gente confirma dentro de la invitación y la lista se llena sola: entra cuando quiera y ahí está quién va y cuántos son, lista para entregársela al salón.',
  },
  {
    question: '¿Cuánto tiempo estará en línea?',
    answer:
      'De 4 a 12 meses según el paquete. Después puede renovarla por $450 al año, o quedarse con la copia del sitio que se le entrega al cerrar.',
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
          eyebrow="07 / Preguntas"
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
