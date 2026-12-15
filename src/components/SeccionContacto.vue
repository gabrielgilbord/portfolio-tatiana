<script setup lang="ts">
import { computed } from 'vue'
import { Mail } from '@lucide/vue'
import Boton from './Boton.vue'
import { contacto, enlaces, persona } from '@/data/portfolio'
import { proyectosVisibles } from '@/data/proyectos'

/** Solo los enlaces configurados: nunca un botón que no lleve a ningún sitio. */
const perfiles = computed(() =>
  [
    { nombre: 'LinkedIn', url: enlaces.linkedin },
    { nombre: 'GitHub', url: enlaces.github },
    ...enlaces.otros,
  ].filter((e) => /^https?:\/\//.test(e.url)),
)
const email = computed(() => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enlaces.email) ? enlaces.email : ''))
const conDemo = proyectosVisibles.filter((p) => p.demo)
</script>

<template>
  <section id="contacto" class="contacto" aria-labelledby="contacto-titulo">
    <div class="contenedor contacto__caja">
      <h2 id="contacto-titulo" class="contacto__titulo">{{ contacto.titulo }}</h2>
      <p class="contacto__texto">{{ contacto.texto }}</p>

      <div v-if="email || perfiles.length" class="contacto__acciones">
        <Boton v-if="email" :href="`mailto:${email}`" :externo="false">
          <Mail :size="18" :stroke-width="1.75" aria-hidden="true" />
          Escribir a {{ persona.nombreCorto }}
        </Boton>
        <Boton v-for="p in perfiles" :key="p.nombre" :href="p.url" variante="secundario">{{ p.nombre }}</Boton>
      </div>

      <div v-else class="contacto__alternativa">
        <p class="nota">{{ contacto.sinEnlaces }}</p>
        <ul role="list" class="contacto__demos">
          <li v-for="p in conDemo" :key="p.slug">
            <a :href="p.demo" class="enlace" target="_blank" rel="noopener">{{ p.nombre }}<span class="solo-lectores"> (se abre en otra pestaña)</span></a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style>
.contacto {
  padding-block: var(--e-seccion);
  background: var(--tinta);
  color: var(--papel);
  --texto-suave: color-mix(in srgb, var(--papel) 74%, var(--tinta));
  --accion: #aeb8ff;
  --accion-activa: #c9d0ff;
  --sobre-accion: var(--tinta);
  --linea-fuerte: color-mix(in srgb, var(--papel) 45%, transparent);
  --texto: var(--papel);
  --foco: #aeb8ff;
}

.contacto__caja {
  display: grid;
  justify-items: center;
  text-align: center;
}

.contacto__titulo {
  font-size: var(--t-1);
  max-width: 18ch;
  letter-spacing: -0.03em;
}

.contacto__texto {
  max-width: 34rem;
  margin-top: var(--e-5);
  font-family: var(--fuente-texto);
  font-size: var(--t-4);
  line-height: 1.5;
  color: var(--texto-suave);
}

.contacto__acciones {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--e-3);
  margin-top: var(--e-7);
}

.contacto__alternativa {
  margin-top: var(--e-7);
}

.contacto__demos {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--e-2) var(--e-5);
  margin-top: var(--e-4);
}

.contacto__demos a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}
</style>
