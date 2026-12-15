(() => {
  "use strict";
  const data = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const animate = !reduced && !!window.gsap && !!window.ScrollTrigger;

  const node = (tag, props = {}, ...children) => {
    const el = Object.assign(document.createElement(tag), props);
    el.append(...children);
    return el;
  };

  /* ---------- poster art (generated SVG, no image files) ---------- */
  let artId = 0;
  function poster(kind, [c1, c2]) {
    const id = "g" + artId++;
    const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
    const grid = many(11, i => `<path d="M${i * 40} 0V300M0 ${i * 30}H400" stroke="#fff" opacity=".07"/>`);
    const spark = (x, y, i) => `<circle class="twinkle" style="animation-delay:-${i * .4}s" cx="${x}" cy="${y}" r="4" fill="${c1}"/>`;
    const trace = d => `<path d="${d}" fill="none" stroke="${c1}" stroke-width="2" opacity=".35"/><path class="flow" d="${d}" fill="none" stroke="${c1}" stroke-width="2.5"/>`;
    const scenes = {
      circuit: [
        "M148 120H90V60H40", "M252 120H310V60H360", "M170 230H100V260H30", "M230 230H300V260H370", "M200 62V20"
      ].map(trace).join("") +
        [[40, 60], [360, 60], [30, 260], [370, 260], [200, 20]].map(([x, y], i) => spark(x, y, i)).join("") +
        `<g class="bob"><path d="M150 70H250V120Q250 172 200 178Q150 172 150 120Z" fill="${c1}"/><path d="M150 86H122Q122 134 160 140M250 86H278Q278 134 240 140" fill="none" stroke="${c1}" stroke-width="10"/><rect x="190" y="176" width="20" height="32" fill="${c1}"/><rect x="158" y="208" width="84" height="22" rx="6" fill="${c1}"/><text x="200" y="138" text-anchor="middle" font-size="58" font-weight="700" font-family="sans-serif" fill="#1a1040">1</text></g>`,
      code: `<g class="bob"><rect x="62" y="52" width="276" height="196" rx="16" fill="#070b24" stroke="${c1}" stroke-width="2"/>` +
        ["#ff5f57", "#febc2e", "#28c840"].map((c, i) => `<circle cx="${86 + i * 18}" cy="74" r="5" fill="${c}"/>`).join("") +
        [[0, 70], [1, 130], [1, 100], [2, 80], [2, 150], [1, 60], [0, 40]].map(([indent, width], i) =>
          `<rect x="${86 + indent * 22}" y="${98 + i * 20}" width="${width}" height="8" rx="4" fill="${[c1, "#ff5fd2", "#7c5cff"][i % 3]}"/>`).join("") +
        `<rect class="twinkle" x="134" y="216" width="8" height="14" fill="#fff"/></g>
        <g font-family="monospace" font-weight="700" fill="${c1}"><text class="bob" x="18" y="190" font-size="40">{ }</text><text class="bob" style="animation-delay:-2s" x="338" y="128" font-size="26">&lt;/&gt;</text></g>`,
      phone: `<circle cx="200" cy="150" r="115" fill="none" stroke="${c1}" opacity=".35" class="flow"/>
        <g class="bob"><rect x="145" y="36" width="110" height="228" rx="22" fill="#070b24" stroke="${c1}" stroke-width="3"/><rect x="182" y="46" width="36" height="6" rx="3" fill="${c1}"/>` +
        many(12, i => `<rect class="twinkle" style="animation-delay:-${(i * .37) % 2.4}s" x="${160 + (i % 3) * 29}" y="${72 + Math.floor(i / 3) * 34}" width="22" height="22" rx="7" fill="${[c1, "#35e0ff", "#7c5cff", "#ff5fd2"][i % 4]}"/>`) +
        `<rect x="160" y="222" width="80" height="22" rx="11" fill="${c1}"/></g>` +
        [[86, 110], [320, 90], [316, 222], [90, 220]].map(([x, y], i) => spark(x, y, i)).join(""),
      face: `<g fill="none" stroke="${c1}" stroke-width="2"><ellipse cx="200" cy="155" rx="72" ry="94"/><path d="M128 155H272M200 61V249M145 96L200 155L255 96M145 214L200 155L255 214" opacity=".45"/>
        <path d="M100 80V44H136M264 44H300V80M300 230V266H264M136 266H100V230" stroke-width="5"/><path d="M170 196Q200 218 230 196" stroke-width="4"/></g>` +
        [[172, 130], [228, 130], [200, 164], [145, 96], [255, 96], [145, 214], [255, 214], [200, 61], [200, 249]].map(([x, y], i) => spark(x, y, i)).join("") +
        `<rect class="scan" x="100" y="60" width="200" height="4" fill="${c1}" filter="url(#${id}b)"/><rect class="scan" x="100" y="61" width="200" height="2" fill="#fff"/>`
    };
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="#090d2c"/></linearGradient>
      <radialGradient id="${id}r"><stop offset="0" stop-color="${c1}" stop-opacity=".45"/><stop offset="1" stop-color="${c1}" stop-opacity="0"/></radialGradient>
      <filter id="${id}b" x="-20%" y="-600%" width="140%" height="1300%"><feGaussianBlur stdDeviation="5"/></filter></defs>
      <rect width="400" height="300" fill="url(#${id})"/>${grid}<circle cx="200" cy="150" r="170" fill="url(#${id}r)"/>${scenes[kind] || scenes.code}</svg>`;
  }

  /* ---------- content ---------- */
  document.title = `${data.name} · Portfolio`;
  $$("[data-field]").forEach(el => (el.textContent = data[el.dataset.field]));
  $("#mail").href = "mailto:" + data.email;

  /* split the name into letters (screen readers still get the plain name) */
  const title = $(".title");
  title.setAttribute("aria-label", data.name);
  title.replaceChildren(...data.name.split(" ").flatMap(word => {
    const el = node("span", { className: "word" }, ...[...word].map(c => node("span", { className: "char", textContent: c })));
    el.setAttribute("aria-hidden", "true");
    return [el, " "];
  }));

  $("#about-text").append(...data.about.split(" ").flatMap(w => [node("span", { className: "w", textContent: w }), " "]));
  $("#stats").append(...data.stats.map(s => {
    const num = node("strong", { textContent: s.value + s.suffix });
    num.dataset.value = s.value;
    num.dataset.suffix = s.suffix;
    return node("li", {}, num, node("span", { textContent: s.label }));
  }));

  let lenis = null;
  const dialog = $("#detail");
  function openProject(p) {
    $("#detail-art").innerHTML = poster(p.art, p.colors);
    $("#detail-meta").textContent = [p.type, p.year].filter(Boolean).join(" · ");
    $("#detail-title").textContent = p.title;
    $("#detail-summary").textContent = p.summary;
    $("#detail-stack").replaceChildren(...p.stack.map(t => node("li", { textContent: t })));
    const link = $("#detail-link");
    link.href = p.link;
    link.hidden = !p.link || p.link === "#";
    dialog.showModal();
    lenis?.stop();
  }
  $(".close", dialog).addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => e.target === dialog && dialog.close());
  dialog.addEventListener("close", () => lenis?.start());

  $("#reel").append(...data.projects.map((p, i) => {
    const art = node("div", { className: "art", innerHTML: poster(p.art, p.colors) });
    const info = node("div", { className: "card-info" },
      node("small", { textContent: [String(i + 1).padStart(2, "0"), p.type, p.year].filter(Boolean).join(" · ") }),
      node("h3", { textContent: p.title }));
    const card = node("button", { className: "card", type: "button" }, art, info);
    card.style.setProperty("--c1", p.colors[0]);
    card.addEventListener("click", () => openProject(p));
    return node("li", { className: "frame" }, card);
  }));

  // Each list is written several times so the loop has no visible seam.
  const fill = (el, words) => el.append(...[...words, ...words, ...words, ...words].map(w => node("span", { textContent: w })));
  fill($("#marquee-top"), data.marqueeTop);
  fill($("#marquee-bottom"), data.marqueeBottom);

  // Icons in card order: robot, mentoring, code, AR.
  const icons = [
    '<rect x="4" y="8" width="16" height="12" rx="4"/><path d="M12 8V4M9 13v2M15 13v2"/><circle cx="12" cy="3" r="1"/>',
    '<path d="M2 9l10-5 10 5-10 5zM6 11v5q6 4 12 0v-5M22 9v6"/>',
    '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    '<path d="M3 8V4h4M17 4h4v4M21 16v4h-4M7 20H3v-4"/><path d="M12 7l5 3v5l-5 3-5-3v-5zM7 10l5 3 5-3M12 13v5"/>'
  ];
  $("#cards").append(...data.skills.map((s, i) => {
    const icon = node("span", { className: "icon", innerHTML: `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[i % icons.length]}</svg>` });
    const card = node("article", { className: "skill" }, icon, node("h3", { textContent: s.title }), node("p", { textContent: s.text }));
    if (s.level) {
      const meter = node("div", { className: "meter" }, node("i"));
      meter.style.setProperty("--level", s.level + "%");
      card.append(meter);
    }
    return card;
  }));

  const medal = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="M9 14.5L7.5 22 12 19.5l4.5 2.5L15 14.5M9.5 9l2 2 3.5-4"/></svg>';
  data.certificates.forEach(c => {
    const link = node("a", { href: c.url, target: "_blank", rel: "noopener" });
    const emblem = c.image
      ? node("img", { className: "emblem", src: c.image, alt: "" })
      : node("span", { className: "icon", innerHTML: medal });
    if (c.featured) link.append(emblem,node("h3", { textContent: c.title }), node("small", { textContent: "Verify ↗" }));
    else link.append(node("span", { textContent: c.title }), node("small", { textContent: "↗" }));
    $(c.featured ? "#badges" : "#courses").append(node("li", {}, link));
  });

  /* certificate pictures that open full size */
  const viewer = $("#viewer");
  $(".close", viewer).addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", e => e.target === viewer && viewer.close());
  viewer.addEventListener("close", () => lenis?.start());
  function openCertificate(c) {
    const img = $("#viewer-img");
    img.src = c.preview;
    img.alt = `${c.title} certificate`;
    [["#viewer-pdf", c.pdf], ["#viewer-credential", c.credential]].forEach(([id, url]) => {
      $(id).hidden = !url;
      if (url) $(id).href = url;
    });
    viewer.showModal();
    lenis?.stop();
  }
  const pictureButton = (c, className, img) => {
    const button = node("button", { className, type: "button" },
      node("img", { alt: `${c.title} certificate`, ...img, src: c.preview }), node("span", { textContent: c.title }));
    button.addEventListener("click", () => openCertificate(c));
    return node("li", {}, button);
  };
  $("#gallery").append(...data.certificates.filter(c => c.preview).map(c => pictureButton(c, "shot")));

  $("#collections").append(...data.collections.map(group => {
    const details = node("details", {},
      node("summary", {}, node("span", { textContent: group.title }), node("small", { textContent: group.items.length })),
      node("ul", {}, ...group.items.map(c => pictureButton(c, "thumb", { loading: "lazy" }))));
    // Opening a group changes the page height, so scroll animations must re-measure.
    details.addEventListener("toggle", () => window.ScrollTrigger?.refresh());
    return details;
  }));

  $("#timeline").append(...data.journey.map(j => node("li", {},
    node("time", { textContent: j.year }), node("h3", { textContent: j.title }), node("p", { textContent: j.text }))));

  $("#training").append(...data.training.map(t => {
    const card = node("li", {}, node("small", { textContent: t.type }), node("h4", { textContent: t.title }));
    if (t.tags) card.append(node("ul", { className: "tags" }, ...t.tags.map(tag => node("li", { textContent: tag }))));
    return card;
  }));

  $("#socials").append(...data.socials.map(s => node("li", {},
    node("a", { href: s.url, textContent: s.label, target: "_blank", rel: "noopener" }))));

  /* ---------- hero canvases: particle network and rotating globe ---------- */
  const hero = $("#hero");
  const sky = $("#sky"), globe = $("#globe");
  const skyCtx = sky.getContext("2d"), globeCtx = globe.getContext("2d");
  const pointer = { x: 0, y: 0, px: -999, py: -999 };
  let w = 0, h = 0, size = 0, dots = [], visible = true, raf = 0;

  // Points spread evenly over a sphere, and the pairs close enough to link.
  const sphere = Array.from({ length: 130 }, (_, i) => {
    const y = 1 - (i / 129) * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996;
    return [Math.cos(a) * r, y, Math.sin(a) * r];
  });
  const links = [];
  sphere.forEach((a, i) => sphere.forEach((b, j) => {
    if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < .42) links.push([i, j]);
  }));

  function fit(canvas, ctx) {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const cw = canvas.clientWidth, ch = canvas.clientHeight;
    canvas.width = cw * dpr;
    canvas.height = ch * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return [cw, ch];
  }
  function resize() {
    [w, h] = fit(sky, skyCtx);
    [size] = fit(globe, globeCtx);
    dots = Array.from({ length: Math.min(110, Math.floor(w * h / 11000)) }, () => ({
      x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .45, vy: (Math.random() - .5) * .45
    }));
  }

  function line(ctx, x1, y1, x2, y2, color) {
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  function circle(ctx, x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawSky() {
    skyCtx.clearRect(0, 0, w, h);
    skyCtx.lineWidth = 1;
    dots.forEach((d, i) => {
      d.x = (d.x + d.vx + w) % w;
      d.y = (d.y + d.vy + h) % h;
      for (let j = i + 1; j < dots.length; j++) {
        const e = dots[j], dist = Math.hypot(d.x - e.x, d.y - e.y);
        if (dist < 120) line(skyCtx, d.x, d.y, e.x, e.y, `rgba(124,140,255,${.4 * (1 - dist / 120)})`);
      }
      const near = Math.hypot(d.x - pointer.px, d.y - pointer.py);
      if (near < 190) line(skyCtx, d.x, d.y, pointer.px, pointer.py, `rgba(53,224,255,${.8 * (1 - near / 190)})`);
      circle(skyCtx, d.x, d.y, 1.8, "rgba(160,200,255,.85)");
    });
  }

  function drawGlobe(t) {
    const c = size / 2, radius = size * .42;
    globeCtx.clearRect(0, 0, size, size);
    const glow = globeCtx.createRadialGradient(c, c, 0, c, c, c);
    glow.addColorStop(0, "rgba(124,92,255,.5)");
    glow.addColorStop(.6, "rgba(53,224,255,.14)");
    glow.addColorStop(1, "rgba(53,224,255,0)");
    circle(globeCtx, c, c, c, glow);

    const spin = t / 6000 + pointer.x * 1.4, tilt = .35 + pointer.y * .8;
    const points = sphere.map(([x, y, z]) => {
      const x1 = x * Math.cos(spin) + z * Math.sin(spin), z1 = z * Math.cos(spin) - x * Math.sin(spin);
      const y1 = y * Math.cos(tilt) - z1 * Math.sin(tilt), z2 = z1 * Math.cos(tilt) + y * Math.sin(tilt);
      const scale = 2.6 / (2.6 - z2 * .6);
      return { x: c + x1 * radius * scale * .92, y: c + y1 * radius * scale * .92, d: (z2 + 1) / 2 };
    });
    globeCtx.lineWidth = 1;
    links.forEach(([i, j], n) => {
      const a = points[i], b = points[j], depth = (a.d + b.d) / 2;
      line(globeCtx, a.x, a.y, b.x, b.y, `rgba(110,170,255,${.08 + depth * .45})`);
      if (n % 23 === 0) { // signals travelling along some links
        const k = (t / 1200 + n * .13) % 1;
        circle(globeCtx, a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, 2.4, "#ff5fd2");
      }
    });
    points.forEach(p => circle(globeCtx, p.x, p.y, 1 + p.d * 2.4, `rgba(53,224,255,${.25 + p.d * .75})`));

    globeCtx.lineWidth = 1.5;
    [[-.45, "#35e0ff", 2600], [.5, "#ff5fd2", -3400]].forEach(([angle, color, speed]) => {
      globeCtx.save();
      globeCtx.translate(c, c);
      globeCtx.rotate(angle);
      globeCtx.strokeStyle = color;
      globeCtx.globalAlpha = .5;
      globeCtx.beginPath();
      globeCtx.ellipse(0, 0, radius * 1.14, radius * .34, 0, 0, Math.PI * 2);
      globeCtx.stroke();
      globeCtx.globalAlpha = 1;
      const a = t / speed * Math.PI;
      circle(globeCtx, Math.cos(a) * radius * 1.14, Math.sin(a) * radius * .34, 5, color);
      globeCtx.restore();
    });
  }

  const draw = t => { drawSky(); drawGlobe(t); };
  function loop(t) {
    draw(t);
    raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
  }
  const play = () => { if (!raf && !reduced) raf = requestAnimationFrame(loop); };

  resize();
  draw(0);
  addEventListener("resize", () => { resize(); draw(0); });
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) play(); }).observe(hero);
  document.addEventListener("visibilitychange", () => !document.hidden && visible && play());

  /* the globe turns and the robot's eyes follow the pointer */
  if (!reduced) {
    const eyes = $("#eyes");
    hero.addEventListener("pointermove", e => {
      const r = sky.getBoundingClientRect(), bot = $(".bot").getBoundingClientRect();
      pointer.px = e.clientX - r.left;
      pointer.py = e.clientY - r.top;
      pointer.x = e.clientX / innerWidth - .5;
      pointer.y = e.clientY / innerHeight - .5;
      const dx = e.clientX - (bot.left + bot.width / 2), dy = e.clientY - (bot.top + bot.height / 3);
      const k = Math.min(1, Math.hypot(dx, dy) / 300) / (Math.hypot(dx, dy) || 1);
      eyes.style.transform = `translate(${dx * k * 10}px, ${dy * k * 8}px)`;
    });
    hero.addEventListener("pointerleave", () => { pointer.px = pointer.py = -999; });
  }

  /* typed-out roles */
  const role = $("#role");
  role.textContent = data.roles[0];
  if (!reduced && data.roles.length > 1) {
    let index = 0, length = data.roles[0].length, deleting = true;
    const type = () => {
      let wait = deleting ? 35 : 70;
      if (!document.hidden && visible) {
        length += deleting ? -1 : 1;
        role.textContent = data.roles[index].slice(0, length);
        if (deleting && length === 0) { deleting = false; index = (index + 1) % data.roles.length; wait = 300; }
        else if (!deleting && length === data.roles[index].length) { deleting = true; wait = 2000; }
      }
      setTimeout(type, wait);
    };
    setTimeout(type, 4500);
  }

  /* ---------- nav: progress + active link ---------- */
  const bar = $(".progress");
  const onScroll = () => {
    const max = root.scrollHeight - innerHeight;
    $(".nav").classList.toggle("scrolled", scrollY > 40);
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    const mid = innerHeight / 2;
    let current = "";
    $$("main section[id]").forEach(s => { if (s.getBoundingClientRect().top <= mid) current = s.id; });
    $$(".nav nav a").forEach(a => a.classList.toggle("active", a.hash === "#" + current));
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- light that follows the pointer across cards ---------- */
  $$(".skill, .card").forEach(card => card.addEventListener("pointermove", e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", e.clientX - r.left + "px");
    card.style.setProperty("--my", e.clientY - r.top + "px");
  }));

  /* ---------- everything below needs GSAP and motion allowed ---------- */
  if (!animate) return;

  gsap.registerPlugin(ScrollTrigger);
  root.classList.add("js-anim");

  if (window.Lenis) {
    lenis = new Lenis({ lerp: .09 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
      const target = $(a.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      // The reel is pinned, so aim at its spacer rather than the moving section.
      lenis.scrollTo(target.parentElement.classList.contains("pin-spacer") ? target.parentElement : target, { duration: 1.6 });
    }));
  }

  /* intro: boot sequence, then the hero assembles */
  gsap.timeline()
    .from(".boot p", { opacity: 0, x: -20, duration: .25, stagger: .3 })
    .from(".bar i", { scaleX: 0, duration: 1.3, ease: "power2.inOut" }, 0)
    .to(".loader", { yPercent: -100, duration: .8, ease: "expo.inOut" }, "+=.15")
    .set(".loader", { display: "none" })
    .from(".title .char", { yPercent: 110, rotateX: -90, opacity: 0, stagger: .05, duration: 1.1, ease: "back.out(1.6)" }, "-=.45")
    .from(".kicker, .role, .tagline, .actions, .nav", { y: 30, opacity: 0, stagger: .1, duration: .8, ease: "power3.out", clearProps: "transform" }, "-=.9")
    .from(".hero-visual", { scale: .4, rotate: -12, opacity: 0, duration: 1.4, ease: "elastic.out(1, .7)" }, "-=1.1")
    .from(".chip", { scale: 0, stagger: .12, duration: .6, ease: "back.out(2)" }, "-=.7");

  /* hero drifts away on scroll */
  gsap.to(".hero-inner", { yPercent: -12, opacity: 0, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom 20%", scrub: true } });

  /* project row: pinned horizontal scroll on wide screens.
     Created first so triggers further down account for its extra height. */
  gsap.matchMedia().add("(min-width: 761px)", () => {
    const work = $(".work"), reel = $("#reel");
    work.classList.add("is-pinned");
    const distance = () => Math.max(0, reel.scrollWidth - root.clientWidth);
    const slide = gsap.to(reel, {
      x: () => -distance(), ease: "none",
      scrollTrigger: { trigger: work, start: "top top", end: () => "+=" + distance(), pin: true, scrub: true, invalidateOnRefresh: true, refreshPriority: 1 }
    });
    // Keep keyboard users in step: scroll the page so the focused card is on screen.
    const onFocus = e => {
      const frame = e.target.closest(".frame");
      if (!frame || !e.target.matches(":focus-visible")) return;
      work.querySelector(".reel-window").scrollLeft = 0;
      const x = Math.min(distance(), Math.max(0, frame.offsetLeft - (root.clientWidth - frame.offsetWidth) / 2));
      const y = slide.scrollTrigger.start + x;
      lenis ? lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y);
    };
    reel.addEventListener("focusin", onFocus);
    return () => { work.classList.remove("is-pinned"); reel.removeEventListener("focusin", onFocus); };
  });

  /* headings decode into place */
  const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&<>/";
  $$("h2:not(.big), .eyebrow").filter(el => !el.closest("dialog")).forEach(el => {
    const text = el.textContent;
    el.setAttribute("aria-label", text);
    ScrollTrigger.create({
      trigger: el, start: "top 90%", once: true,
      onEnter: () => {
        const state = { n: 0 };
        gsap.to(state, {
          n: text.length, duration: .9, ease: "none",
          onUpdate: () => (el.textContent = [...text].map((c, i) =>
            i < state.n || c === " " ? c : glyphs[Math.floor(Math.random() * glyphs.length)]).join("")),
          onComplete: () => (el.textContent = text)
        });
      }
    });
    gsap.from(el, { x: -60, opacity: 0, duration: .9, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%" } });
  });

  gsap.from(".panel", { y: 80, opacity: 0, rotateX: 25, transformPerspective: 900, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".panel", start: "top 88%" } });
  gsap.fromTo("#about-text .w", { opacity: .2 }, { opacity: 1, stagger: .1, ease: "none", scrollTrigger: { trigger: "#about-text", start: "top 85%", end: "bottom 55%", scrub: true } });
  gsap.from(".stats li", { scale: .6, opacity: 0, stagger: .15, duration: .9, ease: "back.out(1.8)", scrollTrigger: { trigger: "#stats", start: "top 90%" } });

  /* stats count up */
  $$("#stats strong").forEach(el => {
    const counter = { v: 0 };
    el.textContent = "0" + el.dataset.suffix;
    gsap.to(counter, {
      v: +el.dataset.value, duration: 2, ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 90%" },
      onUpdate: () => (el.textContent = Math.round(counter.v) + el.dataset.suffix)
    });
  });

  gsap.from(".skill", { y: 120, opacity: 0, rotateY: 50, transformPerspective: 900, stagger: .15, duration: 1.1, ease: "expo.out", clearProps: "transform", scrollTrigger: { trigger: "#cards", start: "top 85%" } });
  if ($(".meter")) gsap.from(".meter i", { scaleX: 0, stagger: .15, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: "#cards", start: "top 75%" } });

  gsap.from(".timeline .line", { scaleY: 0, ease: "none", scrollTrigger: { trigger: ".timeline", start: "top 75%", end: "bottom 75%", scrub: true } });
  $$("#timeline li").forEach((li, i) =>
    gsap.from(li, { x: i % 2 ? 90 : -90, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: li, start: "top 85%" } }));

  gsap.from("#gallery > li", { y: 100, opacity: 0, rotateX: 35, transformPerspective: 900, stagger: .2, duration: 1.2, ease: "expo.out", clearProps: "transform", scrollTrigger: { trigger: "#gallery", start: "top 88%" } });
  gsap.from("#badges > li",{ y: 90, opacity: 0, rotateY: 60, transformPerspective: 900, stagger: .12, duration: 1.1, ease: "expo.out", clearProps: "transform", scrollTrigger: { trigger: "#badges", start: "top 88%" } });
  gsap.from("#courses > li", { scale: .7, opacity: 0, stagger: .03, duration: .6, ease: "back.out(1.6)", clearProps: "transform", scrollTrigger: { trigger: "#courses", start: "top 88%" } });

  gsap.from("#training > li",{ y: 80, opacity: 0, stagger: .15, duration: 1, ease: "expo.out", scrollTrigger: { trigger: "#training", start: "top 88%" } });

  gsap.from(".big",{ scale: .6, opacity: 0, filter: "blur(18px)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".big", start: "top 85%" } });

  /* ---------- mouse-only flourishes ---------- */
  if (!finePointer) return;

  root.classList.add("has-cursor");
  const cursor = $(".cursor");
  const cx = gsap.quickTo(cursor, "x", { duration: .2, ease: "power3" });
  const cy = gsap.quickTo(cursor, "y", { duration: .2, ease: "power3" });
  const layers = $$("[data-depth]").map(el => ({
    depth: +el.dataset.depth,
    x: gsap.quickTo(el, "x", { duration: 1, ease: "power3" })
  }));

  addEventListener("pointermove", e => {
    cursor.classList.add("seen");
    cx(e.clientX);
    cy(e.clientY);
    cursor.classList.toggle("hover", !!e.target.closest?.("a, button"));
    layers.forEach(l => l.x((e.clientX / innerWidth - .5) * l.depth));
  }, { passive: true });

  // The dialog sits in the browser's top layer, above the custom cursor.
  dialog.addEventListener("close", () => cursor.classList.remove("hover"));
  viewer.addEventListener("close", () => cursor.classList.remove("hover"));

  $$(".card, .shot").forEach(card => {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      gsap.to(card, { rotateY: ((e.clientX - r.left) / r.width - .5) * 16, rotateX: -((e.clientY - r.top) / r.height - .5) * 16, duration: .4 });
    });
    card.addEventListener("pointerleave", () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: .7, ease: "elastic.out(1, .5)" }));
  });

  $$(".magnetic").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * .3, y: (e.clientY - r.top - r.height / 2) * .4, duration: .3 });
    });
    el.addEventListener("pointerleave", () => gsap.to(el, { x: 0, y: 0, duration: .8, ease: "elastic.out(1, .4)" }));
  });
})();
