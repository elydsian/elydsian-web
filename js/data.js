/* =====================================================================
   ELYDSIAN · ARCHIVO DE CONTENIDOS
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas tocar para cambiar textos,
   enlaces, servicios y proyectos. No hace falta editar HTML ni CSS.

   Reglas rápidas:
   · Los textos van entre comillas "así". Si dentro necesitas comillas,
     usa las tipográficas « » o “ ”.
   · Cada bloque { ... } termina en coma si va seguido de otro.
   · Las rutas de imágenes son relativas a la carpeta raíz de la web,
     por ejemplo "assets/img/projects/vanir/portada.webp".
   · Si dejas un campo vacío ("" o []), la web simplemente lo oculta.
   · Busca "TODO" para ver lo que falta completar.
   · Palabras en Silent Reaction (manuscrita): sin tildes, ñ, ü, ¿ ni ¡.
   ===================================================================== */

window.SITE = {

  /* -------------------------------------------------------------------
     1. DATOS GENERALES Y SEO
     ------------------------------------------------------------------- */
  meta: {
    name: "Elydsian",
    owner: "Lydia Martínez",
    role: "Diseñadora gráfica & creative strategist",
    title: "Elydsian · Lydia Martínez, diseñadora gráfica & creative strategist",
    description:
      "Portfolio de Lydia Martínez (Elydsian): identidad de marca, diseño web y estrategia creativa.",
    url: "", // TODO: la URL final cuando la publiques, p. ej. "https://elydsian.netlify.app"
  },

  /* -------------------------------------------------------------------
     2. CONTACTO
     ------------------------------------------------------------------- */
  contact: {
    email: "elydsian@gmail.com",
    phone: "", // opcional
    location: "Alcoy, Alicante",

    // Formulario de contacto:
    // · Netlify: funciona solo. Deja formProvider en "netlify".
    // · Vercel o GitHub Pages: crea un formulario gratis en formspree.io,
    //   pega su URL en formEndpoint y pon formProvider "formspree".
    // · "mailto": el botón abre el email del visitante.
    formProvider: "netlify", // "netlify" | "formspree" | "mailto"
    formEndpoint: "",
  },

  // Redes. "footer: true" = aparece como botón en el pie.
  socials: [
    { label: "Instagram", handle: "@elydsian", url: "https://www.instagram.com/elydsian/", footer: true },
    { label: "LinkedIn", handle: "Lydia Martínez Reyes", url: "https://www.linkedin.com/in/lydia-mart%C3%ADnez-reyes-6b3834371/", footer: true },
    { label: "Behance", handle: "lydiamartnez2", url: "https://www.behance.net/lydiamartnez2", footer: false },
  ],

  /* -------------------------------------------------------------------
     3. NAVEGACIÓN (encabezado y mini mapa del pie)
     "target" es el id de la sección a la que salta.
     ------------------------------------------------------------------- */
  nav: [
    { label: "Proyectos", target: "work" },
    { label: "Sobre mí", target: "about" },
    { label: "Contacto", target: "contact" },
  ],

  /* -------------------------------------------------------------------
     4. PANTALLA DE CARGA
     ------------------------------------------------------------------- */
  loader: {
    enabled: false, // pantalla de carga desactivada (pon true para volver a mostrarla)
    duration: 2800, // milisegundos (máximo recomendado 3000). Ajústalo a lo que dure tu animación
    // Animación: ruta a un vídeo (.mp4 / .webm), GIF, PNG o SVG.
    // Si lo dejas vacío, se usa una animación del logotipo.
    media: "assets/loader/animacion.mp4", // tu animación (acelerada x2 y recortada a 2,8 s)
    poster: "assets/loader/animacion-final.webp", // imagen si el móvil bloquea el vídeo
    oncePerSession: false, // true = solo se ve la primera vez que se entra
  },

  /* -------------------------------------------------------------------
     5. PORTADA (HOME)
     ------------------------------------------------------------------- */
  home: {
    screenLogo: "assets/img/brand/logo-elydsian.png", // logo fijo (si no hay vídeo o el móvil lo bloquea)
    screenVideo: "assets/loader/animacion-bucle.mp4", // animación del logo en bucle en la pantalla ("" = logo fijo)
    fallbackImage: "assets/img/brand/macbook.webp", // si el navegador no admite 3D

    // Titular grande (la palabra de "fadeWord" se desvanece con efecto cristal)
    headline: ["UNA IDEA NO EXISTE", "HASTA QUE NO SE DISEÑA"],
    fadeWord: "EXISTE",
    // Textos a los lados del ordenador (\n = salto de línea)
    sideLeft: "DISEÑO GRÁFICO Y\nESTRATEGIA CREATIVA",
    sideRight: "PARA MARCAS CON\nCARÁCTER PROPIO",
    // Imágenes con los grosores exactos (628 / 492). "" = usar el texto de arriba
    sideLeftImage: "assets/img/home/lado-diseno-grafico.webp",
    sideRightImage: "assets/img/home/lado-caracter-propio.webp",
    // Botón bajo el ordenador: "target" es la sección a la que lleva
    cta: { label: "Empezar un proyecto", target: "contact" },

    // Frase introductoria: composición exacta de tu diseño, línea a línea.
    // Medidas en % del ancho del bloque:
    //   x = dónde empieza la línea · w = ancho que debe ocupar (ajusta el espaciado)
    //   y = altura de la línea base · weight = grosor (300 fino, 400 normal)
    // Se muestra en mayúsculas y se revela palabra a palabra con el scroll.
    introLayout: {
      fontSize: 2.95, // tamaño del texto (% del ancho)
      height: 21.4,   // alto total del bloque (% del ancho)
      lines: [
        { text: "En este espacio comparto", x: 18.41, w: 38.9, y: 3.34, weight: 300 },
        { text: "mis proyectos y visión del diseño.", x: 7.72, w: 50.02, y: 6.78, weight: 300 },
        { text: "Creo identidades y universos visuales que", x: 26.29, w: 62.69, y: 13.1, weight: 400 },
        { text: "combinan estrategia y dirección de arte", x: 26.29, w: 62.44, y: 16.54, weight: 400 },
        { text: "para destacar con", x: 32.64, w: 29.31, y: 19.98, weight: 400 },
      ],
      // "carácter propio" manuscrito (tu imagen), con su propia animación
      accent: { src: "assets/img/home/caracter-propio.webp", alt: "carácter propio", x: 63.31, y: 14.66, w: 31.86 },
    },

    // Etiquetas sobre palabras de la frase (desactivadas en este diseño).
    // Para recuperarlas, quita las // de las líneas de abajo.
    tags: [
      // { text: "Obsesión visual", image: "assets/img/home/tag-obsesion-visual.webp", anchor: "diseño.", x: "0.35em", y: "-0.42em", rotate: 3, height: "0.62em" },
      // { text: "Píxel a píxel", image: "assets/img/home/tag-pixel-a-pixel.webp", anchor: "identidades", x: "0.3em", y: "-0.5em", rotate: -6, height: "0.62em" },
    ],
  },

  /* -------------------------------------------------------------------
     6. DESTACADOS (fondo negro, tarjetas que pasan con el scroll)
     ------------------------------------------------------------------- */
  featured: {
    title: "PROYECTOS", // primera línea, en blanco
    subtitle: "DESTACADOS", // segunda línea, en rosa
    hint: "Desliza", // indicación en móvil
    projects: ["vanir-events", "mediterranean-routes", "daniela-gomez", "legacy"], // slugs, en orden
  },

  /* -------------------------------------------------------------------
     7. ENFOQUE (las 3 carpetas)
     "icons": objetos que salen de la carpeta. Disponibles:
       illustrator, figma, instagram   (logos oficiales en assets/img/tools/)
       pantone, select, link, plane, chart   (iconos dibujados)
       palette, pen, cursor, eye, heart       (versiones anteriores)
     Puedes poner 2 o 3 por carpeta.
     ------------------------------------------------------------------- */
  servicesTitle: "Servicios",
  services: [
    {
      title: "Identidad de",
      highlight: "marca",
      items: [
        "Diseño de identidad visual integral",
        "Restyling de marca",
        "Manual de identidad y estrategia",
        "Sistemas visuales y universos gráficos",
        "Aplicaciones de marca",
      ],
      icons: ["illustrator", "pantone", "select"],
    },
    {
      title: "Diseño",
      highlight: "web",
      items: ["Diseño UX/UI", "Landing pages", "Sistemas de diseño digital", "Diseño de apps"],
      icons: ["figma", "link"],
    },
    {
      title: "Estrategia",
      highlight: "creativa",
      items: [
        "Análisis y auditoría de marca",
        "Diseño de creatividades publicitarias",
        "Plantillas editables",
        "Diseño de feed y perfil",
        "Pack de contenido mensual",
      ],
      icons: ["instagram", "plane", "chart"],
    },
  ],

  /* -------------------------------------------------------------------
     8. ABOUT
     ------------------------------------------------------------------- */
  about: {
    eyebrow: "", // texto pequeño sobre el título ("" = sin texto)
    title: "Hola!\nSoy Lydia", // \n = salto de línea
    photo: "assets/img/about/credencial-lydia.webp",
    photoAlt: "Credencial «Meet the designer» de Lydia: nombre Lydia, usuario elydsian, especialidad branding",
    bio: [
      "Soy diseñadora gráfica y creative strategist. Entiendo el diseño gráfico como mucho más que mi trabajo, es mi idioma y mi forma de estar en el mundo. Soy una persona muy expresiva, con la mente abierta y, sobre todo, experimental. Por eso siempre estoy buscando caminos nuevos, curioseando y probando estilos distintos.",
    ],
    // Formación (en orden cronológico): aparece junto a la rueda de "cargando"
    path: [
      { prefix: "Asistente al", title: "Producto Gráfico Impreso", dates: "2018 – 2020" },
      { prefix: "Grado en", title: "Diseño Gráfico", dates: "2020 – 2025" },
      { prefix: "Máster en", title: "Dirección de Arte y UX/UI", dates: "2025 – 2026" },
    ],
    toolkitTitle: "Mis herramientas",
    // icon: ruta al icono oficial. Si el archivo no existe, se muestra una ficha con "short".
    tools: [
      { name: "Illustrator", short: "Ai", icon: "assets/img/tools/illustrator.png" },
      { name: "Photoshop", short: "Ps", icon: "assets/img/tools/photoshop.png" },
      { name: "InDesign", short: "Id", icon: "assets/img/tools/indesign.png" },
      { name: "After Effects", short: "Ae", icon: "assets/img/tools/after-effects.png" },
      { name: "Premiere Pro", short: "Pr", icon: "assets/img/tools/premiere-pro.png" },
      { name: "Figma", short: "Fg", icon: "assets/img/tools/figma.png" },
    ],
    cv: "", // opcional: ruta a tu CV en PDF
  },

  /* -------------------------------------------------------------------
     9b. PROYECTOS (rejilla). Solo muestra los slugs de "show", en ese orden.
     Deja show: [] para mostrar todos los proyectos.
     ------------------------------------------------------------------- */
  work: {
    title: "Proyectos",
    titleAccent: "", // palabra manuscrita opcional (sin tildes ni ñ)
    show: [], // [] = todos los proyectos, en el orden de la lista
    // Filas de la rejilla: cada fila son 1 o 2 proyectos (slugs). Dentro de una fila
    // todas las portadas tienen la misma altura; el ancho sale de su "cardRatio"
    // (ancho/alto). Un proyecto solo en su fila ocupa la mitad del ancho.
    rows: [
      ["vanir-events", "mediterranean-routes"],
      ["legacy", "layers"],
      ["farmacia-olivares", "daniela-gomez"],
      ["arnau-amoros"],
    ],
    showFilters: false,
    filters: ["Branding", "Publicidad", "Portadas", "UX/UI"],
    types: { profesional: "Profesional", academico: "Académico", personal: "Personal" },
    emptyMessage: "Aún no hay proyectos en esta categoría. Prueba con otro filtro.",
  },

  /* -------------------------------------------------------------------
     9. PROYECTOS (todos: se usan en Destacados, Proyectos y casos de estudio)
     ---------------------------------------------------------------------
     Para AÑADIR un proyecto: copia un bloque { ... } entero, pégalo donde
     quieras que aparezca (el orden de la lista es el orden en la web) y
     cambia sus datos. El "slug" debe ser único, en minúsculas y sin
     espacios ni tildes (tuweb.com/#/proyecto/slug). Guarda sus archivos en
     assets/img/projects/<slug>/.

     Campos:
       slug, title   identificador y nombre (obligatorios)
       type          "profesional" | "academico" | "personal" (pastilla de color)
       categories    etiquetas de la tarjeta
       context, role, services   ficha del proyecto
       caseTitle     título en la página del proyecto con salto de línea (\n) opcional
       note          pastilla bajo la ficha (p. ej. "Proyecto académico (TFG)")
       footnote      nota pequeña al final del texto (p. ej. "Realizado en Ingravitto Studio")
       cardCover     portada distinta solo para las tarjetas (Destacados y Proyectos)
       cardPoster    imagen fija de cardCover si es un vídeo
       cardInk       "dark" = título de la tarjeta destacada en negro (portadas claras)
       lightCover    true = etiquetas de la tarjeta destacada en rosa (portadas claras)
       cardPosition  encuadre de la portada en la tarjeta destacada, p. ej. "50% 60%"
       cardRatio     proporción de la tarjeta en la rejilla de Proyectos (ancho/alto)
       description   párrafos. Una línea que empieza por "— " se muestra como lista
       cover         portada: imagen (.webp/.jpg/.png) o vídeo (.mp4, en bucle y sin sonido)
       poster        imagen fija del vídeo de portada (se ve mientras carga)
       rows          galería por filas. Cada fila es una lista de piezas que se
                     colocan una al lado de la otra con la misma altura (una pieza
                     sola ocupa todo el ancho). También puede ser un texto:
                       { text: ["párrafo", "párrafo"] }  (aparece al hacer scroll)
                       { src: "....webp", ratio: ancho/alto, alt: "..." }
                       { src: "....mp4", ratio: 0.8, poster: "....jpg" }
       seamless      true = piezas unidas sin espacio (mismo fondo)
       fitScreen     true = una pieza sola y vertical no es más alta que la pantalla
       hidden        true para ocultarlo sin borrarlo
     ------------------------------------------------------------------- */
  projects: [
    {
      slug: "vanir-events",
      title: "Vanir Events",
      type: "profesional",
      categories: ["Branding", "Cartelería"],
      context: "Promotora de Música Techno",
      role: "Cofundadora y diseñadora",
      services: ["Identidad visual", "Cartelería", "Aplicaciones", "Contenido RRSS"],
      summary: "Identidad para una promotora de techno nacida en Alcoy.",
      description: [
        "Vanir es un proyecto muy personal, una promotora de eventos creada junto a mi socio para traer la escena del techno más oscuro a Alcoy, donde existía un vacío total de este género. Al ser también cofundadora, mi reto no era solo diseñar, sino construir una marca desde cero que pisara fuerte en la noche y atrajera al talento emergente.",
        "El concepto inicial tenía una directriz muy marcada, basar la identidad en la mitología vikinga a través de un ‘vikingo alado’. El desafío era cómo hacer que un concepto tan figurativo y complejo encajara en los códigos visuales vanguardistas y minimalistas de la música electrónica, por lo que decidí apostar por crear un símbolo potente y geométrico, integrando una silueta simplificada del vikingo con la letra ‘V’.",
        "De esta forma logramos el equilibrio perfecto, un isotipo moderno y funcional, que respira la contundencia, la oscuridad y la energía pura de nuestros eventos.",
      ],
      cardRatio: 1.11,
      cover: "assets/img/projects/vanir-events/vanir-portada.mp4",
      poster: "assets/img/projects/vanir-events/vanir-portada.jpg",
      rows: [
        [{ src: "assets/img/projects/vanir-events/vanir-portada.mp4", poster: "assets/img/projects/vanir-events/vanir-portada.jpg", ratio: 0.8, alt: "Isotipo de Vanir sobre el público de un evento" }],
        [
          { src: "assets/img/projects/vanir-events/cartel-metro.webp", ratio: 0.8, alt: "Cartel del evento Awakening en un vagón de metro" },
          { src: "assets/img/projects/vanir-events/sticker.mp4", poster: "assets/img/projects/vanir-events/sticker.jpg", ratio: 0.8, alt: "Pegatina de Vanir en una farola" },
        ],
        [
          { src: "assets/img/projects/vanir-events/camiseta.webp", ratio: 1, alt: "Camiseta Union Makes Rave sobre fondo rojo" },
          { src: "assets/img/projects/vanir-events/animacion-logo.mp4", poster: "assets/img/projects/vanir-events/animacion-logo.jpg", ratio: 0.8, alt: "Animación del isotipo" },
        ],
        [
          { src: "assets/img/projects/vanir-events/mockup-llavero.webp", ratio: 0.8, alt: "Llavero con el isotipo de Vanir colgado de un pantalón" },
          { src: "assets/img/projects/vanir-events/carteles.mp4", poster: "assets/img/projects/vanir-events/carteles.jpg", ratio: 0.8, alt: "Animación de carteles de eventos" },
        ],
      ],
    },
    {
      slug: "mediterranean-routes",
      title: "Mediterranean Routes",
      type: "profesional",
      categories: ["Branding"],
      context: "Empresa de Rutas en Moto",
      role: "Diseñadora",
      services: ["Identidad visual", "Aplicaciones"],
      footnote: "Realizado en Ingravitto Studio",
      summary: "Identidad para una empresa de rutas en moto por el Mediterráneo.",
      description: [
        "‘Mediterranean Routes’ es una empresa que ofrece experiencias únicas y emocionantes para los amantes de las motos que desean explorar el Mediterráneo de una manera auténtica y emocionante.",
        "Para diseñar su identidad el punto de partida fue entender muy bien a su público, viajeros internacionales que no conocen España y buscan descubrir sus paisajes en moto. Este perfil busca la libertad de una aventura inolvidable, pero necesita sentir la confianza y seguridad de una empresa local.",
        "Para conectar con ellos, decidí apoyarme en el concepto de la calidez mediterránea y traducirlo a un lenguaje visual universal, huyendo de las típicas ilustraciones complejas de motos y apostando por la síntesis geométrica.",
        "El amarillo y el naranja transmiten la energía y la luz del clima mediterráneo, mientras que el verde oscuro ancla el diseño, aportando el toque de naturaleza y la solidez que transmite una marca de confianza.",
      ],
      lightCover: true, // portada clara: etiquetas de la tarjeta destacada en rosa
      cardRatio: 1.02,
      cover: "assets/img/projects/mediterranean-routes/logo.webp",
      rows: [
        [{ src: "assets/img/projects/mediterranean-routes/logo.webp", ratio: 1.0206, alt: "Logotipo de Mediterranean Routes sobre una carretera de montaña" }],
        [
          { src: "assets/img/projects/mediterranean-routes/camis-2-2.webp", ratio: 1.5, alt: "Camisetas blancas con el logotipo y el lema Feel the experience" },
          { src: "assets/img/projects/mediterranean-routes/pasaporte.webp", ratio: 1.5, alt: "Pasaporte de rutas con sellos" },
        ],
        [{ src: "assets/img/projects/mediterranean-routes/stickers.webp", ratio: 1.3329, alt: "Pegatinas de la marca en las maletas de una moto" }],
        [{ src: "assets/img/projects/mediterranean-routes/sudadera-bien.webp", ratio: 1.726, alt: "Sudaderas verdes con el logotipo" }],
      ],
    },
    {
      slug: "legacy",
      title: "Legacy Techno Club",
      caseTitle: "Legacy\nTechno Club",
      type: "academico",
      categories: ["Branding", "Campaña"],
      context: "Club de Techno Independiente",
      role: "Diseñadora",
      services: ["Identidad visual", "Aplicaciones"],
      note: "Proyecto académico (TFG)",
      summary: "Identidad y campaña que reinterpreta el espíritu de la Ruta del Bakalao.",
      description: [
        "Legacy nace como una propuesta cultural y visual que busca reinterpretar, desde una mirada contemporánea, el espíritu de la Ruta del Bakalao y su impacto en la historia de la música electrónica, la cultura de club y el diseño gráfico. Lejos de la nostalgia superficial o de los estigmas asociados a aquel movimiento, el proyecto plantea una revisión consciente y respetuosa de sus valores esenciales: la libertad y experimentación creativa, el sentido de comunidad y la importancia del club como espacio cultural.",
      ],
      cover: "assets/img/projects/legacy/motion-legacy.mp4",
      poster: "assets/img/projects/legacy/motion-legacy.jpg",
      cardCover: "assets/img/projects/legacy/motion-legacy-card.mp4", // vertical, para las tarjetas (Destacados y Proyectos)
      cardPoster: "assets/img/projects/legacy/motion-legacy-card.jpg",
      cardInk: "dark", // portada clara: título de la tarjeta destacada en negro
      lightCover: true, // portada clara: etiquetas de la tarjeta destacada en rosa
      cardPosition: "50% 60%", // encuadre del vídeo en la tarjeta destacada (sube el logo)
      cardRatio: 0.757,
      rows: [
        [{ src: "assets/img/projects/legacy/motion-legacy.mp4", poster: "assets/img/projects/legacy/motion-legacy.jpg", ratio: 1.7763, alt: "Animación del logotipo de Legacy" }],
        [{ src: "assets/img/projects/legacy/posterprincipal.webp", ratio: 1.204, alt: "Cartel principal Vuelta al origen en una pared" }],
        [
          { src: "assets/img/projects/legacy/brandbook.webp", ratio: 0.7619, alt: "Páginas del brandbook de Legacy" },
          { src: "assets/img/projects/legacy/entradas.webp", ratio: 0.7973, alt: "Entradas físicas del evento" },
        ],
        { text: ["El punto de partida de Legacy ha sido la construcción de una identidad visual sólida, capaz de dialogar con el imaginario de los años ochenta y noventa sin caer en la literalidad. A través de un lenguaje gráfico contemporáneo basado en el contraste, la tipografía, el uso del color y una estética contundente, se ha desarrollado un universo visual que conecta el pasado con el presente, situando al proyecto dentro del contexto actual del techno y de la cultura club europea."] },
        [{ src: "assets/img/projects/legacy/valla.webp", ratio: 1.6196, alt: "Valla publicitaria de Legacy con un DJ" }],
        [
          { src: "assets/img/projects/legacy/invitacion.webp", ratio: 0.7973, alt: "Cartel de invitación al evento del 17 de junio" },
          { src: "assets/img/projects/legacy/teaser.mp4", poster: "assets/img/projects/legacy/teaser.jpg", ratio: 0.7965, alt: "Vídeo teaser de la campaña en un móvil" },
        ],
        { text: [
          "La campaña de comunicación se concibe como una experiencia progresiva, donde cada pieza cumple una función concreta dentro de un relato mayor.",
          "Desde la cartelería fragmentada y los elementos teaser hasta las acciones digitales y el contenido audiovisual, la comunicación se plantea como un proceso de descubrimiento que apela a la curiosidad, la participación y el sentido de pertenencia. La utilización de códigos visuales, mensajes fragmentados y referencias culturales permite generar expectación y construir una narrativa propia alrededor del evento.",
        ] },
        [{ src: "assets/img/projects/legacy/starter-pack.webp", ratio: 1.5815, alt: "Starter pack con gafas, abanico, botellas y mechero" }],
        [{ src: "assets/img/projects/legacy/merch.webp", ratio: 1.62, alt: "Camisetas y sudadera de Legacy" }],
        { text: ["Cada pieza responde a una lógica estética concreta y mantiene coherencia con el universo visual de Legacy, convirtiéndose en parte activa de la experiencia. Del mismo modo, la concepción del evento y de sus elementos físicos como entradas, cartelería o soportes promocionales, responde a una voluntad clara de recuperar el valor emocional del objeto y de la experiencia presencial."] },
      ],
    },
    {
      slug: "daniela-gomez",
      title: "Daniela Gómez",
      type: "profesional",
      categories: ["Branding"],
      context: "Experta en Recomposición Corporal para Mujeres",
      role: "Diseñadora",
      services: ["Identidad visual", "Aplicaciones"],
      summary: "Marca personal luminosa y optimista inspirada en el girasol.",
      description: [
        "Daniela ayuda a mujeres a sentirse bien, disfrutar de la comida y conseguir el cuerpo de sus sueños. Para su marca personal buscamos transmitir justo esa energía positiva que desprende, promoviendo cuerpos fuertes, hábitos saludables y platos que dan ganas de comer.",
        "Para dar forma a esta identidad partimos de la figura del girasol, un símbolo que refleja de manera natural esa vitalidad, luz y actitud optimista que caracterizan su forma de trabajar. Esta esencia se traslada también a una paleta de colores cálidos y luminosos como los tonos amarillos y dorados, que evocan energía, cercanía y bienestar, alejándose de la estética rígida o restrictiva habitual en el sector y conectando con una visión más fresca, disfrutable y realista del cuidado personal.",
      ],
      cardRatio: 1,
      cover: "assets/img/projects/daniela-gomez/post1.webp",
      rows: [
        [{ src: "assets/img/projects/daniela-gomez/post1.webp", ratio: 0.75, alt: "Post con el logotipo de Daniela Gómez sobre una foto de espalda" }],
        [
          { src: "assets/img/projects/daniela-gomez/termo.webp", ratio: 0.8001, alt: "Termo con el logotipo junto a una mancuerna rosa" },
          { src: "assets/img/projects/daniela-gomez/mockup2.mp4", poster: "assets/img/projects/daniela-gomez/mockup2.jpg", ratio: 0.8, alt: "Animación del logotipo en la pantalla de un móvil" },
        ],
        [{ src: "assets/img/projects/daniela-gomez/tarjetas.webp", ratio: 0.8001, alt: "Tarjetas de visita amarilla y dorada" }],
      ],
    },
    {
      slug: "layers",
      title: "Layers",
      type: "academico",
      categories: ["Branding", "UX/UI"],
      context: "App/Plataforma de Inspiración para Diseñadores",
      role: "Diseñadora",
      services: ["Identidad visual", "UX/UI"],
      note: "Proyecto académico (TFM)",
      summary: "App para descubrir, organizar y compartir referencias visuales.",
      description: [
        "Layers es una app creada para resolver nuestro mayor problema como diseñadores, no tener un sitio donde inspirarnos de verdad y de forma útil. Pensada para impulsar y agilizar tu proceso creativo, una app para descubrir, organizar y compartir referencias visuales.",
        "— Galería con +50 filtros para una búsqueda exacta y mucho más rápida.",
        "— Acceso al ADN de cada proyecto, descarga directa de tipografías y texturas de cada pieza.",
        "— Carpetas y moodboards integrados para estructurar tus recursos y conceptos.",
        "— Perfil de diseñador para dar visibilidad a tus proyectos.",
      ],
      cardRatio: 0.9,
      cover: "assets/img/projects/layers/portada-layers.mp4",
      poster: "assets/img/projects/layers/portada-layers.jpg",
      fitScreen: true, // piezas verticales: no más altas que la pantalla
      rows: [
        [{ src: "assets/img/projects/layers/portada-layers.mp4", poster: "assets/img/projects/layers/portada-layers.jpg", ratio: 0.8, alt: "Mano sosteniendo un móvil con la app Layers" }],
        [{ src: "assets/img/projects/layers/post2-2.webp", ratio: 0.8, alt: "Tres pantallas de la app: ADN, Explora y Organiza" }],
        [{ src: "assets/img/projects/layers/screenrecording.mp4", poster: "assets/img/projects/layers/screenrecording.jpg", ratio: 0.8, alt: "Grabación de pantalla navegando por la app" }],
      ],
    },
    {
      slug: "farmacia-olivares",
      title: "Farmacia Olivares",
      type: "profesional",
      categories: ["Branding"],
      context: "Farmacia en Ibi",
      role: "Diseñadora",
      services: ["Identidad visual", "Aplicaciones", "Rotulación exterior"],
      footnote: "Realizado en Ingravitto Studio",
      summary: "Rediseño de identidad para la farmacia más antigua de Ibi.",
      description: [
        "‘Farmacia Olivares’ busca un rediseño de identidad corporativa que transmita la confianza y calidad de siempre de manera innovadora, respetando su historia y tradición.",
        "El rediseño nació de un momento de transición, un cambio de propietario en la farmacia más antigua de la localidad de Ibi. El gran reto aquí no era simplemente actualizar un logo, sino gestionar visualmente esa herencia para no desconectar de los clientes de toda la vida.",
        "Al investigar el sector, me di cuenta de que la tendencia actual empuja a las farmacias hacia estéticas ultra-modernas, frías y casi tecnológicas, por lo que decidí tomar el camino contrario. Quise remontarme a la esencia de las boticas tradicionales y explorar las referencias de los logos farmacéuticos clásicos y ‘vintage’.",
        "De esta forma se busca generar cercanía, arraigo y familiaridad. El resultado es una identidad que funciona como un puente, abrazando la nueva etapa del negocio, pero asegurando al público de Ibi que la confianza, el trato humano y la historia de su farmacia de siempre siguen intactos.",
      ],
      cardRatio: 1.05,
      cover: "assets/img/projects/farmacia-olivares/portada.webp",
      rows: [
        [{ src: "assets/img/projects/farmacia-olivares/portada.webp", ratio: 1.0503, alt: "Logotipo de Farmacia Olivares estampado en papel" }],
        [
          { src: "assets/img/projects/farmacia-olivares/fachada.webp", ratio: 1.0488, alt: "Rótulo exterior de la farmacia" },
          { src: "assets/img/projects/farmacia-olivares/ropalaboral.webp", ratio: 1.4504, alt: "Bata de trabajo con el logotipo bordado" },
        ],
        [{ src: "assets/img/projects/farmacia-olivares/tarjeta.webp", ratio: 1.5, alt: "Tarjetas de visita sobre fondo verde" }],
      ],
    },
    {
      slug: "arnau-amoros",
      title: "Arnau Amorós",
      type: "profesional",
      categories: ["Branding", "Contenido RRSS"],
      context: "Entrenador Online de Corredores",
      role: "Diseñadora",
      services: ["Identidad visual", "Contenido RRSS"],
      summary: "Marca personal para un entrenador de trail y asfalto.",
      description: [
        "Arnau acompaña a corredores de trail y asfalto para que lleguen a la meta en su mejor versión, con un entrenamiento que se adapta a cada persona y a cada semana. Para su marca personal buscamos transmitir esa cercanía y ese compromiso que lo definen como entrenador, hablando de esfuerzo, de constancia y del disfrute de correr en plena naturaleza.",
        "Para dar forma a esta identidad partimos de la montaña, el terreno donde él se siente en casa. Sus cimas se convierten en sus iniciales ‘AA’, y sobre ellas aparece la figura de un corredor en plena zancada. Así se crea un símbolo que reúne en una sola forma el paisaje, el movimiento y su nombre. Esta esencia se traslada también a una paleta inspirada en la propia naturaleza. De esta forma conectamos con una visión humana, natural y cercana del running.",
      ],
      cardRatio: 1.17,
      cover: "assets/img/projects/arnau-amoros/portadanueva.webp",
      rows: [
        [{ src: "assets/img/projects/arnau-amoros/portadanueva.webp", ratio: 1.1728, alt: "Logotipo de Arnau Amorós sobre un corredor en la montaña" }],
        [{ src: "assets/img/projects/arnau-amoros/carrusel.webp", ratio: 1.7963, alt: "Carrusel de Instagram de Arnau Amorós" }],
      ],
    },
  ],

  /* -------------------------------------------------------------------
     10. CONTACTO (sección final)
     ------------------------------------------------------------------- */
  contactSection: {
    accent: "hablemos", // manuscrita (sin tildes ni ñ)
    title: "¿Tienes un proyecto en mente?",
    text: "Cuéntame qué necesitas y te respondo enseguida.",
    image: "assets/img/brand/llavero.webp",
    imageFallback: "assets/img/brand/llavero.png", // por si el navegador no carga la primera
    imageAlt: "Llavero cromado de Elydsian",
    form: {
      name: "Nombre",
      email: "Email",
      service: "¿Qué necesitas?",
      serviceOptions: ["Identidad de marca", "Diseño web", "Estrategia creativa", "Otra cosa"],
      message: "Cuéntame tu proyecto",
      submit: "Enviar mensaje",
      sending: "Enviando…",
      success: "Mensaje enviado. Te respondo enseguida.",
      error: "No se ha podido enviar. Escríbeme directamente a",
    },
  },

  /* -------------------------------------------------------------------
     11. PIE
     ------------------------------------------------------------------- */
  footer: {
    copyright: "© Copyright {year} · elydsian", // {year} = año actual
  },
};
