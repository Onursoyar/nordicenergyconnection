// Runs once. Every page change fires "astro:page-load"; each page starts its
// own effects, and everything is cleaned up on "astro:before-swap" so nothing
// keeps running in the background.

type Cleanup = () => void;
let cleanups: Cleanup[] = [];
const on = <K extends keyof WindowEventMap>(t: K, f: (e: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => {
  addEventListener(t, f as any, o); cleanups.push(() => removeEventListener(t, f as any));
};
const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const idle = (f: () => void) => ("requestIdleCallback" in window ? (window as any).requestIdleCallback(f, { timeout: 1200 }) : setTimeout(f, 300));

let bee: { refresh: () => void; hold: () => void; poke: () => void; where: () => { x: number; y: number; r: number } } | null = null;
let beeLoading = false;

// tapping the bee makes it do a loop and drop a little pollen
function beeTap(e: PointerEvent) {
  if (!bee) return;
  const w = bee.where();
  if (Math.hypot(e.clientX - w.x, e.clientY - w.y) > w.r) return;
  bee.poke();
  if (reduce()) return;
  for (let i = 0; i < 14; i++) {
    const d = document.createElement("span"); d.className = "pollen-dot"; document.body.appendChild(d);
    const a = Math.random() * Math.PI * 2, r = 30 + Math.random() * 60;
    d.animate([{ transform: `translate(${w.x}px,${w.y}px) scale(1)`, opacity: 1 }, { transform: `translate(${w.x + Math.cos(a) * r}px,${w.y + Math.sin(a) * r + 40}px) scale(.3)`, opacity: 0 }],
      { duration: 900 + Math.random() * 500, easing: "cubic-bezier(.22,.61,.36,1)" }).onfinish = () => d.remove();
  }
}
// on a computer, the pointer turns into a hand over the bee
function beeHover(e: PointerEvent) {
  if (!bee || e.pointerType !== "mouse") return;
  const w = bee.where();
  document.documentElement.style.cursor = Math.hypot(e.clientX - w.x, e.clientY - w.y) < w.r ? "pointer" : "";
}

export function boot() {
  document.addEventListener("click", e => { const d = document.querySelector<HTMLDetailsElement>(".langs"); if (d?.open && !d.contains(e.target as Node)) d.open = false; });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { const d = document.querySelector<HTMLDetailsElement>(".langs"); if (d) d.open = false; } });
  addEventListener("pointerdown", beeTap, { passive: true });
  // buttons: the fill starts where you touch, and on a computer the button leans towards the pointer
  let magnet: HTMLElement | null = null;
  const aim = (e: PointerEvent, pull: boolean) => {
    const b = (e.target as Element | null)?.closest?.(".btn") as HTMLElement | null;
    if (b !== magnet) { if (magnet) magnet.style.translate = ""; magnet = pull ? b : null; }
    if (!b) return;
    const r = b.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    b.style.setProperty("--mx", x + "px"); b.style.setProperty("--my", y + "px");
    if (pull && !reduce()) b.style.translate = `${((x - r.width / 2) * .14).toFixed(1)}px ${((y - r.height / 2) * .24).toFixed(1)}px`;
  };
  addEventListener("pointermove", e => { if (e.pointerType === "mouse") aim(e, true); }, { passive: true });
  addEventListener("pointerdown", e => aim(e, false), { passive: true });
  addEventListener("pointermove", beeHover, { passive: true });
  document.addEventListener("astro:page-load", page);
  // while the page changes, the bee hovers where it is; it picks its new route once the new page has settled
  document.addEventListener("astro:before-preparation", () => bee?.hold());
  document.addEventListener("astro:before-swap", () => { cleanups.forEach(f => { try { f(); } catch {} }); cleanups = []; });
}

function page() {
  const name = document.body.dataset.page || "";
  tabs(name);
  reveal();
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("go")));
  topShadow();

  // the bee starts once the first page is on screen, then just refreshes its route
  if (bee) setTimeout(() => bee!.refresh(), 450);
  else if (!beeLoading) {
    beeLoading = true;
    idle(() => import("./bee").then(m => { bee = m.startBee(document.getElementById("bee") as HTMLCanvasElement); }));
  }

  backgrounds();
  if (name === "home") home();
  if (name === "about") about();
  if (name === "services") services();
  if (name === "work") work();
  if (name === "contact") contact();
}

/* ---------- menu and tab bar: highlight the current page ---------- */
function tabs(name: string) {
  document.querySelectorAll<HTMLElement>("[data-tab]").forEach(a => {
    const active = a.dataset.tab === name;
    a.classList.toggle("on", active);
    if (active) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  const pill = document.querySelector<HTMLElement>(".pill"), ind = pill?.querySelector<HTMLElement>(".ind");
  const cur = pill?.querySelector<HTMLElement>("a.on");
  if (ind) {
    if (cur) { ind.style.opacity = "1"; ind.style.width = cur.offsetWidth + "px"; ind.style.transform = `translateX(${cur.offsetLeft}px)`; }
    else ind.style.opacity = "0";
  }
}

function topShadow() {
  const top = document.querySelector(".top");
  const f = () => top?.classList.toggle("scrolled", scrollY > 8);
  on("scroll", f, { passive: true }); f();
}

/* ---------- fade things up as they come into view ---------- */
function reveal() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".rv").forEach(el => io.observe(el));
  cleanups.push(() => io.disconnect());
}

/* ---------- the page colour drifts gently from section to section ---------- */
function backgrounds() {
  const secs = [...document.querySelectorAll<HTMLElement>("[data-bg]")];
  if (!secs.length) return;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) document.body.style.setProperty("--bg", (e.target as HTMLElement).dataset.bg!); }), { rootMargin: "-45% 0px -45% 0px" });
  secs.forEach(s => io.observe(s)); cleanups.push(() => io.disconnect());
}

/* words that light up as you read them */
function wordsLightUp(id: string) {
  const box = document.getElementById(id); if (!box) return;
  const words = [...box.querySelectorAll(".w")];
  const tick = () => {
    const r = box.getBoundingClientRect();
    const k = Math.min(1, Math.max(0, (innerHeight * .88 - r.top) / (r.height + innerHeight * .32)));
    const n = reduce() ? words.length : Math.round(k * words.length);
    words.forEach((w, i) => w.classList.toggle("on", i < n));
  };
  on("scroll", tick, { passive: true }); tick();
}

/* ---------- HOME: glass hexagon behind the portrait, words lighting up ---------- */
function home() {
  wordsLightUp("stmt"); wordsLightUp("tq");
  const why = document.querySelector(".why");
  if (why) { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { why.classList.add("in"); io.disconnect(); } }, { threshold: .3 }); io.observe(why); cleanups.push(() => io.disconnect()); }
  const c = document.getElementById("glasshex") as HTMLCanvasElement | null;
  let stop: Cleanup | null = null, gone = false;
  // the glass hexagon starts after the page transition, so the two never compete
  if (c) setTimeout(() => idle(() => import("./hex").then(m => { if (!gone) stop = m.startHex(c); })), 800);
  cleanups.push(() => { gone = true; stop?.(); });

  const pc = document.getElementById("pollen") as HTMLCanvasElement | null;
  if (!pc || reduce() || !matchMedia("(hover:hover)").matches) return;
  const px = pc.getContext("2d")!;
  let specks: { x: number; y: number; vx: number; vy: number; r: number; life: number }[] = [], raf = 0, running = false;
  const size = () => { const d = Math.min(devicePixelRatio, 2); pc.width = pc.clientWidth * d; pc.height = pc.clientHeight * d; px.setTransform(d, 0, 0, d, 0, 0); };
  size(); on("resize", size);
  const loop = () => {
    px.clearRect(0, 0, pc.clientWidth, pc.clientHeight);
    specks = specks.filter(p => (p.life -= .014) > 0);
    for (const p of specks) { p.x += p.vx + Math.sin(p.life * 9) * .25; p.y += p.vy; px.beginPath(); px.arc(p.x, p.y, p.r, 0, 6.283); px.fillStyle = `rgba(200,156,62,${p.life * .85})`; px.fill(); }
    if (specks.length) raf = requestAnimationFrame(loop); else running = false; // sleeps when there is nothing to draw
  };
  const move = (e: PointerEvent) => {
    const r = pc.getBoundingClientRect(); if (e.clientY > r.bottom) return;
    for (let i = 0; i < 2; i++) specks.push({ x: e.clientX - r.left, y: e.clientY - r.top, vx: (Math.random() - .5) * .6, vy: Math.random() * .4 + .1, r: Math.random() * 2.2 + .6, life: 1 });
    if (specks.length > 120) specks.splice(0, specks.length - 120);
    if (!running) { running = true; raf = requestAnimationFrame(loop); }
  };
  on("pointermove", move, { passive: true });
  cleanups.push(() => cancelAnimationFrame(raf));
}

/* ---------- ABOUT: count-up, sideways timeline, quote lighting up ---------- */
function about() {
  document.querySelectorAll<HTMLElement>("[data-count]").forEach(el => {
    const to = +el.dataset.count!, from = to > 1000 ? to - 40 : 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const step = (n: number) => { const k = Math.min(1, (n - t0) / 1400), v = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))); el.textContent = String(v); if (k < 1) requestAnimationFrame(step); };
      reduce() ? (el.textContent = String(to)) : requestAnimationFrame(step);
    }, { threshold: .6 });
    io.observe(el); cleanups.push(() => io.disconnect());
  });

  const htl = document.querySelector<HTMLElement>(".htl"), track = document.getElementById("htl");
  const words = [...document.querySelectorAll("#q .w")], q = document.getElementById("q");
  let over = 0;
  const cards = track ? [...track.children] as HTMLElement[] : [];
  const sizeT = () => {
    if (!htl || !track) return;
    if (innerWidth < 900 || reduce()) { htl.style.height = ""; track.style.transform = ""; over = 0; cards.forEach(c => c.classList.add("lit")); return; }
    over = Math.max(0, track.scrollWidth - innerWidth + 80); htl.style.height = innerHeight + over + "px";
  };
  const tick = () => {
    if (htl && track && over) {
      const r = htl.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (htl.offsetHeight - innerHeight)));
      track.style.transform = `translate3d(${-p * over}px,0,0)`;
      cards.forEach(c => { const b = c.getBoundingClientRect(); c.classList.toggle("lit", Math.abs(b.left + b.width / 2 - innerWidth * .45) < b.width * .75); });
    }
    if (q) { const r = q.getBoundingClientRect(); const k = Math.min(1, Math.max(0, (innerHeight * .9 - r.top) / (r.height + innerHeight * .3))); const n = reduce() ? words.length : Math.round(k * words.length); words.forEach((w, i) => w.classList.toggle("on", i < n)); }
  };
  sizeT(); tick();
  on("resize", () => { sizeT(); tick(); });
  on("scroll", tick, { passive: true });
}

/* ---------- SERVICES: opening rows + "what are you facing?" ---------- */
function services() {
  const rows = [...document.querySelectorAll<HTMLElement>(".svc-row")];
  // only the title row opens and closes a section; reading or tapping the text inside never closes it
  rows.forEach(row => {
    const head = row.querySelector<HTMLButtonElement>(".svc-head");
    head?.addEventListener("click", () => {
      const open = !row.classList.contains("open");
      rows.forEach(r => { r.classList.remove("open"); r.querySelector(".svc-head")?.setAttribute("aria-expanded", "false"); });
      if (open) { row.classList.add("open"); head.setAttribute("aria-expanded", "true"); }
    });
  });
  const btns = [...document.querySelectorAll<HTMLElement>(".pick-b")], panels = [...document.querySelectorAll<HTMLElement>(".pick-p")];
  const seg = document.querySelector<HTMLElement>(".pick .seg");
  const select = (b: HTMLElement) => {
    btns.forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b ? "true" : "false"); });
    panels.forEach(p => p.classList.toggle("on", p.dataset.i === b.dataset.i));
    if (seg) { seg.style.width = b.offsetWidth + "px"; seg.style.transform = `translate3d(${b.offsetLeft}px,${b.offsetTop}px,0)`; seg.style.height = b.offsetHeight + "px"; }
  };
  btns.forEach(b => b.addEventListener("click", () => select(b)));
  const first = btns.find(b => b.classList.contains("on")); if (first) requestAnimationFrame(() => select(first));
  on("resize", () => { const cur = btns.find(b => b.classList.contains("on")); if (cur) select(cur); });
}

/* ---------- WORK: map, gold thread, case files ---------- */
function work() {
  const m = document.querySelector<HTMLElement>(".nmap");
  if (m) {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { m.classList.add("in"); io.disconnect(); } }, { threshold: .25 });
    io.observe(m); cleanups.push(() => io.disconnect());
    m.querySelectorAll<HTMLElement>("[data-link]").forEach(it => {
      it.addEventListener("pointerenter", () => m.classList.add("hl-" + it.dataset.link));
      it.addEventListener("pointerleave", () => m.classList.remove("hl-" + it.dataset.link));
    });
  }
  // the gold thread grows down the list of cases as you scroll
  const list = document.querySelector<HTMLElement>(".dossiers"), thread = document.querySelector<HTMLElement>(".thread-line");
  const nodes = [...document.querySelectorAll<HTMLElement>(".dossier")];
  const tick = () => {
    if (!list || !thread) return;
    const r = list.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * .7 - r.top) / r.height));
    thread.style.transform = `scaleY(${reduce() ? 1 : p})`;
    nodes.forEach(n => n.classList.toggle("lit", n.getBoundingClientRect().top < innerHeight * .7));
  };
  on("scroll", tick, { passive: true }); on("resize", tick); tick();

  if (!reduce() && matchMedia("(hover:hover)").matches) nodes.forEach(el => {
    el.addEventListener("pointermove", e => { const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; el.style.transform = `perspective(1200px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`; });
    el.addEventListener("pointerleave", () => el.style.transform = "");
  });
}

/* ---------- CONTACT: email on request, and the flower the bee lands on ---------- */
function contact() {
  const btn = document.getElementById("reveal") as HTMLButtonElement | null;
  if (btn) btn.addEventListener("click", () => {
    if (btn.classList.contains("shown")) return;
    const addr = `${btn.dataset.u}@${btn.dataset.d}`;
    const a = document.createElement("a");
    a.className = "revealed"; a.href = `mailto:${addr}`; a.textContent = addr;
    btn.closest(".ctas")!.after(a);
    btn.classList.add("shown"); btn.textContent = btn.dataset.write || "Write to Karen Marie";
    btn.addEventListener("click", () => { location.href = `mailto:${addr}`; });
  }, { once: false });
  const pad = document.querySelector<HTMLElement>(".flower");
  const land = () => pad?.classList.add("landed"), leave = () => pad?.classList.remove("landed");
  document.addEventListener("bee:landed", land); document.addEventListener("bee:left", leave);
  cleanups.push(() => { document.removeEventListener("bee:landed", land); document.removeEventListener("bee:left", leave); });
}
