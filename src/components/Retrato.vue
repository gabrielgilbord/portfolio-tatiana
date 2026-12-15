<script setup lang="ts">
/**
 * Fotografía real de Tatiana, o un monograma mientras no la haya.
 * La foto se configura en src/data/portfolio.ts → persona.foto
 */
import { persona } from '@/data/portfolio'
import Imagen from './Imagen.vue'
</script>

<template>
  <figure class="retrato">
    <Imagen v-if="persona.foto" :imagen="persona.foto" sizes="(min-width: 1024px) 28vw, 80vw" class="retrato__foto" />
    <div v-else class="retrato__monograma" role="img" :aria-label="`Monograma de ${persona.nombre}`">
      <!-- La misma marca que el icono de la web: una T atravesada por el hilo -->
      <svg viewBox="0 0 100 125" class="retrato__marca" aria-hidden="true">
        <path d="M24 30h52v13H57v52H43V43H24z" class="retrato__t" />
        <path d="M-2 92c16-14 28 8 44-4s22-19 38-12 14 8 22 4" class="retrato__hilo" />
        <circle cx="96" cy="81" r="3.2" class="retrato__nudo" />
      </svg>
      <span class="retrato__iniciales" aria-hidden="true">{{ persona.iniciales }}</span>
    </div>
  </figure>
</template>

<style>
.retrato {
  position: relative;
  aspect-ratio: 3 / 2;
  border-radius: var(--radio-pieza);
  overflow: hidden;
  background: var(--superficie);
}

@media (min-width: 64rem) {
  .retrato {
    aspect-ratio: 4 / 5;
  }
}

.retrato__foto {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.retrato__monograma {
  position: relative;
  display: grid;
  place-items: center;
  height: 100%;
}

.retrato__marca {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.retrato__t {
  fill: var(--tinta);
}

.retrato__hilo {
  fill: none;
  stroke: var(--hilo);
  stroke-width: 2.4;
  stroke-linecap: round;
}

.retrato__nudo {
  fill: var(--hilo);
}

.retrato__iniciales {
  position: absolute;
  left: var(--e-4);
  bottom: var(--e-3);
  font-family: var(--fuente-texto);
  font-style: italic;
  font-size: var(--t-apoyo);
  color: var(--texto-suave);
}
</style>
