// Celular con una invitación de muestra firmada por el estudio, para la página
// de revendedores. Mismo marco que el del Hero de la portada.

const itinerario = [
  ['17:00', 'Ceremonia'],
  ['19:00', 'Recepción'],
]

function CameraIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 8.5h3l1.2-2h7.6L17 8.5h3a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="13" r="3.4" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

export function StudioDemo() {
  return (
    <div className="relative flex items-center justify-center py-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-96 w-96 max-w-full rounded-full bg-linear-to-tr from-brand-violet/40 via-brand-magenta/30 to-brand-cyan/40 blur-3xl" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -bottom-6 h-64 w-64 rounded-full bg-linear-to-br from-brand-amber/35 via-brand-sun/25 to-brand-green/30 blur-3xl"
      />

      <div className="relative w-72 rounded-[40px] border-2 border-on-surface-variant/40 bg-primary p-2 shadow-[0_28px_64px_-16px_rgba(140,102,184,0.42)]">
        <div
          aria-hidden="true"
          className="absolute top-24 -left-1 h-8 w-1 rounded-l-sm bg-on-surface-variant/60"
        />
        <div
          aria-hidden="true"
          className="absolute top-36 -left-1 h-12 w-1 rounded-l-sm bg-on-surface-variant/60"
        />
        <div
          aria-hidden="true"
          className="absolute top-28 -right-1 h-14 w-1 rounded-r-sm bg-on-surface-variant/60"
        />

        <div className="flex flex-col overflow-hidden rounded-[32px] bg-surface">
          <div
            aria-hidden="true"
            className="flex h-7 items-center justify-center bg-surface-low"
          >
            <div className="h-[18px] w-20 rounded-full bg-primary" />
          </div>

          <div className="relative bg-linear-to-b from-violet-container/45 via-surface to-surface px-6 pt-7 pb-6 text-center">
            {/* Marca de agua del estudio sobre la portada. */}
            <div
              aria-hidden="true"
              className="absolute top-3 right-4 flex items-center gap-1 text-on-surface/30"
            >
              <CameraIcon className="h-3.5 w-3.5" />
              <span className="font-mono text-[0.5625rem] tracking-[0.12em] uppercase">
                [Su estudio]
              </span>
            </div>
            <span className="text-xs tracking-[0.14em] text-on-surface-variant uppercase">
              Nos casamos
            </span>
            <p className="mt-2 font-serif text-[2rem] leading-[2.375rem] font-medium text-on-surface">
              Sofía <em className="font-normal text-violet italic">&amp;</em>{' '}
              Emilio
            </p>
            <span className="mt-2 block font-mono text-[0.8125rem] font-medium tracking-[0.04em] text-violet">
              09 · MAYO · 2026
            </span>
            <p className="mt-1 text-sm text-on-surface-variant">
              Hacienda El Carmen
            </p>
          </div>

          {/* La firma del estudio, donde iría la mía. */}
          <div className="mx-4 flex items-center gap-3 rounded-2xl border border-violet/25 bg-white px-4 py-3">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-violet-container/60 text-on-violet-container">
              <CameraIcon className="h-5 w-5" />
            </span>
            <div className="text-left">
              <div className="font-mono text-[0.625rem] tracking-[0.1em] text-violet uppercase">
                Fotografía e invitación
              </div>
              <div className="font-serif text-base leading-tight text-on-surface">
                [Su estudio]
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 p-4">
            <div className="divide-y divide-outline-variant/60 text-sm">
              {itinerario.map(([hora, evento]) => (
                <div key={hora} className="flex gap-4 py-2">
                  <span className="w-12 flex-none font-mono text-prism-cyan tabular-nums">
                    {hora}
                  </span>
                  <span className="text-on-surface">{evento}</span>
                </div>
              ))}
            </div>
            <span className="flex min-h-11 w-full items-center justify-center rounded-full bg-primary text-sm tracking-[0.03em] text-white">
              Confirmar asistencia
            </span>
            <div
              aria-hidden="true"
              className="mx-auto h-1 w-24 rounded-full bg-outline-variant"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
