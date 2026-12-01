/*
  ===========================================================
  DATOS DE LA WEB — aquí editas todo el contenido
  ===========================================================
  - SITE: email, Instagram, imagen de portada y textos (EN / ES)
  - PROJECTS: tus trabajos. Cada uno pertenece a una sección:
      type: "video"    -> sección "Long form"
      type: "short"    -> sección "Short form"
      type: "product"  -> sección "CGI Videos"

  Vídeo de YouTube: pon solo el ID (lo que va después de ?v=)
      https://youtu.be/VkelmgkSx0w   ->  youtube: "VkelmgkSx0w"

  Vídeo de Vimeo: pon solo el número del enlace
      https://vimeo.com/1082933393   ->  vimeo: "1082933393"

  Post / reel de Instagram: pon solo el ID (lo que va después de /p/ o /reel/)
      https://www.instagram.com/p/Df-eRucJeI_/   ->  instagram: "Df-eRucJeI_"

  Vídeo local (carpeta media/): file: "media/spot-1.mp4"

  Imagen de portada opcional en cualquier tarjeta: thumb: "media/portada.jpg"

  Short form con Instagram (el vídeo se reproduce solo):
      instagram: "ID",  file: "media/short-1.mp4"   -> se reproduce solo, mudo y en bucle;
                                                       al pulsar se abre el post de Instagram
  Sin file, se muestra solo la imagen del vídeo: thumb: "media/short-1.jpg" (formato vertical 9:16).
  Nunca se muestra la interfaz de Instagram (likes, comentarios...): al pulsar se abre el post en Instagram.

  Si youtube, vimeo y file están vacíos, la tarjeta aparece como "próximamente".
*/

const SITE = {
  email: "contact@carmovisuals.com",
  instagram: "https://www.instagram.com/carmo.visuals.3d/",
  twitter: "https://x.com/CarmoVisuals_3D",
  // ---------- TIEMPOS DEL HERO (en segundos) ----------
  // El vídeo del logo dura ~5 s y empieza al cargar la página.
  // heroUnfoldLead: el logo se despliega (se mueve a la derecha y sale el texto) esos segundos ANTES de que termine el vídeo del logo.
  //   Con vídeo de 5 s y valor 1, el logo se despliega en el segundo 4.
  heroUnfoldLead: 1,
  // heroBgStartTime: segundo del vídeo del logo en el que EMPIEZA el vídeo de fondo. Variable independiente del logo:
  //   cambiarla no mueve el logo, y cambiar heroUnfoldLead no mueve el vídeo de fondo.
  //   4 = empieza a la vez que el despliegue (con los valores de arriba); 3.8 = 0,2 s antes; 4.3 = 0,3 s después. Admite decimales.
  heroBgStartTime: 2.2,
  // Vídeo de fondo del hero (24 fps): al empezar se reproduce hasta el final y luego hace ping-pong.
  // Al llegar al final retrocede hasta este fotograma y vuelve a avanzar, en bucle infinito (ping-pong).
  // Fotograma 76 a 24 fps = segundo 3,17. Si tu vídeo va a otros fps, cámbialo aquí.
  heroBgLoopFrame: 20,
  heroBgFps: 24,
  heroBgReverseSpeed: 1, // velocidad hacia atrás: 1 = igual que hacia delante, 2 = el doble...
  heroImage: "", // imagen de portada (desactivada: el fondo del hero ahora es el vídeo de media/hero-bg/). Para usar una imagen: "media/hero.jpg"

  en: {
    nav: {
      services: "Services",
      about: "About me",
      video: "Long form",
      short: "Short form",
      product: "CGI Videos",
      contact: "Contact"
    },
    hero: {
      title: "Carmo Visuals",
      subtitle: "Video Editor & 3D Artist"
    },
    video: {
      title: "Long form",
      intro: "YouTube episodes, series and commercials, built around pacing and story."
    },
    short: {
      title: "Short form",
      intro: "Vertical shorts and reels with captions, fast pacing and strong hooks."
    },
    product: {
      title: "CGI Videos",
      intro: "CGI, product animation and advertising spots, from concept to final render."
    },
    about: {
      text: "<span class=\"hero-greet\"></span>Merging visual effects with dynamic video editing to put your business in front of new audiences.",
      title: "About me.<em></em>", // la palabra entre <em> sale en cursiva y color
    
      lead: "Your trusty video editor.",
      // EDITA estos textos con tu biografía
      p1: "Hello, my name is Diego Carmona, and since I discovered video editing, it has become a passion that continues to grow every day. I approach each project as a challenge where I aim to evolve as a professional, while exploring new tools and techniques, always adapting to your needs.",
      
      p2: "I have presented some of my animation projects at European short film festivals, such as Cortoviedo and Feelmotion. At these events, I showcased 'Midnight Snack', a 3D short film for which I was responsible for all aspects. This project allowed me to graduate with honors from my AJE studies. Along with my education at Trazos, I have taken my skills in modeling, texturing, lighting, look development, and rigging to elevate my videos to the next level.",
      toolkitTitle: "My toolkit",
      certTitle: "Education & certificates",
      logosTitle: "Clients & collaborations",
      
    },
    myWork: "My portfolio",
    contactMe: "Contact",
    contact: {
      eyebrow: "Let’s work together",
      text: "Bring your vision to reality",
      email: "Email"
    },
    pending: "Video coming soon",
    igButton: "Watch on IG",
    watchBtn: "Watch video",
    footer: "Video editing & 3D"
  },

  es: {
    nav: {
      services: "Servicios",
      about: "Sobre mí",
      video: "Formato largo",
      short: "Formato corto",
      product: "Vídeos CGI",
      contact: "Contacto"
    },
    hero: {
      title: "Carmo Visuals",
      subtitle: "Editor de vídeo & artista 3D"
    },
    video: {
      title: "Formato largo",
      intro: "Episodios de YouTube, series y anuncios, pensados en torno al ritmo y la historia."
    },
    short: {
      title: "Formato corto",
      intro: "Shorts y reels verticales con subtítulos, ritmo ágil y ganchos potentes."
    },
    product: {
      title: "Vídeos CGI",
      intro: "CGI, animación de producto y spots publicitarios, desde el concepto hasta el render final."
    },
    about: {
      text: "<span class=\"hero-greet\"></span>Uniendo efectos visuales con edición de vídeo dinámica para posicionar tu negocio ante nuevas audiencias.",
      title: "Sobre mí. <em></em>", // la palabra entre <em> sale en cursiva y color
      caption: "",
      lead: "Tu editor de confianza",
      // EDITA estos textos con tu biografía
      p1: "Hola, me llamo Diego Carmona, y desde que descubrí la edición de vídeo, se ha convertido en una pasión que sigue creciendo cada día. Enfoco cada proyecto como un reto en el que busco evolucionar como profesional, al tiempo que exploro nuevas herramientas y técnicas, siempre adaptándome a tus necesidades.",
      p2: "He presentado cortos de animación en festivales europeos de cine, como Cortoviedo y Feelmotion. En estos eventos exhibí Snack de Medianoche, un cortometraje en 3D en el que me encargué de todos los aspectos de la producción. Este proyecto me permitió graduarme con honores en mis estudios en AJE. Junto con mi formación en Trazos, he llevado mis habilidades de modelado, texturizado, iluminación, look development y rigging al siguiente nivel para potenciar mis vídeos.",
      toolkitTitle: "Mis herramientas",
      certTitle: "Formación y certificados",
      logosTitle: "Clientes y colaboraciones",
      facts: [
       
      ]
    },
    myWork: "Mi trabajo",
    contactMe: "Contáctame",
    contact: {
      eyebrow: "Trabajemos juntos",
      text: "Haz realidad tu visión",
      email: "Correo electrónico"
    },
    pending: "Vídeo próximamente",
    igButton: "Ver en IG",
    watchBtn: "Ver vídeo",
    footer: "Edición de vídeo & 3D"
  }
};

/*
  Los textos de cada proyecto son bilingües: title, tag y desc
  tienen { en: "...", es: "..." }.
  Cada sección muestra 3 miniaturas (type: "video" | "short" | "product").
*/
const PROJECTS = [
  // ---------- LONG FORM ----------
  /* Solo se muestra la miniatura. Las tarjetas sin vídeo enseñan un título (placeholder) y un botón;
     link: enlace del botón (opcional). */
  {
    type: "video",
    title: { en: "Sueños en el paraíso. T.3 Cap. 1", es: "Sueños en el paraíso. T.3 Cap. 1" },
    link: "https://www.rtpa.es/video:T.3-Cap.-1_551687249400.html", // RTPA no permite incrustar el vídeo: al pulsar se abre su página
    youtube: "",
    thumb: "https://www.rtpa.es/fotos//23/05/871684832924_cfakepathsuenos-en-el-paraiso-2023_webpequena.png" // mejor: descarga la imagen y pon media/long-1.jpg
  },
  {
    type: "video",
    title: { en: "Video title", es: "Título del vídeo" },
    link: "",
    youtube: "",
    thumb: ""
  },
  {
    type: "video",
    title: { en: "Video title", es: "Título del vídeo" },
    link: "",
    youtube: "",
    thumb: ""
  },

  /* Short form: tarjetas verticales. Solo se muestra el título (placeholder) y el botón "Ver en IG".
     link: enlace del botón (si está vacío, abre tu Instagram). */
  {
    type: "short",
    title: { en: "Promotional Video for La Perla restaurant", es: "Vídeo promocional La Perla" },
    instagram: "Df-eRucJeI_", // https://www.instagram.com/p/Df-eRucJeI_/
    file: "media/short-1.mp4",  // vacío = solo se muestra la miniatura (thumb). Pon media/short-1.mp4 para que se reproduzca solo
    thumb: "", // <- imagen del vídeo (9:16). Guárdala con este nombre; es lo único que se muestra
    thumbTime: 69, 
    link: "",
    youtube: ""
  },
  {
    type: "short",
    title: { en: "Video title", es: "Título del vídeo" },
    link: "",
    youtube: "",
    thumb: ""
  },
  {
    type: "short",
    title: { en: "Video title", es: "Título del vídeo" },
    link: "",
    youtube: "",
    thumb: ""
  },

  // ---------- 3D SPOTS ----------
  {
    type: "product",
    title: { en: "Header Miss Universe Spain", es: "Cabecera Miss Universo España" },
    vimeo: "1082933393",
    thumb: ""
  },
  {
    type: "product",
    title: { en: "Midnight Snack: Personal 3D animation short film", es: "Snack de Medianoche: corto de animación 3D" },
    link: "",
    vimeo: "1251399414",
    thumb: ""
  },
  {
    type: "product",
    title: { en: "Video title", es: "Título del vídeo" },
    link: "",
    youtube: "",
    thumb: ""
  },

];

/*
  ===========================================================
  PÁGINA "ABOUT ME": MY TOOLKIT y FORMACIÓN / CERTIFICADOS
  ===========================================================
  Todo se edita aquí, sin tocar el resto del código.

  TOOLKIT: dos grupos de programas. Cada programa = nombre + logo CUADRADO (1:1).
    - Los logos están en media/toolkit/ (ahora hay marcadores con las iniciales: sustitúyelos).
    - Para cambiar un logo: guarda el tuyo con el mismo nombre de archivo o cambia la ruta "logo".
    - Tamaño recomendado: 128 x 128 px, PNG o WebP (o SVG). Cada uno debe pesar unos 2-6 KB.
    - Para añadir un programa, copia una línea; para quitarlo, borra la línea.

  CERTIFICATES: tarjetas de formación reglada y certificados. Tienen imagen, tipo, título y detalle.
    - Las imágenes están en media/certificates/ (ahora hay marcadores 800 x 600: sustitúyelos).
    - Tamaño recomendado: 800 x 600 px (4:3), JPG o WebP, calidad ~75, unos 60-120 KB cada una.
    - Si no quieres imagen en una tarjeta, deja image: "" y se muestra solo el texto.
    - Los textos son bilingües: { en: "...", es: "..." }.
*/
const TOOLKIT = [
  {
    title: { en: "Editing programs", es: "Programas de edición" },
    items: [
      { name: "DaVinci Resolve", logo: "media/toolkit/davinci-resolve.png" },
      { name: "Premiere Pro", logo: "media/toolkit/premiere-pro.png" },
      { name: "After Effects", logo: "media/toolkit/after-effects.png" },
      { name: "Photoshop", logo: "media/toolkit/photoshop.png" },
      { name: "Illustrator", logo: "media/toolkit/illustrator.png" }
    ]
  },
  {
    title: { en: "3D software", es: "Software 3D" },
    items: [
      { name: "Blender", logo: "media/toolkit/blender.png" },
      { name: "Maya", logo: "media/toolkit/maya.png" },
      { name: "ZBrush", logo: "media/toolkit/zbrush.png" },
      { name: "Unreal Engine", logo: "media/toolkit/unreal-engine.png" },
      { name: "Substance Painter", logo: "media/toolkit/substance-painter.png" }
    ]
  }
];

const CERTIFICATES = [
    {
    kind: { en: "Formal education", es: "Educación" },
    title: { en: "Professional Master in 3D and VFX with Maya and Houdini", es: "Máster Profesional en 3D y VFX con Maya y Houdini" },
    detail: { en: "TRAZOS SCHOOL · 2025", es: "ESCUELA TRAZOS · 2025" },
    image: "media/certificates/certificate-1.jpg"
  },
  {
    kind: { en: "Formal education", es: "Educación" },
    title: { en: "TVET in 3D animation, games and interactive environments", es: "FP en animación 3D, videojuegos y entornos interactivos(AJE)" },
    detail: { en: "CISLAN · 2023", es: "CISLAN · 2023" },
    image: "media/certificates/education-1.jpg"
  },

  {
    kind: { en: "Certificate", es: "Certificado" },
    title: { en: "C2 Certificate of Proficiency in English", es: "C2 Certificate of Proficiency in English" },
    detail: { en: "CAMBRIDGE UNIVERSITY · 2023", es: "CAMBRIDGE UNIVERSITY · 2023" },
    image: "media/certificates/certificate-2.jpg"
  }
];

/*
  LOGOS (final de About me): 3 marcadores listos para tus imágenes.
    - Guarda cada imagen en media/logos/ con el nombre indicado (o cambia la ruta "image").
    - Tamaño: 800 x 600 px (4:3), PNG/WebP con fondo transparente o JPG. Se muestran completas (sin recortar).
    - Mientras el archivo no exista se ve el marcador punteado "800 x 600".
    - El título de la sección está en SITE.en.about.logosTitle y SITE.es.about.logosTitle.
*/
const LOGOS = [
  { name: { en: "Logo 1", es: "Logo 1" }, image: "media/logos/logo-1.png" },
  { name: { en: "Logo 2", es: "Logo 2" }, image: "media/logos/logo-2.png" },
  { name: { en: "Logo 3", es: "Logo 3" }, image: "media/logos/logo-3.png" }
];
