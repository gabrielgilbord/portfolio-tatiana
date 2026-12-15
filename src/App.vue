<script setup lang="ts">
import { RouterView } from 'vue-router'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
  <a href="#contenido" class="saltar">Saltar al contenido</a>
  <SiteHeader />
  <main id="contenido" tabindex="-1">
    <RouterView v-slot="{ Component, route }">
      <Transition name="pagina" mode="out-in">
        <component :is="Component" :key="route.name === 'proyecto' ? route.path : String(route.name)" />
      </Transition>
    </RouterView>
  </main>
  <SiteFooter />
</template>

<style>
#app {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
}

main {
  flex: 1;
  outline: none;
}

.saltar {
  position: fixed;
  top: var(--e-2);
  left: var(--e-2);
  z-index: var(--capa-saltar);
  padding: var(--e-3) var(--e-4);
  border-radius: var(--radio-control);
  background: var(--tinta);
  color: var(--papel);
  font-weight: 600;
  transform: translateY(-200%);
  transition: transform var(--t-rapido) var(--curva-salida);
}

.saltar:focus-visible {
  transform: none;
}

/* Cambio de página: la salida es instantánea para no retrasar nada */
.pagina-enter-active {
  transition:
    opacity 240ms var(--curva-salida),
    transform 240ms var(--curva-salida);
}
.pagina-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

@media (prefers-reduced-motion: reduce) {
  .pagina-enter-from {
    transform: none;
  }
}
</style>
