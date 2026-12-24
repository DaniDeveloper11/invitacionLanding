'use client'

import { Fragment } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Popover,
  PopoverButton,
  PopoverBackdrop,
  PopoverPanel,
} from '@headlessui/react'
import { AnimatePresence, motion } from 'framer-motion'

import { Button } from '@/components/Button'
import { Logo } from '@/components/Logo'
import { PrismBar, Wrap } from '@/components/SectionHeading'
import { navegacion } from '@/config/navegacion'
import { site } from '@/config/site'

function MenuIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M5 6h14M5 18h14M5 12h14"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ChevronUpIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M17 14l-5-5-5 5"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MobileNavLink(props) {
  return (
    <PopoverButton
      as={Link}
      className="block font-body text-base/7 text-on-surface-variant"
      {...props}
    />
  )
}

// Botón que cruza entre la portada y la página de foto estudios.
function useCruce() {
  const enEstudios = usePathname()?.startsWith('/revendedores')
  return enEstudios
    ? {
        otra: ['/', 'Para su evento'],
        whatsapp: [site.whatsappEstudios, 'Escribir por WhatsApp'],
      }
    : {
        otra: ['/revendedores', 'Para foto estudios'],
        whatsapp: [site.whatsapp, 'Cotizar por WhatsApp'],
      }
}

export function Header() {
  const { otra, whatsapp } = useCruce()
  return (
    <header className="relative z-50 border-b border-outline-variant/60 bg-surface font-body">
      <PrismBar />
      <Wrap className="flex items-center justify-between gap-6 py-4">
        <Link
          href="/"
          aria-label="Inicio"
          className="relative z-10 rounded-md focus-visible:outline-2 focus-visible:outline-violet"
        >
          <Logo />
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-4 lg:flex xl:gap-5"
        >
          {navegacion.map(([label, href], index) => (
            <Fragment key={href}>
              {index > 0 && (
                <span aria-hidden="true" className="text-outline-variant">
                  ·
                </span>
              )}
              <Link
                href={href}
                className="text-sm whitespace-nowrap text-on-surface-variant transition-colors hover:text-violet"
              >
                {label}
              </Link>
            </Fragment>
          ))}
        </nav>

        <div className="flex items-center gap-2 whitespace-nowrap max-lg:hidden">
          <Button href={otra[0]} variant="pill" color="outline">
            {otra[1]}
          </Button>
          <Button href={whatsapp[0]} variant="pill">
            {whatsapp[1]}
          </Button>
        </div>

        <Popover className="lg:hidden">
          {({ open }) => (
            <>
              <PopoverButton
                className="relative z-10 -m-2 inline-flex items-center rounded-md stroke-on-surface p-2 hover:bg-surface-low focus:not-data-focus:outline-hidden"
                aria-label="Abrir el menú"
              >
                {({ open }) =>
                  open ? (
                    <ChevronUpIcon className="h-6 w-6" />
                  ) : (
                    <MenuIcon className="h-6 w-6" />
                  )
                }
              </PopoverButton>
              <AnimatePresence initial={false}>
                {open && (
                  <>
                    <PopoverBackdrop
                      static
                      as={motion.div}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="fixed inset-0 z-0 bg-primary/30 backdrop-blur-sm"
                    />
                    <PopoverPanel
                      static
                      as={motion.div}
                      initial={{ opacity: 0, y: -32 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{
                        opacity: 0,
                        y: -32,
                        transition: { duration: 0.2 },
                      }}
                      className="absolute inset-x-0 top-0 z-0 origin-top rounded-b-2xl border-b border-outline-variant bg-surface px-6 pt-28 pb-8 shadow-[0_24px_48px_-16px_rgba(140,102,184,0.3)]"
                    >
                      <div className="space-y-4">
                        {navegacion.map(([label, href]) => (
                          <MobileNavLink key={href} href={href}>
                            {label}
                          </MobileNavLink>
                        ))}
                      </div>
                      <div className="mt-8 flex flex-col gap-3">
                        <PopoverButton
                          as={Button}
                          href={otra[0]}
                          variant="pill"
                          color="outline"
                        >
                          {otra[1]}
                        </PopoverButton>
                        <Button href={whatsapp[0]} variant="pill">
                          {whatsapp[1]}
                        </Button>
                      </div>
                    </PopoverPanel>
                  </>
                )}
              </AnimatePresence>
            </>
          )}
        </Popover>
      </Wrap>
    </header>
  )
}
