# Elydsian · portfolio web

La web de Elydsian está hecha con HTML, CSS y JavaScript, sin librerías ni compilación. Puedes abrir `index.html` con doble clic para verla en tu ordenador, o subir la carpeta tal cual a cualquier hosting gratuito.

## Qué hay en cada carpeta

```
elydsian/
├── index.html          estructura de la página (no hace falta tocarla)
├── js/
│   ├── data.js         ← TODO EL CONTENIDO: textos, enlaces, servicios y proyectos
│   ├── app.js          lógica: pinta data.js, filtros, casos de estudio, formulario
│   └── macbook.js      el MacBook 3D (ajustes de giro al principio del archivo)
├── css/styles.css      diseño; colores, fuentes y espacios en :root (arriba del todo)
└── assets/
    ├── fonts/          Nohemi y Silent Reaction
    └── img/
        ├── brand/      logotipo, símbolos, carpeta, llavero, cursor, favicon
        ├── about/      tus fotos
        ├── tools/      iconos oficiales de Illustrator, Figma… (lee LEEME.txt)
        └── projects/   una carpeta por proyecto (lee LEEME.txt)
```

## Orden de la página y dónde se edita cada parte (js/data.js)

| Sección | Bloque de data.js |
| --- | --- |
| Pantalla de carga (desactivada) | `loader.enabled` → `true` para volver a mostrarla |
| Portada: GRAPHIC DESIGNER / CREATIVE STRATEGIST | `home.titles` (imágenes en `assets/img/home/`) |
| Frase introductoria y etiquetas rosas | `home.intro` y `home.tags` (posición `x`, `y`, giro `rotate`) |
| Destacados (fondo negro) | `featured.projects` (4 slugs) |
| Enfoque (carpetas) | `services` (textos e `icons`) |
| About, camino de formación y Tool kit | `about` (`path`, `tools`) |
| Work | `work.show` (qué proyectos y en qué orden) |
| Contacto | `contactSection` |
| Pie (mini mapa, email, redes) | `nav`, `contact`, `socials` (`footer: true`) |

## Guía rápida en 3 pasos

**1. Añade o edita un proyecto.** Abre `js/data.js`, busca `projects: [`, copia un bloque `{ ... }` entero y pégalo donde quieras que aparezca (el orden de la lista es el orden en la web). Cambia `slug`, `title`, `summary`, `description`, etc.

**2. Pon sus imágenes.** Crea `assets/img/projects/<slug>/` y mete ahí las imágenes en WebP o JPG. Luego, en el proyecto:

```js
cover: "assets/img/projects/vanir-events/portada.webp",
gallery: [
  { type: "image", src: "assets/img/projects/vanir-events/01.webp", alt: "Cartel del evento", wide: true },
  { type: "video", src: "assets/img/projects/vanir-events/teaser.mp4" },
  { type: "embed", src: "https://player.vimeo.com/video/123456789" },
],
```

Si un proyecto no tiene `cover`, la web genera una portada tipográfica con tu marca en `coverColor`.

**3. Publica.** El camino más rápido es Netlify Drop (ver abajo). Para actualizarla, repite la subida o, mejor, conéctala a GitHub para que se publique sola cada vez que cambies algo.

## Cómo publicarla y conseguir tu enlace

### Opción rápida: Netlify Drop (2 minutos, recomendado)
1. Entra en https://app.netlify.com/drop y crea una cuenta gratuita.
2. Arrastra la carpeta `elydsian` entera a la página.
3. Te da un enlace al momento. En *Site configuration → Change site name* cámbialo a algo como `elydsian.netlify.app`.
4. El formulario funciona sin configurar nada: los mensajes llegan a *Forms* en tu panel de Netlify. Activa ahí las notificaciones por email.

### Opción con actualizaciones automáticas: GitHub + Netlify o Vercel
1. Sube la carpeta a un repositorio de GitHub.
2. En Netlify (*Add new site → Import from Git*) o Vercel (*Add New → Project*), elige el repositorio. No hay comando de build y el directorio de publicación es la raíz.
3. Cada cambio que guardes en GitHub (incluso editando `data.js` desde la web de GitHub) se publica solo.
4. En Vercel o GitHub Pages el formulario necesita Formspree: crea un formulario gratis en https://formspree.io, copia su URL y ponla en `data.js`:

```js
formProvider: "formspree",
formEndpoint: "https://formspree.io/f/xxxxxx",
```

### Dominio propio
Cuando compres `tudominio.com`, añádelo en *Domain management* (Netlify) o *Domains* (Vercel) y sigue sus instrucciones de DNS. Después pon esa URL en `meta.url` de `data.js`.

## Cambios de diseño frecuentes

| Quiero cambiar… | Dónde |
| --- | --- |
| Colores de marca | `css/styles.css` → `:root` → `--elydsian-pink`, `--elydsian-black`, `--elydsian-white` |
| Tamaños de texto | `css/styles.css` → `:root` → `--fs-*` |
| Espaciado y esquinas | `--elydsian-space` (10px) y `--elydsian-corner` (20px) |
| Giro, inclinación y apertura del MacBook | `js/macbook.js` → `CONFIG` |
| Tamaño de GRAPHIC DESIGNER… | `css/styles.css` → `.hero__word--1` y `--2` → `width` |
| Tamaño de la frase introductoria | `css/styles.css` → `:root` → `--fs-intro` |
| Color del aluminio rosa | `css/styles.css` → bloque 6 → `--alu-1` a `--alu-4` |
| Cursor | `assets/img/brand/cursor.svg` y `cursor-pointer.svg` |
| Orden de las secciones | `index.html` (cada sección está comentada) |

## Reglas de marca que ya cumple la web

- El texto pequeño nunca va en rosa sobre blanco (contraste 3,04:1). En rosa solo van textos de 24 px o más, o texto sobre negro.
- Silent Reaction solo se usa en palabras sueltas sin tildes ni ñ. Si escribes una palabra manuscrita con tilde en `data.js`, la web la pasa a Nohemi automáticamente.
- El logotipo y los símbolos son siempre los archivos originales, nunca se recomponen con tipografía.

## Pendientes (busca `TODO` en `js/data.js`)

- Imágenes, años y descripciones de los proyectos.
- Revisar las categorías asignadas a Legacy y Pont al Art.
- La URL final en `meta.url` cuando la publiques.
