import { site } from '@/config/site'

// Quién responde por los datos de los clientes. Sale en /privacidad y en el
// aviso corto de /crear.
export const responsable = {
  nombre: site.brand,
  domicilio: `Francisco I. Madero 101, ${site.ciudad}, ${site.estado}, México`,
  correo: 'angel.montes0498@gmail.com',
  telefono: '331 485 7062',
}

// Cámbiela cada vez que cambie el texto del aviso.
export const actualizado = '28 de diciembre de 2026'
