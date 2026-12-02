(function () {
  // El idioma lo marca el atributo data-lang del <body> (en o es)
  const LANG = document.body.dataset.lang === "es" ? "es" : "en";
  // Ruta a la raíz de la web desde esta página ("" en la home, "../" en es/ y about/, "../../" en es/about/).
  // Así las rutas de data.js (media/...) funcionan igual en todas las páginas.
  const ROOT = document.body.dataset.root || "";
  const asset = (u) => (u && !/^([a-z][a-z0-9+.-]*:|\/)/i.test(u) ? ROOT + u : u);
  const T = SITE[LANG];

  // Helper para crear elementos con texto
  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  // Devuelve el texto en el idioma actual, con inglés de respaldo
  function pick(obj) {
    return (obj && (obj[LANG] || obj.en)) || "";
  }

  // 1. Textos marcados con data-i18n="clave.subclave"
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const value = node.dataset.i18n
      .split(".")
      .reduce((acc, key) => (acc ? acc[key] : undefined), T);
    if (typeof value === "string") {
      // data-i18n-html: el texto lleva etiquetas propias (colores, saludo) escritas en data.js
      if (node.hasAttribute("data-i18n-html")) node.innerHTML = value;
      else node.textContent = value;
    }
  });

  // Biografía: filas "etiqueta / valor" desde data.js (about.facts)
  const factsEl = document.getElementById("about-facts");
  if (factsEl && T.about && Array.isArray(T.about.facts)) {
    T.about.facts.forEach((f) => {
      const row = el("div");
      row.appendChild(el("dt", "", f.label));
      row.appendChild(el("dd", "", f.value));
      factsEl.appendChild(row);
    });
  }

  // Toolkit (TOOLKIT en data.js): logo cuadrado + nombre, en dos grupos
  const toolkitEl = document.getElementById("toolkit-groups");
  if (toolkitEl && typeof TOOLKIT !== "undefined") {
    TOOLKIT.forEach((group) => {
      const box = el("div", "tool-group");
      box.appendChild(el("h3", "tool-group-title", pick(group.title)));
      const list = el("ul", "tool-grid");
      group.items.forEach((t) => {
        const chip = el("li", "tool-chip");
        const logo = document.createElement("img");
        logo.className = "tool-logo";
        logo.src = asset(t.logo);
        logo.alt = "";
        logo.width = 40;
        logo.height = 40;
        logo.loading = "lazy";
        logo.decoding = "async";
        logo.onerror = () => logo.remove(); // si falta el logo, queda solo el nombre
        chip.appendChild(logo);
        chip.appendChild(el("span", "tool-divider"));
        chip.appendChild(el("span", "tool-name", t.name));
        list.appendChild(chip);
      });
      box.appendChild(list);
      toolkitEl.appendChild(box);
    });
  }

  // Formación y certificados (CERTIFICATES en data.js): imagen + tipo + título + detalle
  const certEl = document.getElementById("cert-grid");
  if (certEl && typeof CERTIFICATES !== "undefined") {
    CERTIFICATES.forEach((c) => {
      const card = el("article", "cert-card");
      if (c.image) {
        const fig = el("div", "cert-img");
        const img = document.createElement("img");
        img.src = asset(c.image);
        img.alt = pick(c.title);
        img.width = 800;
        img.height = 600;
        img.loading = "lazy";
        img.decoding = "async";
        img.onerror = () => fig.remove();
        fig.appendChild(img);
        card.appendChild(fig);
      }
      const body = el("div", "cert-body");
      if (c.kind) body.appendChild(el("p", "cert-kind", pick(c.kind)));
      body.appendChild(el("h3", "cert-title", pick(c.title)));
      if (c.detail) body.appendChild(el("p", "cert-detail", pick(c.detail)));
      card.appendChild(body);
      certEl.appendChild(card);
    });
  }

  // Logos (LOGOS en data.js): sección al final de About me, justo debajo de Formación / certificados.
  // Cada tarjeta es un marcador 800 x 600 hasta que existe la imagen.
  if (certEl && typeof LOGOS !== "undefined" && LOGOS.length) {
    const anchor = certEl.closest(".about-block") || certEl.parentNode;
    const block = el("section", "about-block");
    const inner = el("div", "about-inner");
    inner.appendChild(el("h2", "about-h2", (T.about && T.about.logosTitle) || ""));
    const grid = el("div", "logo-grid");
    LOGOS.forEach((l, i) => {
      const card = el("div", "logo-card");
      const ph = el("div", "logo-ph", pick(l.name) || "Logo " + (i + 1));
      ph.appendChild(el("small", "", "800 × 600"));
      card.appendChild(ph);
      if (l.image) {
        const img = document.createElement("img");
        img.alt = pick(l.name);
        img.width = 800;
        img.height = 600;
        img.loading = "lazy";
        img.decoding = "async";
        img.onload = () => card.classList.add("has-img");
        img.onerror = () => img.remove(); // sin archivo: se queda el marcador
        img.src = asset(l.image);
        card.appendChild(img);
      }
      grid.appendChild(card);
    });
    inner.appendChild(grid);
    block.appendChild(inner);
    anchor.insertAdjacentElement("afterend", block);
  }

  // 1b. Banderas junto a los botones de idioma: ES = España, EN = Reino Unido
  const FLAGS = {
    es: '<svg viewBox="0 0 750 500" preserveAspectRatio="none"><rect width="750" height="500" fill="#AA151B"/><rect y="125" width="750" height="250" fill="#F1BF00"/></svg>',
    en: '<svg viewBox="0 0 60 30" preserveAspectRatio="none"><clipPath id="uk-s"><path d="M0,0 v30 h60 v-30 z"/></clipPath><clipPath id="uk-t"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/></clipPath><g clip-path="url(#uk-s)"><path d="M0,0 v30 h60 v-30 z" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#uk-t)" stroke="#C8102E" stroke-width="4"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></g></svg>'
  };
  document.querySelectorAll(".lang").forEach((btn) => {
    const code = btn.textContent.trim().toLowerCase();
    if (!FLAGS[code] || btn.querySelector(".lang-flag")) return;
    const flag = el("span", "lang-flag");
    flag.setAttribute("aria-hidden", "true");
    flag.innerHTML = FLAGS[code];
    btn.prepend(flag);
  });

  // 2. Email e Instagram (se cambian una sola vez en data.js)
  document.querySelectorAll("[data-email]").forEach((node) => {
    node.href = "mailto:" + SITE.email;
  });
  document.querySelectorAll("[data-ig]").forEach((node) => {
    node.href = SITE.instagram;
  });
  document.querySelectorAll("[data-tw]").forEach((node) => {
    node.href = SITE.twitter;
  });
  // Texto pequeño de cada enlace de contacto (@usuario o el correo)
  function handleOf(url) {
    const last = url.replace(/\/+$/, "").split("/").pop();
    return last ? "@" + last : url;
  }
  const handles = {
    email: SITE.email,
    instagram: handleOf(SITE.instagram),
    twitter: handleOf(SITE.twitter)
  };
  document.querySelectorAll("[data-handle]").forEach((node) => {
    node.textContent = handles[node.dataset.handle] || "";
  });

  // 3. Imagen de portada. Si no existe el archivo, queda el fondo degradado.
  const heroImg = document.getElementById("hero-media");
  if (heroImg) {
    if (SITE.heroImage) {
      heroImg.src = asset(SITE.heroImage);
      heroImg.onerror = () => heroImg.remove();
    } else {
      heroImg.remove();
    }
  }

  // 4. Tarjetas de proyectos
  function card(p) {
    const article = el("article", p.type === "short" ? "card card--short" : "card card--wide");
    const noVideo = !(p.youtube || p.vimeo || p.instagram || p.file || p.thumb);
    const media = el("div", "media");
    const title = pick(p.title);

    if (p.instagram || (p.type === "short" && p.file)) {
      // Short form: solo se muestra la imagen del vídeo (nada de la interfaz de Instagram: ni likes ni comentarios).
      // 1) si hay vídeo local (file) se reproduce solo, mudo y en bucle, mientras es visible;
      // 2) si no, se muestra la miniatura (thumb: media/short-1.jpg) o, si no hay, la portada pública del post si Instagram la da.
      // Al pulsar, se abre el post en Instagram en una pestaña nueva.
      // Destino del botón de Instagram: el ID de Instagram o, si no hay, el campo link
      const igUrl = p.instagram ? `https://www.instagram.com/p/${p.instagram}/` : (p.link || SITE.instagram);
      function openInstagram() {
        window.open(igUrl, "_blank", "noopener");
      }

      if (p.file) {
        // Vídeo local: se ve la miniatura (thumb) y NO se reproduce solo.
        // Al pulsar, se sustituye por el vídeo con controles y se reproduce dentro de la web.
        if (p.thumb) {
          const img = el("img");
          img.loading = "lazy";
          img.alt = title;
          img.src = asset(p.thumb);
          media.appendChild(img);
        } else {
          // Sin miniatura propia: se muestra el primer fotograma del vídeo
          const first = document.createElement("video");
          first.src = asset(p.file) + "#t=" + (p.thumbTime || 0.1); // thumbTime: segundo del vídeo que se usa de miniatura
          first.preload = "metadata";
          first.muted = true;
          first.playsInline = true;
          media.appendChild(first);
        }
        const play = el("button", "play", "▶");
        play.setAttribute("aria-label", title || "Play");
        play.addEventListener("click", () => {
          const video = document.createElement("video");
          video.src = asset(p.file);
          video.controls = true;
          video.autoplay = true;
          video.playsInline = true;
          video.setAttribute("playsinline", "");
          // Short form: sin pantalla completa (ni botón, ni doble clic, ni Picture-in-Picture, ni descarga)
          video.controlsList = "nofullscreen nodownload noremoteplayback";
          video.disablePictureInPicture = true;
          video.addEventListener("dblclick", (e) => e.preventDefault());
          video.addEventListener("webkitbeginfullscreen", (e) => { if (video.webkitExitFullscreen) video.webkitExitFullscreen(); });
          if (p.thumb) video.poster = asset(p.thumb);
          // Al reproducir: se quitan la miniatura, el ▶ y el título, pero el botón "Ver en IG" se mantiene arriba
          const ov = media.querySelector(".short-overlay");
          media.querySelectorAll("img, video, .play").forEach((n) => n.remove());
          if (ov) {
            const h3 = ov.querySelector("h3");
            if (h3) h3.remove();
            ov.style.background = "none";
            ov.style.justifyContent = "flex-start";
            ov.style.paddingTop = "16px";
          }
          media.prepend(video);
          video.play().catch(() => {});
        });
        media.appendChild(play);
      } else {
        const img = el("img");
        img.loading = "lazy";
        img.alt = title;
        img.referrerPolicy = "no-referrer";
        // Si no hay miniatura propia, se intenta la portada pública del post; si falla, la tarjeta queda sin imagen
        img.src = p.thumb ? asset(p.thumb) : `${igUrl}media/?size=l`;
        img.onerror = () => img.remove();
        media.appendChild(img);
        // Sin vídeo local: al pulsar se abre el post en Instagram
        const btn = el("button", "play", "▶");
        btn.setAttribute("aria-label", title || "Instagram");
        btn.addEventListener("click", openInstagram);
        media.appendChild(btn);
      }
    } else if (p.youtube || p.vimeo) {
      // Miniatura + botón de play: el vídeo solo se carga al pulsar
      const img = el("img");
      img.loading = "lazy";
      img.alt = title;
      if (p.youtube) {
        if (p.thumb) {
          img.src = asset(p.thumb);
        } else {
          // maxresdefault = 1280x720 (nítida). Si el vídeo no la tiene, se usa hqdefault (480x360).
          const hq = `https://i.ytimg.com/vi/${p.youtube}/hqdefault.jpg`;
          img.onerror = () => { img.onerror = null; img.src = hq; };
          img.onload = () => { if (img.naturalWidth && img.naturalWidth <= 120) { img.onload = null; img.src = hq; } };
          img.src = `https://i.ytimg.com/vi/${p.youtube}/maxresdefault.jpg`;
        }
        img.alt = title;
      } else if (p.thumb) {
        img.src = asset(p.thumb);
        img.alt = title;
      } else {
        // Vimeo no tiene miniatura fija: se pide a su API pública
        fetch(`https://vimeo.com/api/oembed.json?url=https://vimeo.com/${p.vimeo}&width=1280`)
          .then((r) => r.json())
          .then((d) => {
            if (d.thumbnail_url) {
              img.src = d.thumbnail_url;
              img.alt = title;
            }
          })
          .catch(() => {});
      }

      const btn = el("button", "play", "▶");
      btn.setAttribute("aria-label", title);
      btn.addEventListener("click", () => {
        // Abriendo la web desde un archivo (file://) YouTube siempre da el error 153: no hay origen que enviar.
        // Solo en ese caso (pruebas en local) se abre el vídeo en YouTube; en http(s) se reproduce dentro de la web.
        if (p.youtube && location.protocol === "file:") {
          window.open(`https://www.youtube.com/watch?v=${p.youtube}`, "_blank", "noopener");
          return;
        }
        const iframe = document.createElement("iframe");
        // Error 153 de YouTube = el reproductor no recibe el "referrer" de tu web.
        // Se envía explícitamente (referrerPolicy) y se añade el origen del sitio.
        iframe.referrerPolicy = "strict-origin-when-cross-origin";
        if (p.youtube) {
          const q = new URLSearchParams({ autoplay: "1", rel: "0", playsinline: "1", modestbranding: "1" });
          if (/^https?:$/.test(location.protocol)) q.set("origin", location.origin);
          iframe.src = `https://www.youtube.com/embed/${p.youtube}?${q.toString()}`;
        } else {
          iframe.src = `https://player.vimeo.com/video/${p.vimeo}?autoplay=1&title=0&byline=0&portrait=0`;
        }
        iframe.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media; clipboard-write";
        iframe.allowFullscreen = true;
        iframe.title = title;
        media.innerHTML = "";
        media.appendChild(iframe);
      });
      media.append(img, btn);
    } else if (p.file) {
      // Vídeo local: se reproduce en silencio al pasar el ratón
      const video = document.createElement("video");
      video.src = asset(p.file);
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "metadata";
      if (p.thumb) video.poster = asset(p.thumb);
      media.addEventListener("mouseenter", () => video.play().catch(() => {}));
      media.addEventListener("mouseleave", () => video.pause());
      media.appendChild(video);
    } else if (p.thumb) {
      const img = el("img");
      img.loading = "lazy";
      img.src = asset(p.thumb);
      img.alt = title;
      media.appendChild(img);
      // Vídeo alojado en otra web que no se puede incrustar (p. ej. RTPA): miniatura + play que abre el enlace en otra pestaña
      if (p.link) {
        const btn = el("button", "play", "▶");
        btn.setAttribute("aria-label", title);
        btn.addEventListener("click", () => window.open(p.link, "_blank", "noopener"));
        media.appendChild(btn);
      }
    } else {
      media.classList.add("empty");
    }

    // Título dentro de la miniatura (abajo a la izquierda) en TODAS las tarjetas.
    // El botón ("Watch video" / "Ver en IG") solo aparece en las tarjetas que aún no tienen vídeo.
    // Al pulsar play y cargarse el reproductor, el título desaparece junto con la miniatura.
    if (title || noVideo) {
      const overlay = el("div", "short-overlay");
      if (title) overlay.appendChild(el("h3", "", title));
      if (noVideo) {
        const label = p.type === "short" ? T.igButton : T.watchBtn;
        const href = p.link || (p.type === "short" ? SITE.instagram : "");
        let btn;
        if (href) {
          btn = el("a", "short-btn", label);
          btn.href = href;
          btn.target = "_blank";
          btn.rel = "noopener";
        } else {
          btn = el("span", "short-btn", label);
        }
        overlay.appendChild(btn);
      }
      // Short con post de Instagram: botón bajo el título que lleva al post. Pulsar en cualquier otra parte de la miniatura reproduce el vídeo en la web.
      if (!noVideo && p.type === "short") {
        const ig = el("a", "short-btn", T.igButton);
        ig.href = p.instagram ? `https://www.instagram.com/p/${p.instagram}/` : (p.link || SITE.instagram);
        ig.target = "_blank";
        ig.rel = "noopener";
        overlay.appendChild(ig);
      }
      // Long form: botón bajo el título que abre el vídeo en YouTube (o en el enlace indicado). CGI Videos no lo lleva.
      if (!noVideo && p.type === "video" && (p.youtube || p.link)) {
        const yt = el("a", "short-btn", T.watchBtn);
        yt.href = p.youtube ? `https://www.youtube.com/watch?v=${p.youtube}` : p.link;
        yt.target = "_blank";
        yt.rel = "noopener";
        overlay.appendChild(yt);
      }
      media.appendChild(overlay);
    }
    article.append(media);
    return article;
  }
  function renderGrid(id, items) {
    const grid = document.getElementById(id);
    if (!grid) return;
    if (items.length) grid.classList.add(items[0].type === "short" ? "grid--short" : "grid--wide");
    items.forEach((p) => grid.appendChild(card(p)));
  }

  renderGrid("grid-video", PROJECTS.filter((p) => p.type === "video"));
  renderGrid("grid-short", PROJECTS.filter((p) => p.type === "short"));
  renderGrid("grid-product", PROJECTS.filter((p) => p.type === "product"));

  // 5. Animación fade in / fade out al hacer scroll
  const targets = [
    ".section-head h2", ".section-head p",
    ".card",
    ".about-copy > *", ".about-figure", ".about-h2", ".tool-group", ".cert-card", ".logo-card",
    ".contact .eyebrow", ".contact > .wrap > p.muted",
    ".contact-links li"
  ];
  const items = document.querySelectorAll(targets.join(","));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !reduce) {
    // Pequeño retardo escalonado entre elementos hermanos (tarjetas, enlaces…)
    items.forEach((node) => {
      const index = Array.prototype.indexOf.call(node.parentNode.children, node);
      node.style.setProperty("--d", Math.min(index, 4) * 90 + "ms");
      node.classList.add("reveal");
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");          // entra: fade in
          } else if (e.boundingClientRect.top > 0) {
            e.target.classList.remove("in-view");       // sale por abajo (subes): fade out
          }
          // si sale por arriba (bajas) se queda visible
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    items.forEach((node) => io.observe(node));
  }

  // 6. Barra superior: se oculta hacia arriba al bajar y reaparece al subir
  const nav = document.querySelector(".nav");
  if (nav) {
    const TOP = 80;      // cerca del inicio la barra siempre se ve
    const MIN_MOVE = 6;  // px mínimos de scroll para reaccionar (evita parpadeos)
    let lastY = window.scrollY;
    let ticking = false;

    function updateNav() {
      const y = window.scrollY;
      const delta = y - lastY;
      if (y <= TOP) {
        nav.classList.remove("nav--hidden");
        lastY = y;
      } else if (Math.abs(delta) > MIN_MOVE) {
        nav.classList.toggle("nav--hidden", delta > 0); // baja: oculta · sube: muestra
        lastY = y;
      }
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(updateNav);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  // 8. Vídeo del hero: quita el marcador al verse el vídeo y se reproduce una sola vez.
  //    LEAD s antes de terminar (.is-moving): el vídeo se desplaza a la derecha y sale la descripción personal;
  //    al terminar (.is-done):
  //    el hover muestra la imagen + el botón "My work" (que lleva a Long form).
  (function () {
    const stage = document.querySelector(".hero-stage");
    const wrap = document.querySelector(".hero-video-wrap");
    const video = document.querySelector(".hero-video");
    const placeholder = document.querySelector(".hero-video-placeholder");
    const pill = document.querySelector(".hero-work-pill");
    if (!stage || !wrap || !video) return;

    const hidePlaceholder = () => { if (placeholder) placeholder.remove(); };
    video.addEventListener("playing", hidePlaceholder, { once: true });
    if (!video.paused && video.readyState >= 3) hidePlaceholder();

    // TIEMPOS (se cambian en data.js):
    //  - LEAD (heroUnfoldLead): el logo se despliega (vídeo a la derecha + texto) esos segundos ANTES de que termine el vídeo del logo.
    //  - BG_START (heroBgStartTime): segundo del vídeo del logo en el que empieza el vídeo de fondo.
    //    Es una variable APARTE: cambiarla no mueve el logo, y cambiar LEAD no mueve el vídeo de fondo.
    // El hover con la imagen y el botón "About me" se activa cuando el vídeo del logo termina del todo (is-done).
    const LEAD = SITE.heroUnfoldLead == null ? 1 : SITE.heroUnfoldLead;
    const BG_START = SITE.heroBgStartTime == null ? 4 : SITE.heroBgStartTime;
    function markMoving() {
      if (stage.classList.contains("is-moving")) return;
      stage.classList.add("is-moving");
    }
    function startBackground() {
      if (document.body.dataset.heroBgGo) return;
      document.body.dataset.heroBgGo = "1";
      document.dispatchEvent(new Event("hero:bg-start")); // avisa al vídeo de fondo: es su momento de empezar
    }
    // Ejecuta fn cuando el vídeo del logo llega al segundo t (exacto al fotograma si el navegador lo permite)
    function atLogoTime(t, fn) {
      let fired = false;
      const fire = () => { if (!fired) { fired = true; fn(); } };
      if (t <= video.currentTime) { fire(); return; }
      if ("requestVideoFrameCallback" in video) {
        const watch = (now, meta) => {
          if (fired) return;
          if (meta.mediaTime >= t) fire(); else video.requestVideoFrameCallback(watch);
        };
        video.requestVideoFrameCallback(watch);
      }
      setTimeout(fire, (t - video.currentTime) * 1000 + 80); // red de seguridad con el reloj normal
    }
    function markDone() {
      markMoving();
      stage.classList.add("is-done");
      if (pill) pill.tabIndex = 0;
    }
    video.addEventListener("playing", () => {
      const duration = isFinite(video.duration) && video.duration > 0 ? video.duration : 5;
      atLogoTime(duration - LEAD, markMoving);
      atLogoTime(BG_START, startBackground);
    }, { once: true });
    video.addEventListener("ended", markDone, { once: true });
    // Si no hay ningún archivo de vídeo, se simulan los 5 s de la animación para poder probar el efecto
    const sources = video.querySelectorAll("source");
    if (sources.length) {
      sources[sources.length - 1].addEventListener("error", () => {
        setTimeout(markMoving, Math.max(0, 5 - LEAD) * 1000);
        setTimeout(startBackground, Math.max(0, BG_START) * 1000);
        setTimeout(markDone, 5000);
      }, { once: true });
    }
    if (video.ended) markDone();

    // Seguridad: si el navegador bloquea el autoplay o el vídeo no termina, el texto se muestra igualmente
    video.addEventListener("playing", () => {
      const secs = isFinite(video.duration) && video.duration > 0 ? video.duration : 5;
      setTimeout(markDone, (secs + 1.5) * 1000);
    }, { once: true });
    const p = video.play();
    if (p && p.catch) p.catch((err) => {
      if (err && err.name === "NotAllowedError") { markDone(); setTimeout(startBackground, Math.max(0, BG_START) * 1000); }
    });

    // Móvil / táctil (sin hover): un toque muestra la imagen y el botón; otro toque fuera lo oculta
    if (window.matchMedia("(hover: none)").matches) {
      wrap.addEventListener("click", (e) => {
        if (!stage.classList.contains("is-done") || e.target.closest(".hero-work-pill")) return;
        wrap.classList.toggle("is-open-touch");
      });
      document.addEventListener("click", (e) => {
        if (!wrap.contains(e.target)) wrap.classList.remove("is-open-touch");
      });
    }
  })();

  // 7. Desenfoque inferior: desaparece al llegar al final de la página y vuelve al subir
  (function () {
    let ticking = false;
    function updateBlur() {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      document.body.classList.toggle("at-bottom", atBottom);
      ticking = false;
    }
    function onScroll() {
      if (!ticking) { requestAnimationFrame(updateBlur); ticking = true; }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("load", updateBlur);
    updateBlur();
  })();

  // 10. Título de Contacto: al llegar a la sección brilla un momento en verde y morado
  //     (el tono da 2 vueltas completas en 0,7 s; ver @keyframes contact-glow en style.css)
  (function () {
    const title = document.querySelector(".contact .eyebrow");
    if (!title || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    title.addEventListener("animationend", () => title.classList.remove("glow-spin"));
    new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        title.classList.remove("glow-spin");
        if (e.isIntersecting) {
          void title.offsetWidth; // reinicia la animación si vuelves a entrar
          title.classList.add("glow-spin");
        }
      });
    }, { threshold: 0.8 }).observe(title);
  })();

  // 11. Altura de la barra superior (--nav-h): el vídeo de fondo del hero empieza justo debajo de su línea blanca
  (function () {
    const nav = document.querySelector(".nav");
    if (!nav) return;
    const set = () => document.documentElement.style.setProperty("--nav-h", nav.offsetHeight + "px");
    set();
    window.addEventListener("resize", set);
    window.addEventListener("load", set);
  })();

  // 12. Vídeo de fondo del hero (ping-pong).
  //     Empieza a reproducirse en su propio momento (SITE.heroBgStartTime en data.js, independiente del logo; evento "hero:bg-start").
  //     Va hacia delante hasta el final; entonces retrocede hasta el fotograma SITE.heroBgLoopFrame (76 a 24 fps)
  //     y vuelve a avanzar, en bucle infinito. Así el archivo puede ser corto y ligero.
  //     Se pausa fuera de pantalla y con "reducir movimiento" se queda en un fotograma fijo.
  //     En la página About me (data-loop-only) solo se muestra la parte del bucle, sin la primera parte del vídeo.
  (function () {
    const bg = document.querySelector(".hero-bg-video");
    if (!bg) return;
    const fps = SITE.heroBgFps || 24;
    const turnTime = (SITE.heroBgLoopFrame == null ? 76 : SITE.heroBgLoopFrame) / fps; // segundo donde se invierte el sentido
    const reverseSpeed = SITE.heroBgReverseSpeed || 1;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let phase = "idle"; // idle | forward | reverse | static
    let inView = true;
    let raf = 0;
    let lastTs = 0;
    let revT = 0; // posición "virtual" del vídeo mientras retrocede

    function forward() {
      phase = "forward";
      if (!inView) return;
      const p = bg.play();
      if (p && p.catch) p.catch(() => {});
    }

    // Hacia atrás: los navegadores no reproducen en reversa, así que se retrocede a mano fotograma a fotograma.
    function reverseStep(ts) {
      raf = 0;
      if (phase !== "reverse" || !inView) return;
      const dt = lastTs ? (ts - lastTs) / 1000 : 0;
      lastTs = ts;
      revT -= dt * reverseSpeed;
      if (revT <= turnTime) {
        bg.currentTime = turnTime;
        lastTs = 0;
        forward();
        return;
      }
      if (!bg.seeking) bg.currentTime = revT; // si el navegador aún busca el fotograma anterior, se salta este paso
      raf = requestAnimationFrame(reverseStep);
    }

    function startReverse() {
      phase = "reverse";
      bg.pause();
      revT = bg.duration || bg.currentTime;
      lastTs = 0;
      if (inView) raf = requestAnimationFrame(reverseStep);
    }

    bg.addEventListener("ended", () => { if (phase === "forward") startReverse(); });

    // data-loop-only (página About me): solo se ve la parte del bucle. El vídeo empieza en el fotograma
    // heroBgLoopFrame y sigue invisible hasta estar colocado ahí, así el principio nunca se muestra.
    const loopOnly = bg.hasAttribute("data-loop-only");
    function start() {
      if (phase !== "idle") return;
      phase = "starting";
      const at = loopOnly || reduceMotion ? turnTime : 0;
      const go = () => {
        const ready = () => {
          bg.classList.add("is-playing");
          if (reduceMotion) { phase = "static"; return; } // fotograma fijo
          forward();
        };
        if (Math.abs(bg.currentTime - at) < 0.001) ready();
        else { bg.addEventListener("seeked", ready, { once: true }); bg.currentTime = at; }
      };
      if (bg.readyState >= 1) go(); else bg.addEventListener("loadedmetadata", go, { once: true });
    }

    // Arranca cuando lo indica el bloque 8 (heroBgStartTime); si ya ocurrió, o no hay logo en la página, arranca ya
    if (!document.querySelector(".hero-stage") || document.body.dataset.heroBgGo) start();
    else document.addEventListener("hero:bg-start", start, { once: true });

    // Pausa fuera de pantalla (ahorra batería) y reanuda donde estaba
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          inView = e.isIntersecting;
          if (!inView) {
            bg.pause();
            if (raf) { cancelAnimationFrame(raf); raf = 0; }
            lastTs = 0;
          } else if (phase === "forward") {
            forward();
          } else if (phase === "reverse" && !raf) {
            lastTs = 0;
            raf = requestAnimationFrame(reverseStep);
          }
        });
      }).observe(bg.closest(".hero, .about-page") || bg);
    }
  })();

  // 13. Menú "Services": desplegable con Long form, Short form y CGI Videos.
  //     Con ratón se abre al pasar por encima (CSS); con toque o teclado, al pulsar el botón.
  (function () {
    const dd = document.querySelector(".nav-dropdown");
    if (!dd) return;
    const trigger = dd.querySelector(".nav-dd-trigger");
    const hoverCapable = window.matchMedia("(hover: hover)").matches;
    const open = () => { dd.classList.add("open"); trigger.setAttribute("aria-expanded", "true"); };
    const close = () => { dd.classList.remove("open"); trigger.setAttribute("aria-expanded", "false"); };
    trigger.addEventListener("click", (e) => {
      if (hoverCapable && e.detail !== 0) return; // con ratón ya se abre solo al pasar por encima
      dd.classList.contains("open") ? close() : open();
    });
    dd.querySelectorAll(".nav-dd-menu a").forEach((a) => {
      a.addEventListener("click", () => { close(); a.blur(); });
    });
    document.addEventListener("click", (e) => { if (!dd.contains(e.target)) close(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && dd.classList.contains("open")) { close(); trigger.focus(); }
    });
    dd.addEventListener("focusout", (e) => { if (!dd.contains(e.relatedTarget)) close(); });
    window.addEventListener("scroll", close, { passive: true });
  })();
})();
