import { Creador } from '@/components/Creador'
import { invitacion, pesos } from '@/config/precios'
import { ogBase } from '@/config/site'

const titulo = 'Crea tu invitación digital'
const descripcion = `Cuéntanos de tu evento en un chat y mira tu invitación al momento. ${pesos(invitacion.precio)}, y sólo pagas si te gusta.`

export const metadata = {
  title: titulo,
  description: descripcion,
  alternates: { canonical: '/crear' },
  openGraph: {
    ...ogBase,
    title: titulo,
    description: descripcion,
    url: '/crear',
  },
}

export const viewport = {
  // En Android, el teclado encoge la página en vez de tapar el chat.
  interactiveWidget: 'resizes-content',
}

export default function Crear() {
  return <Creador />
}
