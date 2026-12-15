<script setup lang="ts">
/**
 * La web publicada del proyecto, dentro de la ficha.
 * No se carga hasta que se pide: así la ficha es rápida y no consume datos de más.
 * Como es la web en línea, siempre muestra la última versión.
 */
import { ref } from 'vue'
import { Monitor, Smartphone, Play } from '@lucide/vue'
import Boton from './Boton.vue'

const props = defineProps<{ url: string; nombre: string; aviso?: string }>()
const cargada = ref(false)
const dispositivo = ref<'escritorio' | 'movil'>('escritorio')
const host = new URL(props.url).host
</script>

<template>
  <div class="demo" :data-dispositivo="dispositivo">
    <div class="demo__barra">
      <div class="demo__segmento" role="group" aria-label="Tamaño de la vista">
        <button type="button" :aria-pressed="dispositivo === 'escritorio'" @click="dispositivo = 'escritorio'">
          <Monitor :size="17" :stroke-width="1.75" aria-hidden="true" /> Escritorio
        </button>
        <button type="button" :aria-pressed="dispositivo === 'movil'" @click="dispositivo = 'movil'">
          <Smartphone :size="17" :stroke-width="1.75" aria-hidden="true" /> Móvil
        </button>
      </div>
      <Boton :href="url" variante="sutil">Abrir en otra pestaña</Boton>
    </div>

    <div class="demo__marco">
      <iframe
        v-if="cargada"
        :src="url"
        :title="`${nombre}, versión publicada`"
        class="demo__iframe"
        loading="lazy"
        referrerpolicy="no-referrer"
        allow="clipboard-write"
      ></iframe>
      <div v-else class="demo__portada">
        <p class="demo__texto">
          Carga aquí la web publicada de {{ nombre }}. Es la versión que está en línea ahora mismo, en
          <span class="demo__host">{{ host }}</span>.
        </p>
        <p v-if="aviso" class="demo__aviso nota">{{ aviso }}</p>
        <button type="button" class="boton" data-variante="primario" @click="cargada = true">
          <Play :size="17" :stroke-width="1.75" aria-hidden="true" />
          Cargar la web aquí
        </button>
      </div>
    </div>
  </div>
</template>

<style>
.demo__barra {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--e-3);
  margin-bottom: var(--e-3);
}

.demo__segmento {
  display: inline-flex;
  padding: 3px;
  border: 1px solid var(--linea-fuerte);
  border-radius: calc(var(--radio-control) + 3px);
}

.demo__segmento button {
  display: inline-flex;
  align-items: center;
  gap: var(--e-2);
  min-height: 40px;
  padding: 0 var(--e-4);
  border: 0;
  border-radius: var(--radio-control);
  background: transparent;
  font-size: var(--t-apoyo);
  font-weight: 600;
  color: var(--texto-suave);
  transition: background-color var(--t-rapido) ease, color var(--t-rapido) ease, transform var(--t-presion) var(--curva-salida);
}

.demo__segmento button:active {
  transform: scale(0.97);
}

.demo__segmento button[aria-pressed='true'] {
  background: var(--tinta);
  color: var(--papel);
}

.demo__marco {
  display: grid;
  place-items: center;
  height: min(78dvh, 50rem);
  background: var(--p-fondo);
  border-radius: var(--radio-pieza);
  overflow: hidden;
}

.demo__iframe {
  width: 100%;
  height: 100%;
  border: 0;
  background: #fff;
  transition: width var(--t-medio) var(--curva-movimiento);
}

.demo[data-dispositivo='movil'] .demo__iframe {
  width: min(390px, 100%);
  height: calc(100% - 2rem);
  border: 5px solid var(--p-tinta);
  border-radius: 20px;
}

.demo__portada {
  display: grid;
  justify-items: center;
  gap: var(--e-4);
  max-width: 30rem;
  padding: var(--e-5);
  text-align: center;
  color: var(--p-tinta);
}

.demo__texto {
  font-family: var(--fuente-texto);
  font-size: var(--t-4);
  line-height: 1.45;
}

.demo__host {
  font-weight: 600;
  overflow-wrap: anywhere;
}

.demo__aviso {
  color: color-mix(in srgb, var(--p-tinta) 80%, var(--p-fondo));
  font-size: var(--t-apoyo);
}

.demo__portada .boton {
  --b-fondo: var(--p-acento);
  --b-borde: var(--p-acento);
  --b-texto: var(--p-sobre-acento);
}

@media (max-width: 40rem) {
  .demo__marco {
    height: 70dvh;
  }
}
</style>
