(() => {
  const root = document.documentElement;
  const slides = [...document.querySelectorAll(".slide")];
  const total = slides.length;
  const $ = (id) => document.getElementById(id);
  const pad = (n) => String(n).padStart(2, "0");
  let current = 0;

  /* ---------- Mapa animado de Venezuela ---------- */
  // [longitud, latitud, nombre, posición de la etiqueta]
  const CITIES = {
    maracaibo: [-71.64, 10.65, "Maracaibo", "l"],
    coro: [-69.67, 11.40, "Coro", "r"],
    barquisimeto: [-69.32, 10.07, "Barquisimeto", "b"],
    merida: [-71.15, 8.59, "Mérida", "l"],
    sancristobal: [-72.23, 7.77, "San Cristóbal", "b"],
    barinas: [-70.20, 8.62, "Barinas", "r"],
    valencia: [-68.00, 10.16, "Valencia", "tl"],
    maracay: [-67.60, 10.25, "", ""],
    caracas: [-66.90, 10.49, "Caracas", "r"],
    sanfernando: [-67.47, 7.89, "San Fernando", "r"],
    puertoayacucho: [-67.62, 5.66, "Puerto Ayacucho", "r"],
    barcelona: [-64.69, 10.13, "Barcelona", "b"],
    cumana: [-64.17, 10.45, "Cumaná", "t"],
    maturin: [-63.18, 9.75, "Maturín", "r"],
    ciudadbolivar: [-63.55, 8.12, "Ciudad Bolívar", "l"],
    ciudadguayana: [-62.65, 8.30, "Ciudad Guayana", "b"],
  };
  const LINKS = [
    ["caracas", "valencia"], ["valencia", "barquisimeto"], ["barquisimeto", "maracaibo"],
    ["maracaibo", "merida"], ["merida", "sancristobal"], ["barinas", "merida"],
    ["barinas", "valencia"], ["coro", "barquisimeto"], ["valencia", "maracay"],
    ["maracay", "caracas"], ["caracas", "barcelona"], ["barcelona", "cumana"],
    ["cumana", "maturin"], ["maturin", "ciudadguayana"], ["ciudadguayana", "ciudadbolivar"],
    ["caracas", "sanfernando"], ["sanfernando", "puertoayacucho"], ["caracas", "maracaibo"],
    ["caracas", "ciudadguayana"], ["valencia", "ciudadbolivar"], ["coro", "caracas"],
  ];
  const HOT = ["caracas", "valencia", "maracaibo", "barquisimeto", "ciudadguayana"];
  const proj = (lon, lat) => [(lon + 73.6) * 60, (12.6 - lat) * 60];
  const rnd = (a, b) => a + Math.random() * (b - a);

  function drawMap(svg, kind) {
    const full = kind === "full";
    svg.setAttribute("viewBox", "40 20 690 430");
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    let s = "";

    // retícula de puntos
    s += '<defs><pattern id="dots-' + kind + '" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" class="grid-dots"/></pattern></defs>';
    s += '<rect x="40" y="20" width="690" height="430" fill="url(#dots-' + kind + ')" opacity="' + (full ? 1 : .6) + '"/>';

    // rutas y cometas
    LINKS.forEach(([a, b], i) => {
      const [x1, y1] = proj(CITIES[a][0], CITIES[a][1]);
      const [x2, y2] = proj(CITIES[b][0], CITIES[b][1]);
      const dx = x2 - x1, dy = y2 - y1, k = .22;
      const cx = (x1 + x2) / 2 - dy * k, cy = (y1 + y2) / 2 + dx * k - Math.hypot(dx, dy) * .08;
      const d = `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
      s += `<path class="link" d="${d}"/>`;
      const back = Math.random() > .5;
      const dd = back ? `M${x2.toFixed(1)} ${y2.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}` : d;
      const t = (kind === "faint" ? rnd(5, 8) : rnd(2.6, 4.6)).toFixed(2);
      s += `<path class="comet${i % 3 === 0 ? " v" : ""}" pathLength="100" d="${dd}" style="--t:${t}s;--d:${(-rnd(0, 6)).toFixed(2)}s"/>`;
    });

    // ciudades
    Object.entries(CITIES).forEach(([key, [lon, lat, name, pos]]) => {
      const [x, y] = proj(lon, lat);
      const hot = HOT.includes(key);
      s += `<circle class="pulse" cx="${x}" cy="${y}" r="4" style="--d:${(-rnd(0, 3)).toFixed(2)}s"/>`;
      s += `<circle class="city" cx="${x}" cy="${y}" r="${hot ? 3.2 : 2.3}"/>`;
      const showLabel = name && kind !== "faint" && (full || hot);
      if (showLabel) {
        const o = { l: [-9, 4, "end"], r: [9, 4, "start"], b: [0, 17, "middle"], t: [0, -10, "middle"], tl: [-8, -7, "end"] }[pos];
        s += `<text class="label${hot ? " hot" : ""}" x="${x + o[0]}" y="${y + o[1]}" text-anchor="${o[2]}">${name}</text>`;
      }
    });

    // stands de las expos
    if (kind !== "faint") {
      s += stand("caracas", -34, "", "Ciudad Inteligente");
      s += stand("valencia", 40, "g", "Agrotech");
    }
    svg.innerHTML = s;
  }

  function stand(key, offY, tone, title) {
    const [x, y] = proj(CITIES[key][0], CITIES[key][1]);
    const sy = y + offY;
    const above = offY < 0;
    const ly = above ? sy - 22 : sy + 24;
    return `
      <line class="pole" x1="${x}" y1="${y}" x2="${x}" y2="${above ? sy + 6 : sy - 12}" stroke="rgba(238,237,247,.35)" stroke-dasharray="2 3"/>
      <circle class="stand-ring ${tone}" cx="${x}" cy="${y}" r="6"/>
      <g class="stand ${tone}" transform="translate(${x} ${sy})">
        <g>
          <rect class="body" x="-11" y="-4" width="22" height="10" rx="1.5"/>
          <path class="roof" d="M-14 -4 L-10 -13 L10 -13 L14 -4 Q11.6 -1 9.3 -4 Q7 -1 4.6 -4 Q2.3 -1 0 -4 Q-2.3 -1 -4.6 -4 Q-7 -1 -9.3 -4 Q-11.6 -1 -14 -4 Z"/>
          <g class="people"><circle cx="-16" cy="4" r="2"/><circle cx="16" cy="3" r="2"/><circle cx="19" cy="7" r="1.6"/></g>
        </g>
      </g>
      <text class="stand-label ${tone}" x="${x}" y="${ly}" text-anchor="middle">${title}</text>`;
  }

  document.querySelectorAll("svg[data-map]").forEach((svg) => drawMap(svg, svg.dataset.map));

  /* ---------- Revelado escalonado ---------- */
  slides.forEach((s) => s.querySelectorAll(".r").forEach((el, i) => el.style.setProperty("--i", i)));

  /* ---------- Videos ---------- */
  const ytId = (v) => {
    if (!v) return "";
    const m = String(v).match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/);
    return m ? m[1] : String(v).trim();
  };
  function renderFrame(frame) {
    const id = ytId((window.VIDEOS || {})[frame.dataset.video]);
    const title = frame.dataset.title;
    if (!id) {
      frame.innerHTML = '<div class="soon"><div><div class="yt"></div><b>Muy pronto en YouTube</b><span>Estamos terminando de subir este video.</span></div></div>';
      return;
    }
    frame.innerHTML = "";
    const btn = document.createElement("button");
    btn.className = "play";
    btn.setAttribute("aria-label", "Reproducir: " + title);
    btn.innerHTML = `<img alt="" loading="lazy" src="https://i.ytimg.com/vi/${id}/hqdefault.jpg"><i></i>`;
    btn.addEventListener("click", () => {
      frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1" title="${title}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    });
    frame.appendChild(btn);
  }
  const frames = [...document.querySelectorAll(".frame[data-video]")];
  frames.forEach(renderFrame);
  const stopVideos = (slide) => slide.querySelectorAll(".frame iframe").forEach((f) => renderFrame(f.parentElement));

  /* ---------- Índice ---------- */
  const tocList = $("tocList");
  slides.forEach((s, i) => {
    const li = document.createElement("li");
    if (s.classList.contains("chapter")) li.className = "chap";
    li.innerHTML = `<button type="button"><span>${pad(i + 1)}</span>${s.dataset.title}</button>`;
    li.firstChild.addEventListener("click", () => { closeToc(); goTo(i); });
    tocList.appendChild(li);
  });
  const drawer = $("drawer");
  const openToc = () => { drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); };
  const closeToc = () => { drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); };
  $("openToc").addEventListener("click", openToc);
  $("closeToc").addEventListener("click", closeToc);
  drawer.addEventListener("click", (e) => { if (e.target === drawer) closeToc(); });

  /* ---------- Indicadores ---------- */
  $("total").textContent = pad(total);
  function updateHud(i) {
    current = i;
    $("cur").textContent = pad(i + 1);
    $("where").textContent = slides[i].dataset.title;
    $("progress").style.width = ((i + 1) / total) * 100 + "%";
    $("prev").disabled = i === 0;
    $("next").disabled = i === total - 1;
    [...tocList.children].forEach((li, k) => li.firstChild.classList.toggle("cur", k === i));
    if (history.replaceState) history.replaceState(null, "", "#" + (i + 1));
  }

  /* ---------- Las dos vistas ---------- */
  // Teléfono (o pantalla baja y táctil): lectura vertical. Computadora y tablet: diapositivas.
  const phoneQuery = matchMedia("(max-width: 820px), (max-height: 540px) and (pointer: coarse)");
  let mode = "";
  let observer = null;

  function goTo(i) {
    i = Math.max(0, Math.min(total - 1, i));
    if (mode === "deck") showSlide(i);
    else slides[i].scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function showSlide(i) {
    const prev = slides[current];
    const forward = i >= current;
    slides.forEach((s, k) => {
      const on = k === i;
      s.classList.toggle("leaving-left", !on && k < i);
      s.style.setProperty("--from", forward ? "40px" : "-40px");
      s.classList.toggle("active", on);
      s.classList.toggle("live", on);
      s.classList.toggle("seen", on);
      s.setAttribute("aria-hidden", on ? "false" : "true");
      if ("inert" in s) s.inert = !on;
    });
    if (prev && prev !== slides[i]) stopVideos(prev);
    slides[i].scrollTop = 0;
    updateHud(i);
  }

  function enterDeck(start) {
    mode = "deck";
    root.classList.add("mode-deck");
    root.classList.remove("mode-scroll");
    if (observer) { observer.disconnect(); observer = null; }
    current = start;
    showSlide(start);
  }

  function enterScroll(start) {
    mode = "scroll";
    root.classList.add("mode-scroll");
    root.classList.remove("mode-deck");
    slides.forEach((s) => {
      s.classList.remove("active", "leaving-left");
      s.removeAttribute("aria-hidden");
      if ("inert" in s) s.inert = false;
    });
    observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const s = e.target;
        if (e.isIntersecting) s.classList.add("seen");
        s.classList.toggle("live", e.isIntersecting);
        if (!e.isIntersecting) stopVideos(s);
      });
    }, { threshold: .12 });
    const center = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) updateHud(slides.indexOf(e.target)); });
    }, { rootMargin: "-50% 0px -50% 0px" });
    slides.forEach((s) => { observer.observe(s); center.observe(s); });
    const prevDisconnect = observer.disconnect.bind(observer);
    observer.disconnect = () => { prevDisconnect(); center.disconnect(); };
    updateHud(start);
    requestAnimationFrame(() => { slides[start].scrollIntoView({ block: "start" }); revealVisible(); });
  }

  // Respaldo por si el navegador tarda en avisar qué sección está a la vista
  function revealVisible() {
    if (mode !== "scroll") return;
    const h = innerHeight;
    slides.forEach((s) => {
      const r = s.getBoundingClientRect();
      if (r.top < h * .9 && r.bottom > 0) s.classList.add("seen", "live");
    });
  }
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; revealVisible(); });
  }, { passive: true });

  function applyMode() {
    const start = current;
    if (phoneQuery.matches) { if (mode !== "scroll") enterScroll(start); }
    else if (mode !== "deck") enterDeck(start);
  }

  const fromHash = () => {
    const n = parseInt(location.hash.slice(1), 10);
    return Number.isFinite(n) ? Math.max(0, Math.min(total - 1, n - 1)) : 0;
  };
  current = fromHash();
  applyMode();
  phoneQuery.addEventListener("change", applyMode);

  /* ---------- Navegación ---------- */
  $("prev").addEventListener("click", () => goTo(current - 1));
  $("next").addEventListener("click", () => goTo(current + 1));

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const n = parseInt(a.getAttribute("href").slice(1), 10);
    if (!Number.isFinite(n)) return;
    e.preventDefault();
    goTo(n - 1);
  });

  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "Escape") return closeToc();
    if (drawer.classList.contains("open")) return;
    if (mode !== "deck") return;
    const next = ["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"];
    const prev = ["ArrowLeft", "ArrowUp", "PageUp", "Backspace"];
    if (e.target.closest("button, a, iframe") && (e.key === " " || e.key === "Enter")) return;
    if (next.includes(e.key)) { e.preventDefault(); goTo(current + 1); }
    else if (prev.includes(e.key)) { e.preventDefault(); goTo(current - 1); }
    else if (e.key === "Home") goTo(0);
    else if (e.key === "End") goTo(total - 1);
    else if (e.key.toLowerCase() === "i") openToc();
  });

  // Rueda o trackpad en la vista de diapositivas
  let wheelLock = 0;
  window.addEventListener("wheel", (e) => {
    if (mode !== "deck" || drawer.classList.contains("open")) return;
    const s = slides[current];
    const canScroll = s.scrollHeight > s.clientHeight + 4;
    if (canScroll) {
      const atTop = s.scrollTop <= 0, atEnd = s.scrollTop + s.clientHeight >= s.scrollHeight - 2;
      if ((e.deltaY > 0 && !atEnd) || (e.deltaY < 0 && !atTop)) return;
    }
    const now = Date.now();
    if (now < wheelLock || Math.abs(e.deltaY) < 24) return;
    wheelLock = now + 900;
    goTo(current + (e.deltaY > 0 ? 1 : -1));
  }, { passive: true });

  // Deslizar en tablets (vista de diapositivas)
  let tx = 0, ty = 0;
  window.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  window.addEventListener("touchend", (e) => {
    if (mode !== "deck") return;
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) goTo(current + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();
