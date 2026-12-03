import clsx from 'clsx'

import { Button } from '@/components/Button'
import { SectionHeading, Wrap } from '@/components/SectionHeading'
import { site } from '@/config/site'

const plans = [
  {
    name: 'Sencilla',
    featured: false,
    price: 'Desde $1,600',
    description: 'Lista en 3 días · 4 meses en línea',
    accent: 'text-prism-cyan',
    bar: 'h-1 bg-brand-cyan/70',
    features: [
      '6 secciones',
      'Galería de 6 fotos',
      'Enlace a la ubicación',
      'Confirmaciones por WhatsApp',
      '1 ronda de cambios',
    ],
  },
  {
    name: 'Completa',
    featured: true,
    label: 'La más elegida',
    price: '$3,800',
    description: 'Lista en 5 a 7 días · 6 meses en línea',
    accent: 'text-violet',
    bar: 'h-1.5 bg-linear-to-r from-brand-violet via-brand-magenta to-brand-amber',
    features: [
      'Secciones ilimitadas',
      'Galería de 12 fotos',
      'Música de fondo',
      'Mapa dentro de la página',
      'Recorrido guiado por la invitación',
      'Lista automática de confirmados',
      '2 rondas de cambios',
    ],
  },
  {
    name: 'Premium',
    featured: false,
    price: 'Desde $6,000',
    description: 'Lista en 10 a 14 días · 12 meses en línea',
    accent: 'text-prism-amber',
    bar: 'h-1 bg-brand-amber/80',
    features: [
      'Las secciones que pida',
      'Galería sin límite',
      'Pase personalizado por invitado',
      'Varias sedes en el mapa',
      'Recorrido guiado por la invitación',
      'Dominio propio',
      '3 rondas de cambios',
    ],
  },
]

function CheckIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

function Plan({
  name,
  label,
  price,
  description,
  features,
  accent,
  bar,
  featured = false,
}) {
  return (
    <article
      className={clsx(
        'flex flex-col justify-between overflow-hidden rounded-2xl bg-white',
        featured
          ? 'order-first border border-violet/50 shadow-[0_24px_56px_-12px_rgba(140,102,184,0.34)] lg:order-0'
          : 'border border-outline-variant',
      )}
    >
      <div>
        <div aria-hidden="true" className={clsx('w-full', bar)} />
        <div className="flex flex-col gap-4 p-6">
          <header className="flex flex-col gap-1 border-b border-outline-variant/60 pb-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-serif text-[1.75rem] leading-[2.125rem] font-medium text-on-surface">
                {name}
              </h3>
              {label && (
                <span className="rounded-full bg-violet-container px-2.5 py-1 text-xs tracking-[0.04em] text-on-violet-container">
                  {label}
                </span>
              )}
            </div>
            <p className="font-mono text-xl text-on-surface tabular-nums">
              {price}
            </p>
            <p
              className={clsx(
                'font-mono text-[0.8125rem] font-medium',
                accent,
              )}
            >
              {description}
            </p>
          </header>
          <ul role="list" className="flex flex-col gap-2.5">
            {features.map((feature) => (
              <li
                key={feature}
                className={clsx(
                  'flex items-start gap-2.5 text-sm leading-[1.3rem]',
                  featured ? 'text-on-surface' : 'text-on-surface-variant',
                )}
              >
                <CheckIcon
                  className={clsx('mt-0.5 h-[18px] w-[18px] flex-none', accent)}
                />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="px-6 pb-6">
        <Button
          href={site.whatsapp}
          variant="pill"
          color={featured ? 'primary' : 'outline'}
          className="w-full"
          aria-label={`Pedir propuesta del paquete ${name}`}
        >
          Elegir {name}
        </Button>
      </div>
    </article>
  )
}

export function Pricing() {
  return (
    <section
      id="paquetes"
      aria-labelledby="paquetes-title"
      className="border-t border-outline-variant/60 font-body"
    >
      <Wrap className="py-16">
        <SectionHeading
          id="paquetes-title"
          eyebrow="02 / Paquetes"
          title="Paquetes diseñados a su medida"
        >
          Todos incluyen diseño original desde cero y cero cargos por invitado
          confirmado. También cuenta regresiva, galería, dress code, ubicación
          y vista previa al compartir en WhatsApp.
        </SectionHeading>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <Plan key={plan.name} {...plan} />
          ))}
        </div>

        <p className="mt-8 max-w-2xl text-sm text-on-surface-variant">
          Si su evento necesita cuatro secciones más de las que trae la
          Sencilla, le conviene la Completa: sale más barato que ir sumándolas.
        </p>
      </Wrap>
    </section>
  )
}
