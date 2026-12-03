import { Fragment } from 'react'
import Link from 'next/link'

import { Logo } from '@/components/Logo'
import { PrismBar, Wrap } from '@/components/SectionHeading'
import { navegacion } from '@/config/navegacion'
import { site } from '@/config/site'

export function Footer() {
  return (
    <footer className="border-t border-outline-variant/70 bg-surface font-body">
      <Wrap className="flex flex-col items-start justify-between gap-6 py-8 md:flex-row md:items-center">
        <Logo withTagline={false} />

        <nav
          aria-label="Enlaces del pie de página"
          className="flex flex-wrap items-center gap-x-3.5 gap-y-2"
        >
          {[...navegacion, ['Ejemplos', '/#ejemplos']].map(
            ([label, href], index) => (
              <Fragment key={href}>
                {index > 0 && (
                  <span aria-hidden="true" className="text-outline-variant">
                    ·
                  </span>
                )}
                <Link
                  href={href}
                  className="text-sm text-on-surface-variant transition-colors hover:text-violet"
                >
                  {label}
                </Link>
              </Fragment>
            ),
          )}
        </nav>

        <div className="flex flex-col gap-1 md:items-end">
          <Link
            href="/revendedores"
            className="text-sm text-violet underline-offset-4 hover:underline"
          >
            Programa para foto estudios
          </Link>
          <p className="font-mono text-[0.8125rem] text-on-surface-variant">
            {site.ciudad}, {site.estado} · &copy; {new Date().getFullYear()}
          </p>
          <p className="text-xs text-on-surface-variant">
            Precios en pesos mexicanos, IVA incluido.
          </p>
        </div>
      </Wrap>
      <PrismBar />
    </footer>
  )
}
