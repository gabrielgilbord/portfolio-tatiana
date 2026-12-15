<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Proyecto } from '@/data/tipos'
import Boton from './Boton.vue'
import Imagen from './Imagen.vue'
import EstadoProyecto from './EstadoProyecto.vue'
import ActividadProyecto from './ActividadProyecto.vue'
import { vAparece } from '@/composables/vAparece'

withDefaults(
  defineProps<{
    proyecto: Proyecto
    variante?: 'destacado' | 'fila' | 'breve'
    invertido?: boolean
    nivel?: 'h3' | 'h4'
  }>(),
  { variante: 'fila', nivel: 'h3' },
)
</script>

<template>
  <article
    class="tarjeta"
    :data-variante="variante"
    :data-invertido="invertido"
    :data-proyecto="proyecto.slug"
    :aria-labelledby="`t-${proyecto.slug}`"
  >
    <RouterLink
      :to="`/proyectos/${proyecto.slug}`"
      class="tarjeta__lamina"
      tabindex="-1"
      aria-hidden="true"
      v-aparece
    >
      <span class="tarjeta__pantalla">
        <Imagen
          :imagen="proyecto.imagenes.principal"
          :sizes="variante === 'destacado' ? '(min-width: 1024px) 58vw, 92vw' : '(min-width: 1024px) 50vw, 92vw'"
        />
      </span>
      <span v-if="proyecto.imagenes.movil && variante !== 'breve'" class="tarjeta__movil">
        <Imagen :imagen="proyecto.imagenes.movil" sizes="(min-width: 1024px) 12vw, 26vw" />
      </span>
    </RouterLink>

    <div class="tarjeta__texto">
      <p class="tarjeta__meta">
        <span>{{ proyecto.categoria }}</span>
        <EstadoProyecto :tipo="proyecto.estado.tipo" />
      </p>
      <component :is="nivel" :id="`t-${proyecto.slug}`" class="tarjeta__nombre">
        <RouterLink :to="`/proyectos/${proyecto.slug}`">{{ proyecto.nombre }}</RouterLink>
      </component>
      <p class="tarjeta__lema">{{ proyecto.lema }}</p>
      <p class="tarjeta__resumen">{{ proyecto.resumen }}</p>
      <p class="tarjeta__tecnologias">
        <span class="solo-lectores">Tecnologías: </span>{{ proyecto.tecnologias.join(', ') }}
      </p>
      <ActividadProyecto :repositorio="proyecto.repositorio" />
      <div class="tarjeta__acciones">
        <Boton :to="`/proyectos/${proyecto.slug}`" :variante="variante === 'breve' ? 'secundario' : 'primario'">
          Ver el caso de estudio<span class="solo-lectores"> de {{ proyecto.nombre }}</span>
        </Boton>
        <Boton v-if="proyecto.demo" :href="proyecto.demo" variante="sutil">
          Abrir la web<span class="solo-lectores"> de {{ proyecto.nombre }}</span>
        </Boton>
      </div>
    </div>
  </article>
</template>

<style>
.tarjeta {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: var(--calle);
  row-gap: var(--e-5);
  align-items: center;
}

/* La lámina: la tela del proyecto con sus capturas encima */
.tarjeta__lamina {
  position: relative;
  grid-column: 1 / -1;
  display: block;
  padding: clamp(1rem, 0.4rem + 3vw, 3rem);
  padding-right: clamp(2.5rem, 1rem + 9vw, 8rem);
  background: var(--p-fondo);
  border-radius: var(--radio-pieza);
  overflow: hidden;
}

.tarjeta__pantalla {
  display: block;
  border-radius: var(--radio-pieza);
  overflow: hidden;
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--p-tinta) 18%, transparent), 2px 2px 0 color-mix(in srgb, var(--p-tinta) 14%, transparent);
  transition: transform 500ms var(--curva-salida);
}

.tarjeta__movil {
  position: absolute;
  right: clamp(0.75rem, 0.2rem + 2vw, 2rem);
  bottom: clamp(0.75rem, 0.2rem + 2vw, 2rem);
  width: clamp(4.5rem, 2rem + 11vw, 10rem);
  border: clamp(3px, 0.4vw, 5px) solid var(--p-tinta);
  border-radius: clamp(10px, 1.4vw, 18px);
  overflow: hidden;
  background: var(--p-tinta);
  transition: transform 500ms var(--curva-salida);
}

@media (hover: hover) and (pointer: fine) {
  .tarjeta:has(.tarjeta__nombre a:hover) .tarjeta__pantalla,
  .tarjeta__lamina:hover .tarjeta__pantalla {
    transform: translateY(-4px);
  }
  .tarjeta:has(.tarjeta__nombre a:hover) .tarjeta__movil,
  .tarjeta__lamina:hover .tarjeta__movil {
    transform: translateY(-8px);
  }
}

/* Aparición: las capturas se descubren de abajo arriba, una sola vez */
@media (prefers-reduced-motion: no-preference) {
  .tarjeta__lamina[data-visible] .tarjeta__pantalla,
  .tarjeta__lamina[data-visible] .tarjeta__movil {
    transition:
      clip-path 900ms var(--curva-salida),
      transform 500ms var(--curva-salida);
  }
  .tarjeta__lamina[data-visible] .tarjeta__movil {
    transition-delay: 160ms, 0ms;
  }
  .tarjeta__lamina[data-visible='false'] .tarjeta__pantalla,
  .tarjeta__lamina[data-visible='false'] .tarjeta__movil {
    clip-path: inset(100% 0 0 0);
  }
  .tarjeta__lamina[data-visible='true'] .tarjeta__pantalla,
  .tarjeta__lamina[data-visible='true'] .tarjeta__movil {
    clip-path: inset(0 0 0 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .tarjeta__lamina[data-visible] .tarjeta__pantalla {
    transition: opacity 300ms ease;
  }
  .tarjeta__lamina[data-visible='false'] .tarjeta__pantalla {
    opacity: 0;
  }
}

/* Texto */
.tarjeta__texto {
  grid-column: 1 / -1;
  max-width: 36rem;
}

.tarjeta__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--e-3);
  font-size: var(--t-apoyo);
  color: var(--texto-suave);
}

.tarjeta__nombre {
  margin-top: var(--e-4);
  font-family: var(--p-fuente);
  font-weight: var(--p-peso);
  font-size: var(--t-2);
  letter-spacing: -0.02em;
  line-height: 1;
}

.tarjeta__nombre a {
  text-decoration: none;
  background: linear-gradient(var(--hilo), var(--hilo)) left 100% / 0 2px no-repeat;
  transition: background-size var(--t-medio) var(--curva-salida);
}

@media (hover: hover) and (pointer: fine) {
  .tarjeta__nombre a:hover {
    background-size: 100% 2px;
  }
}

.tarjeta__lema {
  margin-top: var(--e-3);
  font-family: var(--fuente-texto);
  font-style: italic;
  font-size: var(--t-4);
  line-height: 1.35;
}

.tarjeta__resumen {
  margin-top: var(--e-4);
  font-family: var(--fuente-texto);
  line-height: 1.6;
}

.tarjeta__tecnologias {
  margin-top: var(--e-4);
  font-size: var(--t-apoyo);
  color: var(--texto-suave);
}

.tarjeta .actividad {
  margin-top: var(--e-2);
}

.tarjeta__acciones {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-2) var(--e-3);
  margin-top: var(--e-5);
}

/* Destacado: lámina ancha, más aire */
.tarjeta[data-variante='destacado'] .tarjeta__nombre {
  font-size: var(--t-1);
}

/* Breve: trabajos para otras personas */
.tarjeta[data-variante='breve'] .tarjeta__lamina {
  padding-right: clamp(1rem, 0.4rem + 3vw, 3rem);
}
.tarjeta[data-variante='breve'] .tarjeta__nombre {
  font-size: var(--t-3);
}

@media (min-width: 64rem) {
  .tarjeta {
    row-gap: 0;
  }
  .tarjeta[data-variante='destacado'] .tarjeta__lamina {
    grid-column: 1 / span 8;
  }
  .tarjeta[data-variante='destacado'] .tarjeta__texto {
    grid-column: 9 / -1;
  }
  .tarjeta[data-variante='fila'] .tarjeta__lamina {
    grid-column: 1 / span 7;
  }
  .tarjeta[data-variante='fila'] .tarjeta__texto {
    grid-column: 9 / -1;
  }
  .tarjeta[data-variante='fila'][data-invertido='true'] .tarjeta__lamina {
    grid-column: 6 / -1;
    grid-row: 1;
  }
  .tarjeta[data-variante='fila'][data-invertido='true'] .tarjeta__texto {
    grid-column: 1 / span 4;
    grid-row: 1;
  }
  .tarjeta[data-variante='breve'] .tarjeta__lamina {
    grid-column: 1 / span 5;
  }
  .tarjeta[data-variante='breve'] .tarjeta__texto {
    grid-column: 7 / -1;
  }
}
</style>
