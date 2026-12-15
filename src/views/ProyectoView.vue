<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowLeft, ArrowRight } from '@lucide/vue'
import Boton from '@/components/Boton.vue'
import Imagen from '@/components/Imagen.vue'
import EstadoProyecto from '@/components/EstadoProyecto.vue'
import ActividadProyecto from '@/components/ActividadProyecto.vue'
import GaleriaCapturas from '@/components/GaleriaCapturas.vue'
import DemoEnVivo from '@/components/DemoEnVivo.vue'
import { buscarProyecto, proyectosVisibles } from '@/data/proyectos'
import { persona } from '@/data/portfolio'
import type { EstadoFuncion } from '@/data/tipos'
import { ponerMeta } from '@/composables/useMeta'
import { useSeccionActiva } from '@/composables/useSeccionActiva'

const props = defineProps<{ slug: string }>()
const p = computed(() => buscarProyecto(props.slug)!)

const siguiente = computed(() => {
  const i = proyectosVisibles.findIndex((x) => x.slug === props.slug)
  return proyectosVisibles[(i + 1) % proyectosVisibles.length]
})

watchEffect(() => {
  ponerMeta({
    titulo: `${p.value.nombre} — ${persona.nombre}`,
    descripcion: `${p.value.lema}. ${p.value.resumen}`,
    ruta: `/proyectos/${p.value.slug}`,
    imagen: `og/${p.value.slug}.jpg`,
  })
})

const nombresFuncion: Record<EstadoFuncion, string> = {
  funciona: 'Funciona',
  demostracion: 'Demostración',
  pendiente: 'Pendiente',
  concepto: 'Concepto',
}
const estadosUsados = computed(() => [...new Set(p.value.caso.funciones.map((f) => f.estado))])

const indice = computed(() =>
  [
    { id: 'resumen', texto: 'Resumen' },
    { id: 'problema', texto: 'Problema y objetivo' },
    { id: 'decisiones', texto: 'Decisiones de diseño' },
    { id: 'funciones', texto: 'Qué hace' },
    { id: 'capturas', texto: 'Capturas' },
    p.value.incrustable && p.value.demo ? { id: 'probar', texto: 'Pruébala aquí' } : null,
    p.value.caso.aprendizajes.length ? { id: 'aprendizajes', texto: 'Lo que aprendí' } : null,
    { id: 'estado', texto: 'Estado y enlaces' },
  ].filter((x): x is { id: string; texto: string } => !!x),
)
const activa = useSeccionActiva(indice.value.map((x) => x.id))
</script>

<template>
  <article class="caso" :data-proyecto="p.slug">
    <!-- Cabecera con la identidad del proyecto -->
    <header class="caso__cabecera">
      <div class="contenedor caso__cabecera-rejilla">
        <nav aria-label="Migas de pan" class="caso__migas">
          <RouterLink :to="{ path: '/', hash: '#proyectos' }" class="caso__volver">
            <ArrowLeft :size="17" :stroke-width="1.75" aria-hidden="true" />
            Proyectos
          </RouterLink>
        </nav>
        <p class="caso__meta">
          <span>{{ p.categoria }}</span>
          <span aria-hidden="true" class="caso__sep"></span>
          <span>{{ p.tipo }}</span>
          <EstadoProyecto :tipo="p.estado.tipo" />
        </p>
        <h1 class="caso__titulo" tabindex="-1">{{ p.nombre }}</h1>
        <p class="caso__lema">{{ p.lema }}</p>
        <div class="caso__acciones">
          <Boton v-if="p.demo" :href="p.demo" class="caso__boton-demo">Abrir la web publicada</Boton>
          <Boton v-if="p.codigo" :href="p.codigo" variante="secundario" class="caso__boton-codigo">Ver el código</Boton>
        </div>
        <ActividadProyecto :repositorio="p.repositorio" detallado />
      </div>
    </header>

    <div class="caso__lamina contenedor">
      <div class="caso__pantalla">
        <Imagen :imagen="p.imagenes.principal" prioridad sizes="(min-width: 1320px) 1100px, 92vw" />
      </div>
      <div v-if="p.imagenes.movil" class="caso__movil">
        <Imagen :imagen="p.imagenes.movil" prioridad sizes="(min-width: 1024px) 220px, 30vw" />
      </div>
    </div>

    <div class="contenedor caso__cuerpo">
      <nav class="caso__indice" aria-label="En esta ficha">
        <p class="caso__indice-titulo">En esta ficha</p>
        <ul role="list">
          <li v-for="s in indice" :key="s.id">
            <a :href="`#${s.id}`" :aria-current="activa === s.id ? 'true' : undefined">{{ s.texto }}</a>
          </li>
        </ul>
      </nav>

      <div class="caso__contenido">
        <!-- 1 y 2. Introducción y resumen -->
        <section id="resumen" class="bloque" aria-labelledby="h-resumen">
          <h2 id="h-resumen" class="bloque__titulo">Resumen</h2>
          <p class="caso__intro">{{ p.caso.introduccion }}</p>
          <dl class="ficha">
            <div><dt>Categoría</dt><dd>{{ p.categoria }}</dd></div>
            <div><dt>Tipo</dt><dd>{{ p.tipo }}</dd></div>
            <div><dt>Mi papel</dt><dd>{{ p.caso.rol }}</dd></div>
            <div><dt>Tecnologías</dt><dd>{{ p.tecnologias.join(', ') }}</dd></div>
            <div v-if="p.caso.publico"><dt>Para quién</dt><dd>{{ p.caso.publico }}</dd></div>
          </dl>
        </section>

        <!-- 3 y 4. Problema y objetivo -->
        <section id="problema" class="bloque bloque--pareja" aria-label="Problema y objetivo">
          <div>
            <h2 class="bloque__titulo">El problema</h2>
            <p class="prosa">{{ p.caso.problema }}</p>
          </div>
          <div>
            <h2 class="bloque__titulo">El objetivo</h2>
            <p class="prosa">{{ p.caso.objetivo }}</p>
          </div>
        </section>

        <!-- 6. Decisiones de diseño -->
        <section id="decisiones" class="bloque" aria-labelledby="h-decisiones">
          <h2 id="h-decisiones" class="bloque__titulo">Decisiones de diseño</h2>
          <ul role="list" class="decisiones">
            <li v-for="d in p.caso.decisiones" :key="d.titulo" class="decision">
              <h3 class="decision__titulo">{{ d.titulo }}</h3>
              <p>{{ d.texto }}</p>
            </li>
          </ul>
        </section>

        <!-- 7. Funcionalidades, con su estado real -->
        <section id="funciones" class="bloque" aria-labelledby="h-funciones">
          <h2 id="h-funciones" class="bloque__titulo">Qué hace</h2>
          <ul role="list" class="funciones">
            <li v-for="f in p.caso.funciones" :key="f.texto" class="funcion">
              <span class="funcion__estado" :data-estado="f.estado">{{ nombresFuncion[f.estado] }}</span>
              <span class="funcion__texto">
                {{ f.texto }}
                <span v-if="f.nota" class="funcion__nota">{{ f.nota }}</span>
              </span>
            </li>
          </ul>
          <p v-if="estadosUsados.length > 1" class="leyenda nota">
            Borde continuo: implementado. Discontinuo: solo como demostración o por hacer.
          </p>

          <div v-for="x in p.caso.extras" :key="x.titulo" class="extra">
            <h3 class="extra__titulo">{{ x.titulo }}</h3>
            <ul role="list" class="extra__lista">
              <li v-for="(punto, i) in x.puntos" :key="i">{{ punto }}</li>
            </ul>
          </div>
        </section>

        <!-- 8. Capturas -->
        <section id="capturas" class="bloque" aria-labelledby="h-capturas">
          <h2 id="h-capturas" class="bloque__titulo">Capturas</h2>
          <GaleriaCapturas :imagenes="p.caso.capturas" :nombre="p.nombre" />
          <p v-if="p.caso.aviso" class="caso__aviso nota">{{ p.caso.aviso }}</p>
        </section>

        <section v-if="p.incrustable && p.demo" id="probar" class="bloque" aria-labelledby="h-probar">
          <h2 id="h-probar" class="bloque__titulo">Pruébala aquí</h2>
          <DemoEnVivo :url="p.demo" :nombre="p.nombre" :aviso="p.estado.tipo !== 'publicado' ? p.estado.texto : undefined" />
        </section>

        <section v-if="p.caso.proceso?.length" class="bloque" aria-labelledby="h-proceso">
          <h2 id="h-proceso" class="bloque__titulo">Cómo lo construí</h2>
          <ol class="proceso-caso">
            <li v-for="(paso, i) in p.caso.proceso" :key="i">{{ paso }}</li>
          </ol>
        </section>

        <!-- 10. Aprendizajes -->
        <section v-if="p.caso.aprendizajes.length" id="aprendizajes" class="bloque" aria-labelledby="h-aprendizajes">
          <h2 id="h-aprendizajes" class="bloque__titulo">Lo que aprendí</h2>
          <ul role="list" class="aprendizajes">
            <li v-for="(a, i) in p.caso.aprendizajes" :key="i">{{ a }}</li>
          </ul>
        </section>

        <!-- 11 y 12. Estado y enlaces -->
        <section id="estado" class="bloque" aria-labelledby="h-estado">
          <h2 id="h-estado" class="bloque__titulo">Estado y enlaces</h2>
          <div class="estado-caso">
            <EstadoProyecto :tipo="p.estado.tipo" />
            <p class="prosa">{{ p.estado.texto }}</p>
          </div>
          <ul v-if="p.caso.limites?.length" role="list" class="limites">
            <li v-for="(l, i) in p.caso.limites" :key="i">{{ l }}</li>
          </ul>
          <div class="caso__enlaces">
            <Boton v-if="p.demo" :href="p.demo">Abrir la web publicada</Boton>
            <Boton v-if="p.codigo" :href="p.codigo" variante="secundario">Ver el código en GitHub</Boton>
            <Boton v-for="e in p.caso.enlaces" :key="e.url" :href="e.url" variante="secundario">{{ e.texto }}</Boton>
          </div>
        </section>
      </div>
    </div>

    <!-- Siguiente proyecto -->
    <nav class="siguiente" :data-proyecto="siguiente.slug" aria-label="Siguiente proyecto">
      <RouterLink :to="`/proyectos/${siguiente.slug}`" class="siguiente__enlace contenedor">
        <span class="siguiente__rotulo">Siguiente proyecto</span>
        <span class="siguiente__nombre">{{ siguiente.nombre }}</span>
        <ArrowRight class="siguiente__flecha" :size="32" :stroke-width="1.5" aria-hidden="true" />
      </RouterLink>
    </nav>
  </article>
</template>

<style>
/* ── Cabecera ─────────────────────────────── */
.caso__cabecera {
  padding-block: var(--e-6) calc(var(--e-10) + var(--e-6));
  background: var(--p-fondo);
  color: var(--p-tinta);
  --texto: var(--p-tinta);
  --texto-suave: color-mix(in srgb, var(--p-tinta) 80%, var(--p-fondo));
  --linea-fuerte: color-mix(in srgb, var(--p-tinta) 45%, transparent);
  --foco: var(--p-tinta);
}

.caso__cabecera .boton[data-variante='primario'] {
  --b-fondo: var(--p-acento);
  --b-borde: var(--p-acento);
  --b-texto: var(--p-sobre-acento);
}

@media (hover: hover) and (pointer: fine) {
  .caso__cabecera .boton[data-variante='primario']:hover {
    --b-fondo: color-mix(in srgb, var(--p-acento) 85%, #000);
    --b-borde: color-mix(in srgb, var(--p-acento) 85%, #000);
  }
}

.caso__volver {
  display: inline-flex;
  align-items: center;
  gap: var(--e-2);
  min-height: 44px;
  font-size: var(--t-apoyo);
  font-weight: 600;
  text-decoration: none;
}

.caso__volver svg {
  transition: transform var(--t-rapido) var(--curva-salida);
}

@media (hover: hover) and (pointer: fine) {
  .caso__volver:hover svg {
    transform: translateX(-3px);
  }
}

.caso__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--e-3);
  margin-top: var(--e-6);
  font-size: var(--t-apoyo);
}

.caso__sep {
  width: 1.25rem;
  height: 1.5px;
  background: currentColor;
  opacity: 0.5;
}

.caso__titulo {
  margin-top: var(--e-4);
  font-family: var(--p-fuente);
  font-weight: var(--p-peso);
  font-size: clamp(2.75rem, 1.6rem + 5vw, 6rem);
  letter-spacing: -0.03em;
  line-height: 0.95;
  outline: none;
}

.caso__lema {
  max-width: 32ch;
  margin-top: var(--e-4);
  font-family: var(--fuente-texto);
  font-style: italic;
  font-size: var(--t-3);
  line-height: 1.3;
}

.caso__acciones {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-3);
  margin-top: var(--e-6);
  margin-bottom: var(--e-4);
}

.caso__cabecera .actividad {
  color: var(--texto-suave);
}
.caso__cabecera .actividad__punto {
  background: var(--p-acento);
}

/* ── Lámina principal ─────────────────────── */
.caso__lamina {
  position: relative;
  margin-top: calc(-1 * var(--e-10));
}

.caso__pantalla {
  border-radius: var(--radio-pieza);
  overflow: hidden;
  box-shadow: 0 0 0 1px var(--relieve), 3px 3px 0 var(--relieve);
}

.caso__movil {
  position: absolute;
  right: clamp(0.5rem, -1rem + 4vw, 3rem);
  bottom: calc(-1 * var(--e-7));
  width: clamp(5.5rem, 2rem + 14vw, 14rem);
  border: clamp(3px, 0.45vw, 6px) solid var(--p-tinta);
  border-radius: clamp(12px, 1.6vw, 22px);
  overflow: hidden;
  background: var(--p-tinta);
  box-shadow: 3px 3px 0 var(--relieve);
}

@media (prefers-reduced-motion: no-preference) {
  .caso__pantalla,
  .caso__movil {
    animation: caso-entra 800ms var(--curva-salida) backwards;
  }
  .caso__movil {
    animation-delay: 150ms;
  }
}

@keyframes caso-entra {
  from {
    clip-path: inset(0 0 100% 0);
  }
}

/* ── Cuerpo ───────────────────────────────── */
.caso__cuerpo {
  display: grid;
  gap: var(--e-6);
  padding-block: calc(var(--e-9) + var(--e-5)) var(--e-seccion);
}

.caso__indice {
  display: none;
}

.caso__contenido {
  display: grid;
  gap: clamp(3.5rem, 2.5rem + 4vw, 6.5rem);
  min-width: 0;
}

.bloque {
  scroll-margin-top: calc(var(--alto-cabecera) + var(--e-5));
}

.bloque__titulo {
  margin-bottom: var(--e-5);
  font-size: var(--t-2);
  letter-spacing: -0.025em;
}

.caso__intro {
  max-width: 34ch;
  font-size: var(--t-3);
  font-weight: 500;
  letter-spacing: -0.015em;
  line-height: 1.3;
  text-wrap: pretty;
}

.ficha {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  gap: var(--e-4) var(--calle);
  margin-top: var(--e-7);
}

.ficha div {
  padding-top: var(--e-3);
  border-top: var(--grosor-hilo) solid var(--p-acento);
}

.ficha dt {
  font-size: var(--t-mini);
  color: var(--texto-suave);
}

.ficha dd {
  margin-top: var(--e-1);
  font-weight: 550;
  line-height: 1.4;
}

.bloque--pareja {
  display: grid;
  gap: var(--e-7) var(--calle);
}

@media (min-width: 48rem) {
  .bloque--pareja {
    grid-template-columns: 1fr 1fr;
  }
}

/* Decisiones: rejilla editorial, cada una con un filete del color del proyecto */
.decisiones {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  gap: var(--e-6) var(--calle);
}

.decision {
  padding-top: var(--e-4);
  border-top: 1px solid var(--linea-fuerte);
}

.decision__titulo {
  font-size: var(--t-4);
  letter-spacing: -0.015em;
  line-height: 1.2;
  margin-bottom: var(--e-2);
}

.decision p {
  font-family: var(--fuente-texto);
  color: var(--texto-suave);
  line-height: 1.55;
}

/* Funcionalidades: el estado se cose */
.funciones {
  display: grid;
  border-top: 1px solid var(--linea);
}

.funcion {
  display: grid;
  grid-template-columns: 8.5rem 1fr;
  gap: var(--e-4);
  align-items: baseline;
  padding-block: var(--e-3);
  border-bottom: 1px solid var(--linea);
}

.funcion__estado {
  justify-self: start;
  padding: 1px 8px 2px;
  border: 1.5px solid currentColor;
  border-radius: var(--radio-control);
  font-size: var(--t-mini);
  font-weight: 650;
  white-space: nowrap;
}

.funcion__estado[data-estado='funciona'] {
  color: var(--tinta);
}
.funcion__estado[data-estado='demostracion'] {
  border-style: dashed;
  color: var(--hilo);
}
.funcion__estado[data-estado='pendiente'],
.funcion__estado[data-estado='concepto'] {
  border-style: dotted;
  color: var(--tinta-suave);
}

.funcion__texto {
  line-height: 1.45;
}

.funcion__nota {
  display: block;
  margin-top: 2px;
  font-family: var(--fuente-texto);
  font-style: italic;
  font-size: var(--t-apoyo);
  color: var(--texto-suave);
}

@media (max-width: 30rem) {
  .funcion {
    grid-template-columns: 1fr;
    gap: var(--e-2);
  }
}

.leyenda {
  margin-top: var(--e-3);
  font-size: var(--t-apoyo);
}

.extra {
  margin-top: var(--e-7);
}

.extra__titulo {
  font-size: var(--t-3);
  letter-spacing: -0.015em;
  margin-bottom: var(--e-3);
}

.extra__lista,
.aprendizajes,
.limites {
  display: grid;
  gap: var(--e-3);
  max-width: var(--medida);
}

.extra__lista li,
.limites li {
  position: relative;
  padding-left: var(--e-5);
  font-family: var(--fuente-texto);
  line-height: 1.55;
}

.extra__lista li::before,
.limites li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.78em;
  width: 0.75rem;
  height: 2px;
  background: var(--p-acento);
}

.caso__aviso {
  margin-top: var(--e-4);
  font-size: var(--t-apoyo);
}

.proceso-caso {
  display: grid;
  gap: var(--e-3);
  max-width: var(--medida);
  padding-left: 1.4em;
  font-family: var(--fuente-texto);
  line-height: 1.55;
}

.proceso-caso li::marker {
  font-family: var(--fuente);
  font-weight: 700;
  color: var(--accion);
}

/* Aprendizajes: notas al margen */
.aprendizajes li {
  padding-left: var(--e-4);
  border-left: var(--grosor-hilo) solid var(--hilo);
  font-family: var(--fuente-texto);
  font-size: var(--t-4);
  line-height: 1.45;
}

.estado-caso {
  display: grid;
  justify-items: start;
  gap: var(--e-3);
  margin-bottom: var(--e-5);
}

.limites li::before {
  background: var(--linea-fuerte);
}

.caso__enlaces {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-3);
  margin-top: var(--e-6);
}

/* Índice lateral en pantallas grandes */
@media (min-width: 75rem) {
  .caso__cuerpo {
    grid-template-columns: 12rem minmax(0, 1fr);
    column-gap: var(--e-8);
  }
  .caso__indice {
    display: block;
    position: sticky;
    top: calc(var(--alto-cabecera) + var(--e-6));
    align-self: start;
    font-size: var(--t-apoyo);
  }
  .caso__indice-titulo {
    margin-bottom: var(--e-3);
    font-weight: 650;
  }
  .caso__indice ul {
    display: grid;
    border-left: 1px solid var(--linea);
  }
  .caso__indice a {
    position: relative;
    display: block;
    padding: 0.35rem 0 0.35rem var(--e-4);
    color: var(--texto-suave);
    text-decoration: none;
    transition: color var(--t-rapido) ease;
  }
  .caso__indice a::before {
    content: '';
    position: absolute;
    left: -1px;
    top: 0;
    bottom: 0;
    width: var(--grosor-hilo);
    background: var(--hilo);
    transform: scaleY(0);
    transition: transform var(--t-medio) var(--curva-salida);
  }
  .caso__indice a[aria-current='true'] {
    color: var(--texto);
    font-weight: 600;
  }
  .caso__indice a[aria-current='true']::before {
    transform: scaleY(1);
  }
}

@media (hover: hover) and (pointer: fine) {
  .caso__indice a:hover {
    color: var(--texto);
  }
}

/* ── Siguiente proyecto ───────────────────── */
.siguiente {
  background: var(--p-fondo);
  color: var(--p-tinta);
  --foco: var(--p-tinta);
}

.siguiente__enlace {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: end;
  gap: var(--e-2) var(--e-5);
  padding-block: var(--e-8);
  text-decoration: none;
}

.siguiente__rotulo {
  grid-column: 1 / -1;
  font-size: var(--t-apoyo);
  font-weight: 600;
}

.siguiente__nombre {
  font-family: var(--p-fuente);
  font-weight: var(--p-peso);
  font-size: var(--t-1);
  letter-spacing: -0.03em;
  line-height: 1;
}

.siguiente__flecha {
  transition: transform var(--t-medio) var(--curva-salida);
}

@media (hover: hover) and (pointer: fine) {
  .siguiente__enlace:hover .siguiente__flecha {
    transform: translateX(6px);
  }
}
</style>
