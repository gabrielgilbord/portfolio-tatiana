<script setup lang="ts">
/**
 * Botón o enlace con aspecto de botón.
 * - to: enlace interno (RouterLink) · href: enlace externo (se abre en otra pestaña) · ninguno: <button>
 */
import { computed } from 'vue'
import { RouterLink, type RouteLocationRaw } from 'vue-router'
import { ArrowUpRight } from '@lucide/vue'

const props = withDefaults(
  defineProps<{
    to?: RouteLocationRaw
    href?: string
    variante?: 'primario' | 'secundario' | 'sutil'
    externo?: boolean
  }>(),
  { variante: 'primario' },
)

const esExterno = computed(() => props.externo ?? !!props.href)
</script>

<template>
  <RouterLink v-if="to" :to="to" class="boton" :data-variante="variante">
    <slot />
  </RouterLink>
  <a
    v-else-if="href"
    :href="href"
    class="boton"
    :data-variante="variante"
    :target="esExterno ? '_blank' : undefined"
    :rel="esExterno ? 'noopener' : undefined"
  >
    <slot />
    <ArrowUpRight v-if="esExterno" class="boton__externo" :size="17" :stroke-width="1.75" aria-hidden="true" />
    <span v-if="esExterno" class="solo-lectores">(se abre en otra pestaña)</span>
  </a>
  <button v-else type="button" class="boton" :data-variante="variante">
    <slot />
  </button>
</template>

<style>
.boton {
  --b-fondo: var(--accion);
  --b-texto: var(--sobre-accion);
  --b-borde: var(--accion);

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--e-2);
  min-height: 2.875rem;
  padding: 0.6875rem 1.125rem;
  border: 1.5px solid var(--b-borde);
  border-radius: var(--radio-control);
  background: var(--b-fondo);
  color: var(--b-texto);
  font-family: var(--fuente);
  font-size: var(--t-apoyo);
  font-weight: 650;
  letter-spacing: 0.005em;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
  user-select: none;
  transition:
    transform var(--t-presion) var(--curva-salida),
    background-color var(--t-rapido) ease,
    border-color var(--t-rapido) ease,
    color var(--t-rapido) ease;
}

.boton svg {
  flex: none;
}

.boton:active {
  transform: scale(0.97);
}

.boton[data-variante='secundario'] {
  --b-fondo: transparent;
  --b-texto: var(--texto);
  --b-borde: var(--linea-fuerte);
}

.boton[data-variante='sutil'] {
  --b-fondo: transparent;
  --b-texto: var(--accion);
  --b-borde: transparent;
  padding-inline: var(--e-2);
}

@media (hover: hover) and (pointer: fine) {
  .boton[data-variante='primario']:hover {
    --b-fondo: var(--accion-activa);
    --b-borde: var(--accion-activa);
  }
  .boton[data-variante='secundario']:hover {
    --b-borde: var(--texto);
  }
  .boton[data-variante='sutil']:hover {
    --b-fondo: color-mix(in srgb, var(--accion) 8%, transparent);
  }
  .boton:hover .boton__externo {
    transform: translate(1px, -1px);
  }
}

.boton__externo {
  transition: transform var(--t-rapido) var(--curva-salida);
}

@media (prefers-reduced-motion: reduce) {
  .boton:active {
    transform: none;
  }
}
</style>
