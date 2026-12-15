<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import type { Imagen as TImagen } from '@/data/tipos'
import Imagen from './Imagen.vue'
import { datosImagen } from '@/composables/imagenes'

const props = defineProps<{ imagenes: TImagen[]; nombre: string }>()
const indice = ref(0)
const actual = computed(() => props.imagenes[indice.value])
const esMovil = computed(() => datosImagen(actual.value).tipo === 'movil')
const total = computed(() => props.imagenes.length)

function ir(i: number) {
  indice.value = (i + total.value) % total.value
}
function alPulsar(e: KeyboardEvent) {
  if (e.key === 'ArrowRight') { ir(indice.value + 1); e.preventDefault() }
  if (e.key === 'ArrowLeft') { ir(indice.value - 1); e.preventDefault() }
}
</script>

<template>
  <div class="galeria" role="region" :aria-label="`Capturas de ${nombre}`" aria-roledescription="galería" @keydown="alPulsar">
    <figure class="galeria__escenario">
      <div class="galeria__marco">
        <Transition name="galeria">
          <div :key="indice" class="galeria__vista" :data-movil="esMovil">
            <Imagen :imagen="actual" :prioridad="false" sizes="(min-width: 1024px) 70vw, 100vw" />
          </div>
        </Transition>
      </div>
      <figcaption class="galeria__pie">
        <span class="galeria__contador" aria-live="polite">{{ indice + 1 }} de {{ total }}</span>
        <span>{{ actual.pie ?? actual.alt }}</span>
      </figcaption>
    </figure>

    <div class="galeria__controles">
      <button type="button" class="galeria__flecha" aria-label="Captura anterior" @click="ir(indice - 1)">
        <ChevronLeft :size="20" :stroke-width="1.75" aria-hidden="true" />
      </button>
      <ul role="list" class="galeria__miniaturas">
        <li v-for="(img, i) in imagenes" :key="img.src">
          <button
            type="button"
            class="galeria__miniatura"
            :aria-label="`Ver captura ${i + 1}: ${img.pie ?? img.alt}`"
            :aria-current="i === indice ? 'true' : undefined"
            :data-movil="datosImagen(img).tipo === 'movil'"
            @click="ir(i)"
          >
            <Imagen :imagen="{ ...img, alt: '' }" sizes="120px" />
          </button>
        </li>
      </ul>
      <button type="button" class="galeria__flecha" aria-label="Captura siguiente" @click="ir(indice + 1)">
        <ChevronRight :size="20" :stroke-width="1.75" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>

<style>
.galeria__escenario {
  display: grid;
  gap: var(--e-3);
}

.galeria__marco {
  display: grid;
  aspect-ratio: 16 / 10;
  padding: clamp(0.75rem, 0.3rem + 2vw, 2rem);
  background: var(--p-fondo);
  border-radius: var(--radio-pieza);
  overflow: hidden;
}

.galeria__vista {
  grid-area: 1 / 1;
  display: grid;
  place-items: center;
  min-height: 0;
}

.galeria__vista img {
  max-height: 100%;
  width: auto;
  max-width: 100%;
  object-fit: contain;
  border-radius: var(--radio-pieza);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--p-tinta) 18%, transparent);
}

.galeria__vista[data-movil='true'] img {
  border: 4px solid var(--p-tinta);
  border-radius: 16px;
}

/* Fundido con un poco de desenfoque: se lee como un solo cambio */
.galeria-enter-active {
  transition: opacity 240ms ease, filter 240ms ease;
}
.galeria-leave-active {
  transition: opacity 160ms ease, filter 160ms ease;
}
.galeria-enter-from,
.galeria-leave-to {
  opacity: 0;
  filter: blur(2px);
}

@media (prefers-reduced-motion: reduce) {
  .galeria-enter-from,
  .galeria-leave-to {
    filter: none;
  }
}

.galeria__pie {
  display: flex;
  gap: var(--e-3);
  font-size: var(--t-apoyo);
  color: var(--texto-suave);
}

.galeria__contador {
  flex: none;
  font-weight: 600;
  color: var(--texto);
  font-variant-numeric: tabular-nums;
}

.galeria__controles {
  display: flex;
  align-items: center;
  gap: var(--e-2);
  margin-top: var(--e-4);
}

.galeria__flecha {
  flex: none;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1.5px solid var(--linea-fuerte);
  border-radius: var(--radio-control);
  background: transparent;
  transition: transform var(--t-presion) var(--curva-salida), border-color var(--t-rapido) ease;
}

.galeria__flecha:active {
  transform: scale(0.95);
}

@media (hover: hover) and (pointer: fine) {
  .galeria__flecha:hover {
    border-color: var(--texto);
  }
}

.galeria__miniaturas {
  display: flex;
  gap: var(--e-2);
  overflow-x: auto;
  padding: 4px;
  scrollbar-width: thin;
}

.galeria__miniatura {
  display: block;
  width: 88px;
  height: 56px;
  padding: 0;
  border: 0;
  border-radius: var(--radio-pieza);
  overflow: hidden;
  background: var(--p-fondo);
  opacity: 0.62;
  outline-offset: 2px;
  transition: opacity var(--t-rapido) ease;
}

.galeria__miniatura img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
}

.galeria__miniatura[data-movil='true'] img {
  object-fit: contain;
}

.galeria__miniatura[aria-current='true'] {
  opacity: 1;
  box-shadow: 0 0 0 2px var(--fondo), 0 0 0 4px var(--hilo);
}

@media (hover: hover) and (pointer: fine) {
  .galeria__miniatura:hover {
    opacity: 1;
  }
}
</style>
