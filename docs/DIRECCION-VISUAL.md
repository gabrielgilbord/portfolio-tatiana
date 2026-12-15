# Dirección visual: «Hilván»

## 1. Concepto

En costura, el **hilván** es la puntada larga y provisional que se da antes de coser de verdad. Sirve para probar, ajustar y corregir. Después se quita y queda la costura buena.

Es la mejor descripción de este momento de Tatiana: está aprendiendo, prueba, revisa y mejora. Y conecta con algo real: su primer proyecto, Nara’s Craft, es una tienda de las fundas y mantas que ella misma cose y teje.

La idea se traduce en tres decisiones, no en adornos de costura:

1. **Un solo hilo conductor.** Una línea de color cobalto atraviesa la portada y une cuatro fragmentos de los proyectos. Se dibuja una vez al cargar. Es el único gesto llamativo de la web.
2. **El estado se cose.** Un proyecto publicado lleva un borde continuo (costura). Uno de demostración o prototipo lleva un borde discontinuo (hilván). La forma comunica el estado sin depender del color.
3. **Cada proyecto conserva su tela.** Las fichas usan los colores y la tipografía reales de cada proyecto, sacados de su código. El portfolio es el muestrario que los une.

Se descartaron: crema con serifa y terracota (el aspecto más repetido de las webs generadas), fondo negro con acento ácido, rosa pastel y el kit de tarjetas iguales con sombra suave.

## 2. Paleta

| Nombre | HEX | Uso |
|---|---|---|
| Papel | `#EEF0E8` | Fondo. Un blanco verdoso, como el papel de patronaje, no crema |
| Papel hondo | `#E2E5DA` | Superficies hundidas y franjas |
| Blanco | `#FBFBF8` | Marcos de capturas |
| Tinta | `#1A2A2C` | Texto y líneas. Verde muy oscuro, no negro |
| Tinta suave | `#4B5B5C` | Texto secundario (6,1:1 sobre papel) |
| Hilo | `#2B3CC4` | Enlaces, foco, el hilo conductor y la acción principal (7,2:1 sobre papel) |
| Tiza | `#E8C547` | Marca de sastre: solo para resaltar la sección activa en móvil y la selección de texto |

Colores propios de cada proyecto (tomados de sus `tokens.css`):

| Proyecto | Fondo | Tinta | Acento |
|---|---|---|---|
| Nara’s Craft | `#F2BDB5` rosa | `#3A2622` chocolate | `#24524E` verde |
| Gestor de facturación | `#F5DD00` amarillo | `#17150F` negro | `#F6F5F1` harina |
| Tracking de envíos | `#DCE8BF` tierra | `#17233F` asfalto | `#143F9E` panel |
| Escuadra | `#F4F1F4` neutro | `#221B23` | `#662656` mora |
| Mai’s Style | `#F3DCDD` rosa palo | `#3B2A2E` | `#8C4A55` |

## 3. Tipografía

- **Bricolage Grotesque** (principal). Grotesca con trampas de tinta visibles en tamaños grandes: se nota la mano en un tipo de letra digital. Titulares, interfaz y navegación.
- **Newsreader** (secundaria). Serifa editorial para el texto largo y las anotaciones en cursiva, que funcionan como notas al margen de un patrón.
- En las fichas, cada proyecto usa además su tipografía real: Young Serif, Libre Baskerville, Overpass y Mona Sans.

Escala de cuarta mayor (1,25) con base de 18 px, fluida entre móvil y escritorio:

| Token | Móvil → escritorio | Uso |
|---|---|---|
| `--t-portada` | 42 → 84 px | Titular de portada |
| `--t-1` | 36 → 64 px | Título de ficha |
| `--t-2` | 28 → 44 px | Títulos de sección |
| `--t-3` | 22 → 28 px | Subtítulos, nombres de proyecto |
| `--t-4` | 19 → 22 px | Entradillas |
| `--t-texto` | 17 → 18 px | Texto |
| `--t-apoyo` | 15 px | Metadatos |
| `--t-mini` | 13 px | Pies de foto |

## 4. Espaciado y rejilla

- Base 4: 4, 8, 12, 16, 24, 32, 48, 64, 96, 144.
- Rejilla de 12 columnas, ancho máximo 1320 px, calle de 16 a 32 px y margen lateral de 20 a 64 px.
- Texto corrido a 62 caracteres como máximo.
- Alineación a la izquierda. Nada centrado salvo el cierre de contacto.

## 5. Bordes y radios

Las piezas de un patrón se cortan rectas. Radios pequeños y con significado:

- 2 px: marcos de capturas y paneles.
- 6 px: botones y controles.
- Círculo: solo los nudos del hilo.
- Sin sombras difusas. La profundidad se marca con un desplazamiento sólido de 1 px de tinta al 12 %.

## 6. Imágenes

- Solo capturas reales, hechas con Playwright sobre las webs publicadas. Se regeneran antes de cada publicación.
- Se presentan sobre una franja del color de su proyecto, como una muestra de tela sobre papel.
- Escritorio y móvil juntos cuando el proyecto es responsive.
- WebP, dos tamaños con `srcset`, medidas declaradas y carga diferida fuera de la portada.
- Sin fotografías de archivo. Sin retrato hasta tener uno real: en su lugar, un monograma tipográfico.

## 7. Iconos

Lucide, trazo 1,75, siempre acompañado de texto.

## 8. Movimiento

| Momento | Qué pasa | Duración y curva |
|---|---|---|
| Portada | El hilo se dibuja y atraviesa los cuatro fragmentos | 1,6 s, `ease-in-out` fuerte, una sola vez |
| Capturas de proyectos | Se descubren de abajo arriba al entrar en pantalla | 700 ms, `ease-out`, una sola vez |
| Cambio de página | Fundido y 8 px de desplazamiento | 220 ms entrada, 140 ms salida |
| Menú móvil | Baja desde la cabecera | 260 ms entrada, 180 ms salida |
| Botones | Presión a 0,97 | 140 ms |
| Galería | Fundido con 2 px de desenfoque | 240 ms |
| Indicador de sección | El subrayado se desliza | 260 ms |

Nada se repite en bucle. Los efectos al pasar el cursor solo existen con ratón. Con `prefers-reduced-motion`, el hilo aparece ya dibujado y las transiciones son fundidos.

## 9. Móvil

- Portada: titular, texto y botones primero. Los cuatro fragmentos pasan a una rejilla de 2 × 2 con el hilo recolocado.
- Proyectos: una columna, captura antes que texto.
- Menú: botón con texto «Menú», panel a pantalla completa, cierre con Esc y foco devuelto al botón.
- Objetivos táctiles de 44 px como mínimo.

## Cómo se usaron las skills

| Skill | Dónde se nota |
|---|---|
| Frontend Design (Anthropic) | Concepto «Hilván», descarte de los aspectos por defecto, un único gesto memorable, textos sin etiquetas en mayúsculas ni flechas añadidas |
| UI UX Pro Max | Estructura narrativa de la portada, comprobaciones de accesibilidad, objetivos táctiles, foco al cambiar de ruta y navegación con enlaces profundos. Se descartaron su estilo brutalista y su acento azul eléctrico: no encajaban con una persona que cuida el detalle |
| Emil Design Engineering | Curvas propias, duraciones cortas, salidas más rápidas que entradas, presión a 0,97, hover solo con ratón, `clip-path` para descubrir capturas y transiciones interrumpibles |
| Web Design Guidelines (Vercel) | Auditoría final: semántica, nombres accesibles, imágenes con medidas, `aria-live`, URLs que reflejan el estado y metadatos |
