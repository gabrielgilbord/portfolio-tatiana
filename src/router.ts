import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import { buscarProyecto } from './data/proyectos'
import { ponerMeta } from './composables/useMeta'
import { sitio } from './data/portfolio'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'inicio', component: HomeView },
    {
      path: '/proyectos/:slug',
      name: 'proyecto',
      component: () => import('./views/ProyectoView.vue'),
      props: true,
      beforeEnter: (to) => (buscarProyecto(String(to.params.slug)) ? true : { name: 'no-encontrada', params: { resto: to.path.slice(1).split('/') } }),
    },
    // Direcciones cortas que llevan a su sección de la portada
    { path: '/proyectos', redirect: { path: '/', hash: '#proyectos' } },
    { path: '/sobre-mi', redirect: { path: '/', hash: '#sobre-mi' } },
    { path: '/contacto', redirect: { path: '/', hash: '#contacto' } },
    { path: '/:resto(.*)*', name: 'no-encontrada', component: () => import('./views/NoEncontradaView.vue') },
  ],
  scrollBehavior(to, from, guardada) {
    if (guardada) return guardada
    if (to.hash) {
      // Viniendo de otra página, se espera a que la portada esté pintada.
      if (from.name === to.name) return { el: to.hash, behavior: 'smooth' }
      return new Promise((listo) => setTimeout(() => listo({ el: to.hash, behavior: 'instant' }), 80))
    }
    if (to.path === from.path) return false
    return { top: 0 }
  },
})

let primeraCarga = true
router.afterEach((to) => {
  if (to.name === 'inicio') ponerMeta({ titulo: sitio.titulo, descripcion: sitio.descripcion, ruta: '/' })
  // Las fichas ponen sus propios metadatos.

  // Tras cambiar de página, el foco va al título para quien navega con teclado o lector.
  if (!primeraCarga && !to.hash) {
    requestAnimationFrame(() => document.querySelector<HTMLElement>('#contenido h1')?.focus({ preventScroll: true }))
  }
  primeraCarga = false
})
