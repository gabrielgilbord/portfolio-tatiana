/** Tipos de los datos del portfolio. No hace falta tocarlos para cambiar contenido. */

/**
 * Una imagen.
 * - Captura automática: src sin extensión, por ejemplo 'capturas/naras-craft/portada'.
 *   Sus medidas salen de src/data/generado/capturas.json.
 * - Imagen propia: src con extensión dentro de public/, por ejemplo 'fotos/retrato.webp',
 *   con ancho y alto en píxeles.
 */
export interface Imagen {
  src: string
  alt: string
  pie?: string
  ancho?: number
  alto?: number
}

/** publicado: en línea y utilizable · demostracion: funciona con datos de ejemplo · prototipo: concepto interactivo con datos simulados · en-desarrollo: aún sin publicar */
export type TipoEstado = 'publicado' | 'demostracion' | 'prototipo' | 'en-desarrollo'

/** funciona: implementado · demostracion: funciona solo como demostración · pendiente: falta por hacer · concepto: idea explorada */
export type EstadoFuncion = 'funciona' | 'demostracion' | 'pendiente' | 'concepto'

export interface Funcion {
  texto: string
  estado: EstadoFuncion
  nota?: string
}

export interface Decision {
  titulo: string
  texto: string
}

export interface Enlace {
  texto: string
  url: string
}

export interface Proyecto {
  /** Dirección de la ficha: /proyectos/<slug>. Minúsculas y guiones. */
  slug: string
  nombre: string
  /** Una línea que dice qué es. */
  lema: string
  categoria: string
  tipo: string
  estado: { tipo: TipoEstado; texto: string }
  /** true lo muestra grande al principio de la lista. Solo uno. */
  destacado?: boolean
  /** false lo oculta de la web sin borrarlo. */
  visible?: boolean
  /** Grupo de la portada: 'principal' o 'publicado' (trabajo para otra persona). */
  grupo: 'principal' | 'publicado'
  /** owner/nombre en GitHub. Se usa para la fecha del último cambio. */
  repositorio?: string
  /** Web publicada y comprobada. Si no existe, se deja sin poner y no aparece el botón. */
  demo?: string
  /** Repositorio con el código fuente, si es público y tiene el código. */
  codigo?: string
  /** true permite probar la web dentro de la ficha. */
  incrustable?: boolean
  tecnologias: string[]
  /** Texto corto para la portada. */
  resumen: string
  imagenes: { principal: Imagen; movil?: Imagen }
  caso: {
    introduccion: string
    problema: string
    objetivo: string
    rol: string
    publico?: string
    decisiones: Decision[]
    funciones: Funcion[]
    /** Bloques opcionales: estructura de navegación, experiencia de compra, flujo… */
    extras?: { titulo: string; puntos: string[] }[]
    proceso?: string[]
    capturas: Imagen[]
    aprendizajes: string[]
    limites?: string[]
    enlaces?: Enlace[]
    aviso?: string
  }
}
