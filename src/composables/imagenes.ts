import capturas from '@/data/generado/capturas.json'
import type { Imagen } from '@/data/tipos'

interface InfoCaptura {
  ancho: number
  alto: number
  anchos: number[]
  tipo: 'escritorio' | 'movil'
  fecha: string
}

const manifiesto = capturas as Record<string, InfoCaptura>
const base = import.meta.env.BASE_URL

/** Devuelve todo lo necesario para pintar una imagen sin saltos de maquetación. */
export function datosImagen(imagen: Imagen) {
  const propia = /\.\w{3,4}$/.test(imagen.src)
  if (propia) {
    return {
      src: base + imagen.src,
      srcset: undefined,
      ancho: imagen.ancho ?? 1600,
      alto: imagen.alto ?? 1000,
      tipo: (imagen.ancho ?? 16) < (imagen.alto ?? 10) ? 'movil' : 'escritorio',
      fecha: undefined as string | undefined,
    }
  }
  const clave = imagen.src.replace(/^capturas\//, '')
  const info = manifiesto[clave] ?? { ancho: 1440, alto: 900, anchos: [720, 1440], tipo: 'escritorio', fecha: '' }
  const ruta = (w: number) => `${base}${imagen.src}-${w}.webp`
  return {
    src: ruta(info.anchos[info.anchos.length - 1]),
    srcset: info.anchos.map((w) => `${ruta(w)} ${w}w`).join(', '),
    ancho: info.ancho,
    alto: info.alto,
    tipo: info.tipo,
    fecha: info.fecha || undefined,
  }
}

/** Fecha de la captura más reciente: «Capturas tomadas el…». */
export const ultimaCaptura = Object.values(manifiesto)
  .map((c) => c.fecha)
  .sort()
  .at(-1)
