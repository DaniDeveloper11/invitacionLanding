// Lo que /crear necesita del navegador: llamar al Worker, recordar la
// invitación y comprobar que quien empieza no es un bot.
import { creador } from '@/config/creador'

/** Error con un mensaje para el cliente y, si vienen del Worker, `codigo` y `errores` por campo. */
export class ErrorCreador extends Error {
  constructor(mensaje, codigo, errores) {
    super(mensaje)
    this.codigo = codigo
    this.errores = errores
  }
}

export async function pedir(
  ruta,
  { metodo = 'GET', token, cuerpo, imagen } = {},
) {
  let r
  try {
    r = await fetch(creador.api + ruta, {
      method: metodo,
      headers: {
        ...(cuerpo && { 'Content-Type': 'application/json' }),
        ...(imagen && { 'Content-Type': imagen.type }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: imagen ?? (cuerpo && JSON.stringify(cuerpo)),
      // La IA puede tardar: hasta dos intentos de 10 s.
      signal: AbortSignal.timeout(40_000),
    })
  } catch {
    throw new ErrorCreador(
      'No pudimos conectarnos. Revisa tu internet e inténtalo de nuevo.',
      'sin_conexion',
    )
  }
  const datos = await r.json().catch(() => null)
  if (!r.ok || !datos) {
    throw new ErrorCreador(
      (r.status < 500 || datos?.codigo) && datos?.error
        ? datos.error
        : 'Algo falló de nuestro lado. Inténtalo de nuevo en un momento.',
      datos?.codigo,
      datos?.errores,
    )
  }
  return datos
}

export async function pedirImagen(ruta, token) {
  const r = await fetch(creador.api + ruta, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!r.ok) throw new Error(`Imagen: ${r.status}`)
  return r.blob()
}

const LADO_MAXIMO = 1600

/**
 * Reduce una imagen y la pasa a JPEG: pesa menos, sirve igual venga en el
 * formato que venga, y pierde la ubicación y demás datos que guarda la cámara.
 */
export async function prepararImagen(archivo) {
  let original
  try {
    original = await createImageBitmap(archivo)
  } catch {
    throw new ErrorCreador(
      'No pudimos abrir esa imagen. Prueba con una captura de pantalla.',
      'imagen_ilegible',
    )
  }
  const escala = Math.min(
    1,
    LADO_MAXIMO / Math.max(original.width, original.height),
  )
  const lienzo = document.createElement('canvas')
  lienzo.width = Math.max(1, Math.round(original.width * escala))
  lienzo.height = Math.max(1, Math.round(original.height * escala))
  const pincel = lienzo.getContext('2d')
  // JPEG no tiene transparencia: sin esto saldría negra.
  pincel.fillStyle = '#fff'
  pincel.fillRect(0, 0, lienzo.width, lienzo.height)
  pincel.drawImage(original, 0, 0, lienzo.width, lienzo.height)
  original.close()
  const jpeg = await new Promise((listo) =>
    lienzo.toBlob(listo, 'image/jpeg', 0.85),
  )
  if (!jpeg) {
    throw new ErrorCreador(
      'No pudimos preparar esa imagen. Prueba con otra.',
      'imagen_ilegible',
    )
  }
  return jpeg
}

// ── La invitación de este dispositivo ───────────────────────────────────────
//
// { id, token }. El cliente la guarda en localStorage y la retoma cuando vuelva.
// El equipo entra con un enlace, /crear#editar=<id>.<token>, que vale sólo para
// esa pestaña: así no toma el lugar de otra invitación. Lo que va después de #
// no se manda a ningún servidor, y se quita de la dirección al abrirlo.

const CLAVE = 'creador:invitacion'

// Con el almacenamiento bloqueado el chat funciona, sólo que no se retoma.
function usar(almacen, hacer) {
  try {
    return hacer(window[almacen])
  } catch {
    return null
  }
}

const leer = (almacen) =>
  usar(almacen, (a) => {
    const acceso = JSON.parse(a.getItem(CLAVE))
    return acceso?.id && acceso?.token ? acceso : null
  })

const escribir = (almacen, acceso) =>
  usar(almacen, (a) => a.setItem(CLAVE, JSON.stringify(acceso)))

/** El acceso que toca al abrir la página, o null si es una invitación nueva. */
export function leerAcceso() {
  const enlace = window.location.hash.match(/^#editar=([\w-]{22})\.([\w-]+)$/)
  if (enlace) {
    const acceso = { id: enlace[1], token: enlace[2] }
    escribir('sessionStorage', acceso)
    window.history.replaceState(null, '', window.location.pathname)
    return acceso
  }
  return leer('sessionStorage') ?? leer('localStorage')
}

export const guardarAcceso = (acceso) => escribir('localStorage', acceso)

/** Olvida la invitación abierta; la del enlace, sin tocar la del dispositivo. */
export function olvidarAcceso() {
  const almacen = leer('sessionStorage') ? 'sessionStorage' : 'localStorage'
  usar(almacen, (a) => a.removeItem(CLAVE))
}

// ── Turnstile ───────────────────────────────────────────────────────────────

const SCRIPT =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

let cargando

function cargarTurnstile() {
  cargando ??= new Promise((listo, falla) => {
    const script = document.createElement('script')
    script.src = SCRIPT
    script.onload = () => listo(window.turnstile)
    script.onerror = () => {
      // Para que "Reintentar" lo vuelva a pedir.
      cargando = undefined
      script.remove()
      falla(new Error('No cargó Turnstile'))
    }
    document.head.append(script)
  })
  return cargando
}

// Normalmente tarda 2 s. A veces se queda colgado y él mismo lo avisa a los 40.
const ESPERA_TURNSTILE = 12_000

async function intentarTurnstile(lugar) {
  const turnstile = await cargarTurnstile()
  let widget, reloj
  try {
    return await new Promise((listo, falla) => {
      reloj = setTimeout(
        () => falla(new Error('Turnstile: tardó demasiado')),
        ESPERA_TURNSTILE,
      )
      widget = turnstile.render(lugar, {
        sitekey: creador.turnstile,
        language: 'es',
        appearance: 'interaction-only',
        callback: listo,
        // Si le toca marcar la casilla, que lo haga con calma.
        'before-interactive-callback': () => clearTimeout(reloj),
        'error-callback': (codigo) => falla(new Error(`Turnstile: ${codigo}`)),
        'timeout-callback': () => falla(new Error('Turnstile: sin respuesta')),
      })
    })
  } finally {
    clearTimeout(reloj)
    if (widget) turnstile.remove(widget)
  }
}

/**
 * Comprueba que hay una persona y entrega la respuesta, que sirve una vez. Casi
 * siempre es invisible; si Cloudflare duda, muestra una casilla en `lugar`.
 */
export async function comprobarPersona(lugar) {
  try {
    return await intentarTurnstile(lugar).catch(() => intentarTurnstile(lugar))
  } catch (err) {
    console.error(err)
    throw new ErrorCreador(
      'No pudimos comprobar que eres una persona. Inténtalo de nuevo o recarga la página.',
      'turnstile',
    )
  }
}
