<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, X } from '@lucide/vue'
import { persona } from '@/data/portfolio'
import { useSeccionActiva } from '@/composables/useSeccionActiva'

const enlaces = [
  { id: 'proyectos', texto: 'Proyectos' },
  { id: 'sobre-mi', texto: 'Sobre mí' },
  { id: 'proceso', texto: 'Cómo trabajo' },
  { id: 'contacto', texto: 'Contacto' },
]

const ruta = useRoute()
const seccion = useSeccionActiva(enlaces.map((e) => e.id))
const activa = computed(() => {
  if (ruta.name === 'proyecto') return 'proyectos'
  if (ruta.name === 'inicio') return seccion.value
  return null
})

const abierto = ref(false)
const boton = ref<HTMLButtonElement>()
const panel = ref<HTMLElement>()

function abrir() {
  abierto.value = true
  nextTick(() => panel.value?.querySelector<HTMLElement>('a')?.focus())
}
function cerrar(devolverFoco = true) {
  if (!abierto.value) return
  abierto.value = false
  if (devolverFoco) boton.value?.focus()
}
function alPulsarTecla(e: KeyboardEvent) {
  if (e.key === 'Escape') cerrar()
}

watch(abierto, (v) => {
  document.documentElement.style.overflow = v ? 'hidden' : ''
  if (v) addEventListener('keydown', alPulsarTecla)
  else removeEventListener('keydown', alPulsarTecla)
})
watch(() => ruta.fullPath, () => cerrar(false))
onBeforeUnmount(() => {
  document.documentElement.style.overflow = ''
  removeEventListener('keydown', alPulsarTecla)
})
</script>

<template>
  <header class="cabecera">
    <div class="cabecera__fila contenedor">
      <RouterLink to="/" class="marca" :aria-label="`${persona.nombre}, inicio`">
        <span class="marca__nombre">{{ persona.nombre.split(' ').slice(0, 2).join(' ') }}</span>
        <span class="marca__nudo" aria-hidden="true"></span>
      </RouterLink>

      <nav class="nav" aria-label="Principal">
        <ul role="list" class="nav__lista">
          <li v-for="e in enlaces" :key="e.id">
            <RouterLink
              :to="{ path: '/', hash: `#${e.id}` }"
              class="nav__enlace"
              :aria-current="activa === e.id ? 'true' : undefined"
              :data-activo="activa === e.id"
            >
              {{ e.texto }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <button
        ref="boton"
        type="button"
        class="menu-boton"
        :aria-expanded="abierto"
        aria-controls="menu-movil"
        @click="abierto ? cerrar() : abrir()"
      >
        <component :is="abierto ? X : Menu" :size="20" :stroke-width="1.75" aria-hidden="true" />
        {{ abierto ? 'Cerrar' : 'Menú' }}
      </button>
    </div>

    <Transition name="menu">
      <div v-show="abierto" id="menu-movil" ref="panel" class="menu-movil">
        <nav aria-label="Principal en móvil" class="contenedor">
          <ul role="list">
            <li v-for="(e, i) in enlaces" :key="e.id" :style="{ '--i': i }">
              <RouterLink
                :to="{ path: '/', hash: `#${e.id}` }"
                class="menu-movil__enlace"
                :aria-current="activa === e.id ? 'true' : undefined"
                @click="cerrar(false)"
              >
                {{ e.texto }}
              </RouterLink>
            </li>
          </ul>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<style>
.cabecera {
  position: sticky;
  top: 0;
  z-index: var(--capa-cabecera);
  background: var(--fondo);
  border-bottom: 1px solid var(--linea);
}

.cabecera__fila {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--e-5);
  height: var(--alto-cabecera);
}

/* Wordmark: el nombre y un nudo de hilo */
.marca {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 44px;
  font-size: 1.1875rem;
  font-weight: 750;
  letter-spacing: -0.025em;
  text-decoration: none;
  font-variation-settings: 'opsz' 32;
}

.marca__nudo {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: var(--hilo);
  transform: translateY(0.18em);
  transition: transform var(--t-medio) var(--curva-salida);
}

@media (hover: hover) and (pointer: fine) {
  .marca:hover .marca__nudo {
    transform: translate(0.2em, 0.18em);
  }
}

/* Navegación de escritorio */
.nav__lista {
  display: flex;
  gap: var(--e-1);
}

.nav__enlace {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding-inline: var(--e-3);
  font-size: var(--t-apoyo);
  font-weight: 550;
  text-decoration: none;
  color: var(--texto-suave);
  transition: color var(--t-rapido) ease;
}

/* El indicador es un tramo de hilo que se tensa bajo la sección activa */
.nav__enlace::after {
  content: '';
  position: absolute;
  left: var(--e-3);
  right: var(--e-3);
  bottom: 0.55rem;
  height: var(--grosor-hilo);
  border-radius: 2px;
  background: var(--hilo);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform var(--t-medio) var(--curva-salida);
}

.nav__enlace[data-activo='true'] {
  color: var(--texto);
}

.nav__enlace[data-activo='true']::after {
  transform: scaleX(1);
}

@media (hover: hover) and (pointer: fine) {
  .nav__enlace:hover {
    color: var(--texto);
  }
}

/* Botón de menú (solo móvil) */
.menu-boton {
  display: none;
  align-items: center;
  gap: var(--e-2);
  min-height: 44px;
  padding: 0 var(--e-3);
  margin-right: calc(-1 * var(--e-3));
  border: 0;
  border-radius: var(--radio-control);
  background: transparent;
  font-size: var(--t-apoyo);
  font-weight: 600;
  transition: transform var(--t-presion) var(--curva-salida);
}

.menu-boton:active {
  transform: scale(0.97);
}

.menu-movil {
  position: fixed;
  inset: var(--alto-cabecera) 0 0;
  z-index: var(--capa-menu);
  padding-block: var(--e-6);
  background: var(--fondo);
  overflow-y: auto;
}

.menu-movil ul {
  display: grid;
  gap: var(--e-1);
}

.menu-movil__enlace {
  display: flex;
  align-items: center;
  min-height: 3.5rem;
  border-bottom: 1px solid var(--linea);
  font-size: var(--t-2);
  font-weight: 700;
  letter-spacing: -0.025em;
  text-decoration: none;
}

.menu-movil__enlace[aria-current='true'] {
  text-decoration: underline;
  text-decoration-color: var(--tiza);
  text-decoration-thickness: 0.18em;
  text-underline-offset: 0.18em;
}

/* Entrada y salida del menú: más rápida al cerrar */
.menu-enter-active {
  transition:
    opacity var(--t-medio) var(--curva-cajon),
    transform var(--t-medio) var(--curva-cajon);
}
.menu-leave-active {
  transition:
    opacity var(--t-salida) ease,
    transform var(--t-salida) ease;
}
.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-0.5rem);
}

.menu-enter-active li {
  transition:
    opacity var(--t-medio) var(--curva-salida),
    transform var(--t-medio) var(--curva-salida);
  transition-delay: calc(var(--i) * 35ms + 40ms);
}
.menu-enter-from li {
  opacity: 0;
  transform: translateY(0.375rem);
}

@media (prefers-reduced-motion: reduce) {
  .menu-enter-from,
  .menu-leave-to,
  .menu-enter-from li {
    transform: none;
  }
}

@media (max-width: 47.99rem) {
  .nav {
    display: none;
  }
  .menu-boton {
    display: inline-flex;
  }
}

@media (min-width: 48rem) {
  .menu-movil {
    display: none !important;
  }
}
</style>
