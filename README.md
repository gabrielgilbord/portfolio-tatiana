# Portfolio de Tatiana Ortega González

Web personal hecha con **Vue 3, TypeScript, Vite y Vue Router**. Es una web estática: no necesita servidor y se publica en GitHub Pages (o en cualquier hosting estático).

La dirección visual —el concepto «Hilván», la paleta, las tipografías y el movimiento— está explicada en [`docs/DIRECCION-VISUAL.md`](docs/DIRECCION-VISUAL.md).

---

## 1. Instalar

Necesitas Node.js 22.12 o posterior.

```bash
npm install
```

## 2. Ejecutar

```bash
npm run dev        # web en http://localhost:5173 con recarga al guardar
npm run build      # comprueba los tipos y genera la web en dist/
npm run preview    # sirve dist/ para revisarla tal como se publicará
```

## 3. Cambiar textos

Casi todo el texto está en **`src/data/portfolio.ts`**, ordenado por secciones:

| Bloque | Qué controla |
| --- | --- |
| `persona` | Nombre, iniciales, edad, fotografía |
| `enlaces` | Email, LinkedIn, GitHub y otros perfiles |
| `sitio` | Título y descripción para buscadores y redes |
| `portada` | Saludo, titular (una línea por elemento), texto y botones |
| `sobreMi` | Título, párrafos y principios de trabajo |
| `proceso` | Los seis pasos de «Cómo trabajo» |
| `aprendizaje` | Tecnologías agrupadas: aprendiendo / aplicado / profundizar |
| `contacto` | Titular y texto final |

Los textos de cada proyecto y de su caso de estudio están en **`src/data/proyectos.ts`**. No hace falta tocar ningún componente.

## 4. Sustituir o añadir la fotografía

Mientras `persona.foto` sea `null`, la sección «Sobre mí» muestra una marca tipográfica. Para poner una foto real:

1. Copia la imagen en `public/fotos/` (mejor en `.webp`, proporción 4:5, unos 1000 px de ancho).
2. En `src/data/portfolio.ts`:

```ts
foto: { src: 'fotos/tatiana.webp', alt: 'Tatiana en su mesa de trabajo', ancho: 1000, alto: 1250 },
```

El `alt` debe describir la foto de verdad. Indica `ancho` y `alto` para que la página no salte al cargar.

## 5. Añadir enlaces de contacto

En `enlaces` de `src/data/portfolio.ts`. **Lo que quede vacío no aparece**, así nunca hay un botón que no lleva a ningún sitio:

```ts
export const enlaces = {
  email: 'nombre@dominio.com',
  linkedin: 'https://www.linkedin.com/in/usuario',
  github: 'https://github.com/usuario',
  otros: [{ nombre: 'Behance', url: 'https://www.behance.net/usuario' }],
}
```

El email se abre con `mailto:`. No hay formulario porque no hay un servicio real detrás que envíe mensajes.

## 6. Añadir un proyecto

1. Añade un objeto al array `proyectos` de `src/data/proyectos.ts` copiando uno existente. Los campos están explicados en `src/data/tipos.ts`. Lo importante:
   - `slug`: su dirección será `/proyectos/<slug>`.
   - `estado.tipo`: `publicado`, `demostracion`, `prototipo` o `en-desarrollo`. Los publicados se dibujan con borde continuo; el resto, con borde discontinuo (un hilván).
   - En cada funcionalidad, `estado`: `funciona`, `demostracion`, `pendiente` o `concepto`. Sé honesta: es lo que da credibilidad a la ficha.
   - `demo`: solo si la web está publicada y la has comprobado. Si no existe, no lo pongas y no aparecerá el botón.
   - `repositorio`: `usuario/repositorio` en GitHub, para mostrar la fecha del último cambio.
   - `visible: false` lo oculta sin borrarlo. `destacado: true` lo pone grande el primero (solo uno).
2. Dale su color y su tipografía en `src/styles/tokens.css`, en un bloque `[data-proyecto='<slug>']` como los demás.
3. Añade sus capturas en `scripts/capturas.mjs` (objeto `proyectos`) y ejecuta `npm run capturas -- <slug>`. O usa imágenes propias en `public/` con extensión, `ancho` y `alto`.

## 7. Cambiar colores

Todos los valores están en **`src/styles/tokens.css`**: colores (`--papel`, `--tinta`, `--hilo`…), tipografías, escala de tamaños, espacios, radios, sombras, duraciones y curvas de animación. Cambia el valor una vez y se aplica en toda la web.

Si cambias colores de texto o fondo, comprueba el contraste (mínimo 4,5:1 para texto normal).

## 8. Cambiar tipografías

Las fuentes se instalan con Fontsource y se sirven desde la propia web (sin llamadas a terceros):

1. `npm install @fontsource-variable/<nombre>`
2. Importa su CSS en `src/styles/fuentes.ts`.
3. Cambia `--fuente` (títulos e interfaz) o `--fuente-texto` (lectura) en `src/styles/tokens.css`.

Cada proyecto usa además su tipografía real (Young Serif, Libre Baskerville, Overpass, Mona Sans) en `--p-fuente`.

## 9. Ocultar o cambiar la edad

En `src/data/portfolio.ts`:

```ts
edad: 24,
mostrarEdad: true, // false la quita de toda la web
```

## 10. Publicar

### En GitHub Pages (recomendado)

El flujo `.github/workflows/publicar.yml` lo hace todo:

1. Sube este proyecto a un repositorio de GitHub (rama `main`).
2. En el repositorio: **Settings → Pages → Source: GitHub Actions**.
3. Cada vez que subas cambios, la web se reconstruye y se publica en `https://<usuario>.github.io/<repositorio>/`.

La ruta base (`BASE_PATH`) y la dirección pública (`SITE_URL`, que activa el sitemap, `robots.txt` y las URL absolutas de Open Graph) se calculan solas.

### En otro hosting estático

```bash
BASE_PATH=/ SITE_URL=https://tudominio.com/ npm run build
```

Sube el contenido de `dist/`. Cada ficha tiene su propio `index.html` con sus metadatos, y `404.html` sirve la web para cualquier otra ruta.

---

## Cómo se mantiene al día con los proyectos

El portfolio enseña cinco proyectos publicados:

- Nara’s Craft — https://gabrielgilbord.github.io/naras-craft/
- Gestor de facturación — https://gabrielgilbord.github.io/la-aldea-facturacion/
- Tracking de envíos — https://gabrielgilbord.github.io/tracking-envios
- Escuadra — https://gabrielgilbord.github.io/escuadra/
- Mai’s Style Estética — https://maisnails.vercel.app/

Para que lo que se ve en el portfolio no se quede atrás, hay tres capas:

1. **La web real, dentro de cada ficha.** «Pruébala aquí» carga la versión publicada en ese momento (solo cuando la persona lo pide, para no gastar datos).
2. **El último cambio, en directo.** Al abrir la web, el navegador pregunta a GitHub por el último cambio de cada repositorio y lo muestra («Último cambio publicado hace 2 días»). Si GitHub no responde, se usa el dato de la última publicación.
3. **Capturas nuevas cada día.** El flujo de publicación se ejecuta también **cada día**, vuelve a hacer las capturas de las webs publicadas con Playwright (`npm run capturas`) y actualiza la actividad (`npm run sincronizar`). Si una web no responde, se conserva su captura anterior.

También puedes lanzarlo a mano (pestaña **Actions → Publicar portfolio → Run workflow**) o desde otro repositorio al publicar un proyecto, con un evento `repository_dispatch` de tipo `proyecto-actualizado`:

```bash
curl -X POST -H "Authorization: Bearer <token con permiso sobre el portfolio>" \
  https://api.github.com/repos/<usuario>/<repositorio-del-portfolio>/dispatches \
  -d '{"event_type":"proyecto-actualizado"}'
```

Los textos de los casos de estudio no se reescriben solos: si un proyecto gana una funcionalidad importante, cámbiala de `pendiente` a `funciona` en `src/data/proyectos.ts`.

### En tu ordenador

```bash
npx playwright install chromium   # solo la primera vez
npm run actualizar                # actividad + capturas
```

---

## Estructura

```
src/
  data/          portfolio.ts y proyectos.ts (contenido), tipos.ts, generado/ (lo escriben los scripts)
  styles/        tokens.css (diseño), base.css, fuentes.ts
  components/    piezas reutilizables (cabecera, tarjetas, galería, demo en vivo…)
  views/         portada, ficha de proyecto y 404
  composables/   metadatos, imágenes, actividad, sección activa, aparición
scripts/         capturas.mjs, sincronizar.mjs, postbuild.mjs, og.mjs
public/          capturas/, marcas/, favicon y imagen para redes
docs/            DIRECCION-VISUAL.md
```

## Accesibilidad y movimiento

- Enlace «Saltar al contenido», foco visible, menú móvil con Escape y retorno del foco.
- Todas las imágenes tienen texto alternativo; las capturas indican si usan datos ficticios.
- Con «reducir movimiento» activado en el sistema, las animaciones se sustituyen por cambios instantáneos o fundidos cortos.
