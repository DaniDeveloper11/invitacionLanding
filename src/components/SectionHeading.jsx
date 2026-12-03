import clsx from 'clsx'

// Ancho y márgenes de las secciones del rediseño.
export function Wrap({ className, ...props }) {
  return (
    <div className={clsx('mx-auto max-w-6xl px-6', className)} {...props} />
  )
}

// Filete de color de las orillas (encabezado, pie y tarjetas destacadas).
export function PrismBar({ className }) {
  return (
    <div
      aria-hidden="true"
      className={clsx(
        'h-1 w-full bg-linear-to-r from-brand-cyan via-brand-magenta to-brand-amber',
        className,
      )}
    />
  )
}

export function Eyebrow({ className, children }) {
  return (
    <p
      className={clsx(
        'font-mono text-[0.8125rem] leading-[1.125rem] font-medium tracking-[0.12em] text-violet uppercase',
        className,
      )}
    >
      {children}
    </p>
  )
}

export function SectionHeading({ id, eyebrow, title, children, className }) {
  return (
    <div
      className={clsx(
        'mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-12',
        className,
      )}
    >
      <div className="flex flex-col gap-1.5">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2
          id={id}
          className="font-serif text-[1.75rem] leading-[1.14] font-semibold tracking-[-0.01em] text-balance text-on-surface md:text-[2.75rem]"
        >
          {title}
        </h2>
      </div>
      {children && (
        <div className="max-w-md font-body text-sm leading-[1.4rem] text-on-surface-variant">
          {children}
        </div>
      )}
    </div>
  )
}
