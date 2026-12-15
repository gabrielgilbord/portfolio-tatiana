/**
 * ════════════════════════════════════════════════════════════════
 *  CONTENIDO DEL PORTFOLIO
 *  Casi todo lo que querrás cambiar está aquí.
 *  Los proyectos están en src/data/proyectos.ts.
 *  Los colores y tipografías, en src/styles/tokens.css.
 * ════════════════════════════════════════════════════════════════
 */
import type { Imagen } from './tipos'

/* ─── PERSONA ─────────────────────────────────────────────── */
export const persona = {
  nombre: 'Tatiana Ortega González',
  nombreCorto: 'Tatiana',
  iniciales: 'TOG',

  /** Edad. Con mostrarEdad: false desaparece de toda la web. */
  edad: 24,
  mostrarEdad: true,

  /**
   * Fotografía real. Mientras sea null se muestra un monograma con las iniciales.
   * Cópiala en public/fotos/ (proporción 4:5, mínimo 1000 px de ancho) y escribe, por ejemplo:
   * { src: 'fotos/tatiana.webp', alt: 'Tatiana sonriendo en su mesa de trabajo', ancho: 1000, alto: 1250 }
   */
  foto: null as Imagen | null,
}

/* ─── ENLACES DE CONTACTO ─────────────────────────────────── */
/**
 * Escribe la dirección completa. Lo que quede vacío ('') no se muestra:
 * nunca aparece un botón que no funcione.
 */
export const enlaces = {
  email: '', // por ejemplo: 'nombre@dominio.com'
  linkedin: '', // por ejemplo: 'https://www.linkedin.com/in/usuario'
  github: '', // por ejemplo: 'https://github.com/usuario'
  /** Otros perfiles: Behance, Dribbble, Instagram profesional… */
  otros: [] as { nombre: string; url: string }[],
}

/* ─── SITIO Y SEO ─────────────────────────────────────────── */
export const sitio = {
  titulo: 'Tatiana Ortega González — Portfolio',
  descripcion:
    'Portfolio de Tatiana Ortega González. Proyectos de diseño digital, frontend, experiencia de usuario y desarrollo de aplicaciones web.',
  idioma: 'es',
}

/* ─── PORTADA ─────────────────────────────────────────────── */
export const portada = {
  saludo: `Hola, soy ${persona.nombre}`,
  /** Cada elemento es una línea del titular. */
  titular: ['Diseño cosas útiles.', 'Cuido los detalles.', 'Sigo aprendiendo.'],
  /** {edad} se sustituye por la edad, o desaparece la frase si mostrarEdad es false. */
  texto: {
    conEdad:
      'Tengo {edad} años y me gusta crear experiencias digitales útiles, bonitas y fáciles de usar. Aprendo probando ideas y cuidando cada detalle, hasta que el resultado funciona tan bien como se ve.',
    sinEdad:
      'Me gusta crear experiencias digitales útiles, bonitas y fáciles de usar. Aprendo probando ideas y cuidando cada detalle, hasta que el resultado funciona tan bien como se ve.',
  },
  botonProyectos: 'Explorar proyectos',
  botonSobreMi: 'Conocerme',
  /** Nota al margen junto a los fragmentos de proyectos. */
  nota: 'Cuatro proyectos, un mismo hilo.',
}

/* ─── PROYECTOS (cabecera de la sección) ──────────────────── */
export const seccionProyectos = {
  titulo: 'Proyectos',
  entradilla:
    'Cuatro proyectos propios y una web publicada para una compañera. Cada uno tiene su propia identidad; todos están en línea y puedes abrirlos.',
  tituloPublicados: 'Hecho para otra persona',
}

/* ─── SOBRE MÍ ────────────────────────────────────────────── */
export const sobreMi = {
  titulo: 'Me gusta entender cómo funcionan las cosas y pensar cómo podrían funcionar mejor.',
  parrafos: [
    'Me interesan el diseño, la experiencia de usuario y la tecnología, y sobre todo el punto en el que se juntan. Cuando uso una herramienta me fijo en cómo está pensada: qué me lo pone fácil, dónde me pierdo y qué cambiaría.',
    'Fuera de la pantalla coso y tejo a crochet. De ahí salen las fundas y las mantas de Nara’s Craft, mi primera tienda online. Me encanta ver cómo un simple hilo acaba siendo otra cosa, y con las interfaces me pasa algo parecido.',
    'No busco diseñar por diseñar. Me gusta que las cosas sirvan para algo, que resuelvan una necesidad concreta y que, además, estén bien presentadas. Lo que aprendo lo convierto en proyectos: es como de verdad entiendo cómo funciona.',
    'Ahora estoy aprendiendo a construir interfaces con Vue 3 y TypeScript, a ordenar el diseño en sistemas y a usar la inteligencia artificial como herramienta de trabajo. Quiero seguir creciendo cerca de personas de las que pueda aprender.',
  ],
  /** Datos breves. Las filas sin texto no se muestran. */
  enPocasPalabras: [
    { termino: 'Ahora', texto: 'Aprendiendo y construyendo con Vue 3 y TypeScript' },
    { termino: 'Me interesa', texto: 'Diseño de producto digital, frontend e IA aplicada' },
    { termino: 'Fuera de la pantalla', texto: 'Costura y crochet' },
  ],
  tituloPrincipios: 'Cómo me gusta trabajar',
  principios: [
    'Observar antes de diseñar.',
    'Entender el problema antes de buscar la solución.',
    'Cuidar la experiencia de quien lo va a usar.',
    'Probar, revisar y mejorar.',
    'Prestar atención a los detalles pequeños.',
    'Seguir aprendiendo en cada proyecto.',
  ],
}

/* ─── CÓMO TRABAJO ────────────────────────────────────────── */
export const proceso = {
  titulo: 'Me gusta que las cosas tengan sentido, no solo que se vean bien.',
  entradilla: 'Es mi manera de afrontar un proyecto. No es un método cerrado: lo voy afinando con cada trabajo.',
  pasos: [
    {
      titulo: 'Observar',
      texto: 'Entender qué necesita la persona y qué problema se quiere resolver.',
      ejemplo: 'En el tracking, la pregunta era sencilla: ¿dónde está mi envío y cuándo llega?',
    },
    {
      titulo: 'Pensar',
      texto: 'Organizar la información, la jerarquía y la experiencia.',
      ejemplo: 'En Escuadra, separé los colores en dos niveles: qué color es y para qué sirve.',
    },
    {
      titulo: 'Diseñar',
      texto: 'Buscar una solución visual clara, útil y agradable.',
      ejemplo: 'En Nara’s Craft, la paleta sale del logotipo: la oreja, los ojos y la nariz de Nara.',
    },
    {
      titulo: 'Construir',
      texto: 'Llevar las ideas a una interfaz que funcione, con las herramientas adecuadas.',
      ejemplo: 'En el gestor de facturación, los albaranes se pueden pegar directamente desde Excel.',
    },
    {
      titulo: 'Revisar',
      texto: 'Probar, detectar lo que se puede mejorar y seguir puliendo.',
      ejemplo: 'En Nara’s Craft, la revisión final repasó el foco, el contraste, la semántica y las imágenes.',
    },
    {
      titulo: 'Aprender',
      texto: 'Cada proyecto es una oportunidad para descubrir algo nuevo y mejorar.',
      ejemplo: 'Dejo escrito qué decidí y por qué: cada proyecto tiene su documento de dirección visual o su guía.',
    },
  ],
}

/* ─── HERRAMIENTAS Y APRENDIZAJE ──────────────────────────── */
/**
 * Solo lo que aparece en los proyectos reales.
 * «en» indica dónde se puede ver. Sin porcentajes: no dicen nada útil.
 */
export const aprendizaje = {
  titulo: 'Lo que uso, lo que estoy aprendiendo y hacia dónde quiero ir',
  grupos: [
    {
      titulo: 'He aplicado en proyectos',
      nota: 'Está en el código de mis proyectos publicados.',
      elementos: [
        { nombre: 'Vue 3 y Composition API', en: 'Los cuatro proyectos propios' },
        { nombre: 'TypeScript', en: 'Los cuatro proyectos propios' },
        { nombre: 'Vite y Vue Router', en: 'Los cuatro proyectos propios' },
        { nombre: 'HTML semántico y CSS con tokens', en: 'Todos' },
        { nombre: 'Diseño responsive', en: 'Todos' },
        { nombre: 'Pinia', en: 'Nara’s Craft' },
        { nombre: 'Storybook', en: 'Escuadra' },
        { nombre: 'Pruebas con Vitest', en: 'Nara’s Craft, tracking y Escuadra' },
        { nombre: 'Generación de PDF', en: 'Gestor de facturación' },
        { nombre: 'Next.js', en: 'Mai’s Style' },
        { nombre: 'Git, GitHub y GitHub Pages', en: 'Publicación automática' },
      ],
    },
    {
      titulo: 'Estoy aprendiendo',
      nota: 'Lo he empezado a usar y todavía estoy cogiéndole el pulso.',
      elementos: [
        { nombre: 'Sistemas de diseño y tokens', en: 'Escuadra' },
        { nombre: 'Accesibilidad: contraste, foco y axe', en: 'Escuadra y tracking' },
        { nombre: 'Pruebas en navegador con Playwright', en: 'Escuadra' },
        { nombre: 'Movimiento e interacción', en: 'Tracking y este portfolio' },
        { nombre: 'Claude Code e IA aplicada al desarrollo', en: 'Nara’s Craft, tracking y Escuadra' },
      ],
    },
    {
      titulo: 'Quiero seguir profundizando',
      nota: 'Lo que les falta a mis proyectos para dar el siguiente paso.',
      elementos: [
        { nombre: 'Conectar interfaces con datos reales: APIs y servidores', en: 'Tracking y Nara’s Craft' },
        { nombre: 'Pagos y pedidos de verdad', en: 'Nara’s Craft' },
        { nombre: 'Probar los diseños con personas usuarias', en: 'Todos' },
        { nombre: 'Accesibilidad más allá de lo básico', en: 'Todos' },
      ],
    },
  ],
}

/* ─── CONTACTO ────────────────────────────────────────────── */
export const contacto = {
  titulo: 'Siempre hay algo nuevo que aprender y algo interesante que construir.',
  texto:
    'Me encantará conocer nuevos proyectos, aprender de otras personas y seguir desarrollándome dentro del mundo digital.',
  /** Se muestra solo si todavía no hay ningún enlace de contacto configurado. */
  sinEnlaces: 'Mientras tanto, puedes abrir cualquiera de mis proyectos: todos están publicados.',
}
