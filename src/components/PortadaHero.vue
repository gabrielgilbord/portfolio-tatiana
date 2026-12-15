<script setup lang="ts">
/**
 * PORTADA
 * Un hilo sale del final del titular y atraviesa un fragmento de cada proyecto.
 * Es el único gesto llamativo de la web: se dibuja una vez al cargar.
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowDown } from '@lucide/vue'
import Boton from './Boton.vue'
import FragmentoNara from './fragmentos/FragmentoNara.vue'
import FragmentoFactura from './fragmentos/FragmentoFactura.vue'
import FragmentoRuta from './fragmentos/FragmentoRuta.vue'
import FragmentoSistema from './fragmentos/FragmentoSistema.vue'
import { persona, portada } from '@/data/portfolio'
import { buscarProyecto } from '@/data/proyectos'

const texto = computed(() =>
  persona.mostrarEdad ? portada.texto.conEdad.replace('{edad}', String(persona.edad)) : portada.texto.sinEdad,
)

const fragmentos = [
  { slug: 'naras-craft', componente: FragmentoNara },
  { slug: 'gestor-facturacion', componente: FragmentoFactura },
  { slug: 'tracking-envios', componente: FragmentoRuta },
  { slug: 'design-system', componente: FragmentoSistema },
]
  .map((f) => ({ ...f, proyecto: buscarProyecto(f.slug) }))
  .filter((f) => f.proyecto)

const raiz = ref<HTMLElement>()
const marca = ref<HTMLElement>()
const piezas = ref<HTMLElement[]>([])
const nota = ref<HTMLElement>()
const trazado = ref('')
const nudos = ref<{ x: number; y: number }[]>([])
const caja = ref({ ancho: 0, alto: 0 })

/** Curva suave (Catmull-Rom convertida a Bézier) que pasa por todos los puntos. */
function curva(p: { x: number; y: number }[]) {
  let d = `M${p[0].x},${p[0].y}`
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i]
    const b = p[i]
    const c = p[i + 1]
    const e = p[i + 2] ?? c
    const t = 0.18
    d += ` C${b.x + (c.x - a.x) * t},${b.y + (c.y - a.y) * t} ${c.x - (e.x - b.x) * t},${c.y - (e.y - b.y) * t} ${c.x},${c.y}`
  }
  return d
}

function medir() {
  const r = raiz.value?.getBoundingClientRect()
  const m = marca.value?.getBoundingClientRect()
  if (!r || !m || !piezas.value.length) return
  caja.value = { ancho: r.width, alto: r.height }
  const rel = (x: number, y: number) => ({ x: x - r.left, y: y - r.top })

  const inicio = rel(m.left + 6, m.top + m.height * 0.62)
  const centros = piezas.value.map((el) => {
    const b = el.getBoundingClientRect()
    return rel(b.left + b.width / 2, b.top + b.height / 2)
  })
  // El hilo termina en la nota «Cuatro proyectos, un mismo hilo».
  const n = nota.value?.firstElementChild?.getBoundingClientRect() ?? nota.value!.getBoundingClientRect()
  const final = rel(n.left - 12, n.top + n.height * 0.55)
  const primera = piezas.value[0].getBoundingClientRect()
  const apilado = primera.top > m.bottom + 120
  let camino
  if (apilado) {
    // Móvil: el texto va encima. El hilo baja por el margen derecho para no cruzarlo.
    const borde = r.width + Math.min(12, (window.innerWidth - r.width) / 2 - 4)
    const arriba = { x: borde, y: inicio.y + 24 }
    const abajo = { x: borde, y: rel(0, primera.top).y - 36 }
    camino = [inicio, arriba, abajo, ...centros, final]
  } else {
    // Escritorio: sale del titular con una curva natural hacia el muestrario.
    camino = [inicio, { x: inicio.x + (centros[0].x - inicio.x) * 0.5, y: inicio.y + 36 }, ...centros, final]
  }
  trazado.value = curva(camino)
  nudos.value = [inicio, final]
}

let observador: ResizeObserver | undefined
onMounted(() => {
  medir()
  // Las fuentes cambian la medida del titular al cargar.
  document.fonts?.ready.then(medir)
  observador = new ResizeObserver(() => medir())
  if (raiz.value) observador.observe(raiz.value)
})
onBeforeUnmount(() => observador?.disconnect())
</script>

<template>
  <section ref="raiz" class="portada contenedor" aria-labelledby="portada-titulo">
    <div class="portada__texto">
      <p class="portada__saludo">{{ portada.saludo }}</p>
      <h1 id="portada-titulo" class="portada__titular" tabindex="-1">
        <span v-for="(linea, i) in portada.titular" :key="i" class="portada__linea" :style="{ '--i': i }">
          {{ linea }}<span v-if="i === portada.titular.length - 1" :ref="(el) => (marca = el as HTMLElement)" class="portada__marca" aria-hidden="true"></span>
        </span>
      </h1>
      <p class="portada__entradilla">{{ texto }}</p>
      <div class="portada__acciones">
        <Boton :to="{ path: '/', hash: '#proyectos' }">
          {{ portada.botonProyectos }}
          <ArrowDown :size="18" :stroke-width="1.75" aria-hidden="true" />
        </Boton>
        <Boton :to="{ path: '/', hash: '#sobre-mi' }" variante="secundario">{{ portada.botonSobreMi }}</Boton>
      </div>
    </div>

    <svg
      class="portada__hilo"
      :viewBox="`0 0 ${caja.ancho} ${caja.alto}`"
      :width="caja.ancho"
      :height="caja.alto"
      aria-hidden="true"
      focusable="false"
    >
      <path v-if="trazado" :d="trazado" pathLength="1" class="portada__trazo" />
      <circle v-for="(n, i) in nudos" :key="i" :cx="n.x" :cy="n.y" r="4.5" class="portada__nudo" :data-final="i === 1" />
    </svg>

    <div class="portada__muestrario">
      <ul role="list" class="muestrario" aria-label="Un fragmento de cada proyecto">
        <li
          v-for="(f, i) in fragmentos"
          :key="f.slug"
          class="muestra"
          :style="{ '--i': i }"
          :data-pos="i"
        >
          <RouterLink :to="`/proyectos/${f.slug}`" class="muestra__enlace">
            <span :ref="(el) => (piezas[i] = el as HTMLElement)" class="muestra__pieza" aria-hidden="true">
              <component :is="f.componente" />
            </span>
            <span class="muestra__nombre">{{ f.proyecto!.nombre }}<span class="solo-lectores">: ver el proyecto</span></span>
          </RouterLink>
        </li>
      </ul>
      <p ref="nota" class="portada__nota nota"><span>{{ portada.nota }}</span></p>
    </div>
  </section>
</template>

<style>
.portada {
  position: relative;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: var(--calle);
  row-gap: var(--e-8);
  padding-block: clamp(2.5rem, 1rem + 6vw, 6.5rem) var(--e-seccion);
}

.portada__texto {
  position: relative;
  z-index: 2;
  grid-column: 1 / -1;
  align-self: center;
}

.portada__saludo {
  font-family: var(--fuente-texto);
  font-style: italic;
  font-size: var(--t-4);
  color: var(--texto-suave);
  margin-bottom: var(--e-4);
}

.portada__titular {
  font-size: var(--t-portada);
  font-weight: 760;
  letter-spacing: -0.035em;
  line-height: 0.96;
  font-variation-settings: 'opsz' 96;
  outline: none;
}

.portada__linea {
  display: block;
}

.portada__marca {
  display: inline-block;
  width: 0.08em;
  height: 0.2em;
}

.portada__entradilla {
  max-width: 38rem;
  margin-top: var(--e-6);
  font-family: var(--fuente-texto);
  font-size: var(--t-4);
  line-height: 1.55;
  color: var(--texto-suave);
}

.portada__acciones {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-3);
  margin-top: var(--e-6);
}

/* El hilo */
.portada__hilo {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}

.portada__trazo {
  fill: none;
  stroke: var(--hilo);
  stroke-width: var(--grosor-hilo);
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 0;
}

.portada__nudo {
  fill: var(--hilo);
}

.portada__nudo[data-final='true'] {
  fill: var(--fondo);
  stroke: var(--hilo);
  stroke-width: 2;
}

/* El muestrario: cuatro piezas sujetas al hilo */
.portada__muestrario {
  position: relative;
  z-index: 2;
  grid-column: 1 / -1;
}

.muestrario {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--e-5) var(--calle);
}

.muestra {
  --giro: 0deg;
}

.muestra[data-pos='0'] { --giro: -2deg; }
.muestra[data-pos='1'] { --giro: 1.5deg; margin-top: var(--e-6); }
.muestra[data-pos='2'] { --giro: 1deg; margin-top: calc(-1 * var(--e-4)); }
.muestra[data-pos='3'] { --giro: -1.5deg; margin-top: var(--e-4); }

.muestra__enlace {
  display: grid;
  gap: var(--e-2);
  text-decoration: none;
  border-radius: var(--radio-pieza);
}

.muestra__pieza {
  display: block;
  container-type: inline-size;
  aspect-ratio: 1;
  border-radius: var(--radio-pieza);
  overflow: hidden;
  box-shadow: 1px 1px 0 var(--relieve), 0 0 0 1px var(--relieve);
  transform: rotate(var(--giro));
  transition: transform var(--t-medio) var(--curva-salida);
}

.muestra__nombre {
  justify-self: start;
  padding-right: var(--e-2);
  background: var(--fondo);
  font-family: var(--fuente-texto);
  font-style: italic;
  font-size: var(--t-apoyo);
  color: var(--texto-suave);
  transition: color var(--t-rapido) ease;
}

@media (hover: hover) and (pointer: fine) {
  .muestra__enlace:hover .muestra__pieza {
    transform: rotate(0deg) translateY(-4px);
  }
  .muestra__enlace:hover .muestra__nombre {
    color: var(--accion);
  }
}

.muestra__enlace:active .muestra__pieza {
  transform: rotate(0deg) scale(0.98);
}

.portada__nota {
  margin-top: var(--e-6);
  text-align: right;
  font-size: var(--t-apoyo);
}

/* Escritorio: texto a la izquierda, muestrario a la derecha */
@media (min-width: 64rem) {
  .portada {
    min-height: min(52rem, calc(100dvh - var(--alto-cabecera)));
    align-items: center;
  }
  .portada__texto {
    grid-column: 1 / span 7;
  }
  .portada__muestrario {
    grid-column: 8 / -1;
    padding-left: var(--e-6);
  }
  .muestrario {
    gap: var(--e-6) var(--e-5);
  }
  .muestra[data-pos='1'] { margin-top: var(--e-8); }
  .muestra[data-pos='2'] { margin-top: calc(-1 * var(--e-6)); }
  .muestra[data-pos='3'] { margin-top: var(--e-5); }
}

@media (min-width: 64rem) and (max-width: 79.99rem) {
  .portada__muestrario {
    padding-left: 0;
  }
}

/* Movimiento: una sola secuencia al cargar */
@media (prefers-reduced-motion: no-preference) {
  .portada__linea,
  .portada__saludo,
  .portada__entradilla,
  .portada__acciones {
    animation: portada-sube 700ms var(--curva-salida) backwards;
    animation-delay: calc(var(--i, 0) * 70ms + 60ms);
  }
  .portada__saludo { --i: -0.5; }
  .portada__entradilla { --i: 3.5; }
  .portada__acciones { --i: 4.5; }

  .portada__trazo {
    stroke-dashoffset: 1;
    animation: portada-hilo var(--t-hilo) var(--curva-movimiento) 450ms forwards;
  }
  .portada__nudo {
    opacity: 0;
    animation: portada-aparece 200ms ease forwards;
    animation-delay: 420ms;
  }
  .portada__nudo[data-final='true'] {
    animation-delay: calc(var(--t-hilo) + 400ms);
  }

  /* Cada pieza se posa cuando el hilo llega a ella */
  .muestra__pieza {
    animation: portada-posa 620ms var(--curva-salida) backwards;
    animation-delay: calc(var(--i) * 300ms + 600ms);
  }
  .muestra__nombre {
    animation: portada-aparece 400ms ease backwards;
    animation-delay: calc(var(--i) * 300ms + 800ms);
  }
}

@media (prefers-reduced-motion: reduce) {
  .muestra__pieza,
  .muestra__nombre,
  .portada__texto > * {
    animation: portada-aparece 240ms ease backwards;
  }
}

@keyframes portada-sube {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
}

@keyframes portada-hilo {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes portada-aparece {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes portada-posa {
  from {
    opacity: 0;
    transform: rotate(calc(var(--giro) * 3)) translateY(12px) scale(0.97);
  }
}
</style>
