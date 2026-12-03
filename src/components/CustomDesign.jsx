import { Eyebrow, Wrap } from '@/components/SectionHeading'

const comparacion = [
  ['Colores', 'Paleta fija del catálogo', 'Extraídos de su evento y flores'],
  [
    'Tipografía',
    'Misma fuente para todos',
    'Combinación elegida para su tono',
  ],
  ['Concepto', 'Solo cambian nombre y fecha', 'Arquitectura pensada desde cero'],
]

export function CustomDesign() {
  return (
    <section
      id="diseno"
      aria-labelledby="diseno-title"
      className="border-t border-outline-variant/60 font-body"
    >
      <Wrap className="grid grid-cols-1 items-start gap-8 py-16 lg:grid-cols-12">
        <div className="flex flex-col gap-2.5 lg:col-span-5">
          <Eyebrow>06 / Diferencia</Eyebrow>
          <h2
            id="diseno-title"
            className="font-serif text-[1.625rem] leading-[1.18] font-medium tracking-[-0.01em] text-balance text-on-surface md:text-[2.25rem]"
          >
            No es una plantilla. Cada invitación se diseña para{' '}
            <em className="font-normal text-violet italic">ese</em> evento.
          </h2>
          <p className="mt-2 max-w-md text-sm leading-[1.4rem] text-on-surface-variant">
            El diseño a la medida no es un extra que se cobra aparte: va
            incluido en los tres paquetes, del más sencillo al más completo.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-outline-variant bg-white shadow-[0_24px_56px_-16px_rgba(140,102,184,0.22)] lg:col-span-7">
          <div
            aria-hidden="true"
            className="h-1 w-full bg-linear-to-r from-brand-cyan via-brand-violet to-brand-magenta"
          />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[460px] border-collapse text-left">
              <thead>
                <tr className="border-b border-outline-variant font-mono text-xs tracking-[0.08em] uppercase">
                  <th
                    scope="col"
                    className="py-4 pr-4 pl-6 font-normal text-on-surface-variant"
                  >
                    Aspecto
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-4 font-normal text-on-surface-variant"
                  >
                    Plantilla
                  </th>
                  <th
                    scope="col"
                    className="py-4 pr-6 pl-4 font-normal text-violet"
                  >
                    A la medida
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/60 text-sm leading-[1.3rem]">
                {comparacion.map(([aspecto, plantilla, medida]) => (
                  <tr key={aspecto}>
                    <th
                      scope="row"
                      className="py-4 pr-4 pl-6 font-normal text-on-surface"
                    >
                      {aspecto}
                    </th>
                    <td className="px-4 py-4 text-on-surface-variant">
                      {plantilla}
                    </td>
                    <td className="py-3 pr-6 pl-4">
                      <span className="inline-block rounded-lg bg-violet-container/30 px-2.5 py-1 text-on-surface">
                        {medida}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Wrap>
    </section>
  )
}
