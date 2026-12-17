import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// The bee: built entirely in code, started after the page is on screen.
// It lives in a canvas that stays put while pages change, so it flies from page to page.
export function startBee(canvas: HTMLCanvasElement) {

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 10);

  scene.add(new THREE.HemisphereLight(0xfff4dc, 0x1f3a2e, 1.3));
  const key = new THREE.DirectionalLight(0xffe6b8, 2.6); key.position.set(3, 5, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xc9a24a, 2.0); rim.position.set(-5, 2, -4); scene.add(rim);

  // scene > flight (position, scale, yaw) > beeRoot (roll, pitch) > holder (model) + wings
  const flight = new THREE.Group(); scene.add(flight);
  const beeRoot = new THREE.Group(); flight.add(beeRoot);
  const holder = new THREE.Group(); beeRoot.add(holder);

  /* ---------- wings (drawn in code: veined, glassy) ---------- */
  function wingTexture() {
    const c = document.createElement("canvas"); c.width = 1024; c.height = 576;
    const x = c.getContext("2d")!;
    const shape = new Path2D("M20 300 C120 140 460 70 760 110 C930 135 1010 230 990 310 C965 420 760 470 520 440 C300 415 120 380 20 300 Z");
    const g = x.createLinearGradient(0, 0, 1024, 576);
    g.addColorStop(0, "rgba(255,248,230,.55)"); g.addColorStop(.45, "rgba(220,235,255,.35)");
    g.addColorStop(.75, "rgba(255,225,200,.30)"); g.addColorStop(1, "rgba(235,255,240,.38)");
    x.fillStyle = g; x.fill(shape);
    x.save(); x.clip(shape);
    x.strokeStyle = "rgba(60,45,25,.75)"; x.lineCap = "round";
    const vein = (d: string, w: number) => { x.lineWidth = w; x.stroke(new Path2D(d)); };
    vein("M20 300 C250 250 520 200 980 250", 7);
    vein("M20 300 C260 330 520 360 900 380", 5);
    vein("M200 270 C330 180 480 140 640 120", 4);
    vein("M380 230 C440 300 470 360 480 430", 3.5);
    vein("M600 215 C640 280 660 350 650 445", 3.5);
    vein("M780 230 C820 290 840 340 830 410", 3);
    vein("M480 210 C560 170 650 150 760 112", 3);
    x.restore();
    x.lineWidth = 5; x.strokeStyle = "rgba(60,45,25,.85)"; x.stroke(shape);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return t;
  }
  const wingMap = wingTexture();
  const flaps: { g: THREE.Group; phase: number; mat: THREE.MeshBasicMaterial; op: number }[] = [];
  function wingGeo(span: number) {
    const g = new THREE.PlaneGeometry(span, span * 9 / 16);
    g.translate(span / 2 - span * .03, 0, 0); g.rotateX(-Math.PI / 2); g.rotateY(-Math.PI / 2);
    return g;
  }
  function buildWings(anchor: THREE.Vector3) {
    const defs = [{ span: .72, sweep: -.42, phase: 0, lift: .02 }, { span: .52, sweep: -.95, phase: -.5, lift: -.01 }];
    for (const side of [1, -1]) {
      const sideG = new THREE.Group(); sideG.position.copy(anchor); sideG.scale.z = side; beeRoot.add(sideG);
      for (const w of defs) {
        const sweep = new THREE.Group(); sweep.rotation.y = w.sweep; sweep.position.y = w.lift; sideG.add(sweep);
        for (const [off, op] of [[0, .95], [.55, .28], [-.55, .28]]) {
          const flap = new THREE.Group(); sweep.add(flap);
          const mat = new THREE.MeshBasicMaterial({ map: wingMap, transparent: true, opacity: op, side: THREE.DoubleSide, depthWrite: false });
          flap.add(new THREE.Mesh(wingGeo(w.span), mat));
          flaps.push({ g: flap, phase: w.phase + off, mat, op });
        }
      }
    }
  }

  /* ---------- the bee, built entirely in code (no files to load) ---------- */
  const rnd = (a: number, b: number) => a + Math.random() * (b - a);
  function bandTexture() {
    // rings along the abdomen: gold at the front, dark bands, dark tip
    const c = document.createElement("canvas"); c.width = 16; c.height = 512;
    const x = c.getContext("2d")!;
    const stops: [number, string][] = [[0, "#1b120a"], [.14, "#1b120a"], [.2, "#c8902e"], [.3, "#d9a440"], [.36, "#22170d"], [.46, "#22170d"], [.52, "#d29b3a"], [.6, "#dcaa48"], [.66, "#25190e"], [.75, "#25190e"], [.8, "#c99232"], [1, "#b98228"]];
    const g = x.createLinearGradient(0, 0, 0, 512);
    stops.forEach(([o, col], i) => { g.addColorStop(o, col); if (i < stops.length - 1) g.addColorStop(Math.max(o, stops[i + 1][0] - .015), col); });
    x.fillStyle = g; x.fillRect(0, 0, 16, 512);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  // fine hairs: thin cones standing on an ellipsoid, leaning backwards
  function fur(center: THREE.Vector3, rad: THREE.Vector3, count: number, len: [number, number], colors: string[], back = .5, skipBelow = -1) {
    const geo = new THREE.ConeGeometry(.0034, 1, 3, 1, true); geo.translate(0, .5, 0);
    const mat = new THREE.MeshStandardMaterial({ roughness: .95, metalness: 0 });
    const mesh = new THREE.InstancedMesh(geo, mat, count);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), col = new THREE.Color();
    let n = 0;
    while (n < count) {
      const dir = new THREE.Vector3(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)); if (dir.lengthSq() > 1 || dir.lengthSq() < .01) continue; dir.normalize();
      if (dir.y < skipBelow) continue;
      const pos = new THREE.Vector3(dir.x * rad.x, dir.y * rad.y, dir.z * rad.z).add(center);
      const nrm = new THREE.Vector3(dir.x / rad.x, dir.y / rad.y, dir.z / rad.z).normalize();
      nrm.add(new THREE.Vector3(-back, 0, 0)).add(new THREE.Vector3(rnd(-.25, .25), rnd(-.25, .25), rnd(-.25, .25))).normalize();
      q.setFromUnitVectors(up, nrm);
      const L = rnd(len[0], len[1]);
      m.compose(pos, q, new THREE.Vector3(1, L, 1));
      mesh.setMatrixAt(n, m); mesh.setColorAt(n, col.set(colors[(Math.random() * colors.length) | 0]).multiplyScalar(rnd(.8, 1.15)));
      n++;
    }
    return mesh;
  }
  function tube(points: number[][], r: number, color = "#1a120b") {
    return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p))), 24, r, 7), new THREE.MeshStandardMaterial({ color, roughness: .6 }));
  }
  function codeBee() {
    const g = new THREE.Group();
    // abdomen (rear), banded
    const abdGeo = new THREE.SphereGeometry(1, 40, 28); abdGeo.rotateZ(-Math.PI / 2);
    const abd = new THREE.Mesh(abdGeo, new THREE.MeshPhysicalMaterial({ map: bandTexture(), roughness: .55, clearcoat: .35, clearcoatRoughness: .5, sheen: .6, sheenColor: new THREE.Color("#f2d08a") }));
    abd.scale.set(.3, .17, .17); abd.position.set(-.26, -.02, 0); abd.rotation.z = .12; g.add(abd);
    // thorax (middle), deep brown under a coat of golden hair
    const thorax = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.MeshStandardMaterial({ color: "#3a2614", roughness: .9 }));
    thorax.scale.set(.14, .13, .13); thorax.position.set(.07, .02, 0); g.add(thorax);
    // head with big compound eyes
    const head = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), new THREE.MeshPhysicalMaterial({ color: "#1c140c", roughness: .5, clearcoat: .4 }));
    head.scale.set(.085, .1, .1); head.position.set(.24, 0, 0); g.add(head);
    for (const s of [1, -1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), new THREE.MeshPhysicalMaterial({ color: "#120d09", roughness: .18, clearcoat: 1, clearcoatRoughness: .1, sheen: .4, sheenColor: new THREE.Color("#6b4a2a") }));
      eye.scale.set(.05, .075, .035); eye.position.set(.255, .015, .07 * s); eye.rotation.y = .3 * s; g.add(eye);
      // elbowed antennae
      g.add(tube([[.3, .05, .03 * s], [.36, .11, .05 * s], [.39, .13, .07 * s], [.47, .1, .11 * s], [.53, .06, .13 * s]], .006));
      // three jointed legs per side; the hind leg carries a pollen basket
      const legs = [[.12, 0], [.05, 1], [-.03, 2]];
      for (const [lx, k] of legs) {
        const spread = [.18, .2, .24][k], back = [-.02, -.06, -.14][k];
        g.add(tube([[lx, -.06, .07 * s], [lx + .01, -.13, (spread * .55) * s], [lx + back, -.2, spread * s], [lx + back * 1.5, -.29, (spread + .04) * s]], k === 2 ? .009 : .007, "#24180e"));
        if (k === 2) { const pb = new THREE.Mesh(new THREE.SphereGeometry(.028, 20, 14), new THREE.MeshStandardMaterial({ color: "#e0a83a", roughness: .8 })); pb.scale.set(1.3, .8, .9); pb.position.set(lx + back * 1.1, -.2, spread * s); g.add(pb); }
      }
    }
    // stinger
    const st = new THREE.Mesh(new THREE.ConeGeometry(.012, .06, 8), new THREE.MeshStandardMaterial({ color: "#140d07" })); st.rotation.z = Math.PI / 2 + .12; st.position.set(-.58, -.06, 0); g.add(st);
    // fur
    g.add(fur(new THREE.Vector3(.07, .02, 0), new THREE.Vector3(.14, .13, .13), 1100, [.035, .06], ["#d8a64a", "#c8923a", "#e6bd6a", "#a8762c"], .45));
    g.add(fur(new THREE.Vector3(.24, 0, 0), new THREE.Vector3(.08, .095, .095), 160, [.02, .035], ["#b88a40", "#7a5626"], .1));
    g.add(fur(new THREE.Vector3(-.26, -.02, 0), new THREE.Vector3(.3, .17, .17), 900, [.012, .022], ["#d6a446", "#3a2a18", "#c4923a"], .8));
    return g;
  }
  function normalise(model: THREE.Object3D) {
    holder.add(model);
    let box = new THREE.Box3().setFromObject(holder);
    const size = box.getSize(new THREE.Vector3());
    model.scale.multiplyScalar(1 / Math.max(size.x, size.y, size.z));
    box = new THREE.Box3().setFromObject(holder);
    model.position.sub(box.getCenter(new THREE.Vector3()));
    box = new THREE.Box3().setFromObject(holder);
    footY = box.min.y;
    // wings hinge on top of the thorax
    buildWings(new THREE.Vector3(box.min.x + (box.max.x - box.min.x) * .62, box.max.y * .78, (box.max.z - box.min.z) * .04));
  }
  let ready = false;
  let footY = -.3;
  normalise(codeBee());
  ready = true; requestAnimationFrame(() => canvas.classList.add("ready"));

  /* ---------- where the bee goes ---------- */
  // positions are measured once (and again when the page changes size), never on every frame,
  // so the bee doesn't slow down page changes or opening sections
  type Stop = { el: HTMLElement; x: number; y: number; s: number; yaw: number; pitch: number; roll: number; anchor?: HTMLElement; mid?: number; ar?: { l: number; t: number; w: number } };
  const mobile = () => innerWidth <= 900; // same breakpoint as the phone/tablet layout
  function readStops(): Stop[] {
    return [...document.querySelectorAll<HTMLElement>("[data-bee]")].map(el => {
      const v = ((mobile() && el.dataset.beeMobile) || el.dataset.bee)!.split(",").map(Number);
      const anchor = el.dataset.beeAnchor ? document.querySelector<HTMLElement>(el.dataset.beeAnchor) ?? undefined : undefined;
      return { el, x: v[0], y: v[1], s: v[2], yaw: v[3], pitch: v[4] ?? 0, roll: v[5] ?? 0, anchor };
    });
  }
  let maxMid = 0;
  function measure() {
    const sy = scrollY;
    maxMid = document.documentElement.scrollHeight - innerHeight * .5 - 2;
    for (const st of stops) {
      const r = st.el.getBoundingClientRect();
      st.mid = Math.min(r.top + sy + r.height * .5, maxMid);
      if (st.anchor) { const a = st.anchor.getBoundingClientRect(); st.ar = { l: a.left, t: a.top + sy, w: a.width }; }
    }
  }
  let stops = readStops(); measure();
  let held = false;
  const refresh = () => { stops = readStops(); measure(); held = false; };
  const hold = () => { held = true; };
  let mq = 0;
  const remeasure = () => { if (!mq) mq = requestAnimationFrame(() => { mq = 0; if (!held) measure(); }); };
  new ResizeObserver(remeasure).observe(document.body);

  const ease = (t: number) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const lerpAngle = (a: number, b: number, t: number) => a + ((((b - a + 540) % 360) - 180) * t);

  function halfSizes() { const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z; return { halfH, halfW: halfH * camera.aspect }; }

  // the anchor stop: sit right on top of the element (the logo)
  function resolve(st: Stop) {
    if (!st.anchor) return st;
    const r = st.ar!;
    const nx = ((r.l + r.w / 2) / innerWidth) * 2 - 1;
    const ny = -(((r.t - scrollY + 1) / innerHeight) * 2 - 1); // the top of the landing spot
    const s = (r.w * .5 / innerHeight) / .30;                  // about half its width
    return { ...st, x: nx, y: ny, s };
  }

  function target() {
    if (held || !stops.length) return { ...cur, moving: 0, landed: 0 };
    if (stops.length === 1) { const A = resolve(stops[0]); return { x: A.x, y: A.y, s: A.s, yaw: A.yaw, pitch: A.pitch, roll: A.roll, moving: 0, landed: A.anchor ? 1 : 0, pad: !!A.anchor }; }
    const mid = scrollY + innerHeight * .5;
    // each stop is "reached" when the middle of its section is in the middle of the screen
    const tops = stops.map(s => s.mid!);
    let i = 0;
    while (i < stops.length - 2 && mid >= tops[i + 1]) i++;
    const span = Math.max(1, tops[i + 1] - tops[i]);
    const f = clamp((mid - tops[i]) / span, 0, 1);
    const t = ease(clamp((f - .2) / .6, 0, 1));    // hold at each stop, fly in between
    const A = resolve(stops[i]), B = resolve(stops[i + 1]);
    const arc = Math.sin(t * Math.PI);
    const last = i === stops.length - 2;
    return {
      x: lerp(A.x, B.x, t), y: lerp(A.y, B.y, t) - arc * .22,
      s: lerp(A.s, B.s, t) * (1 + arc * .12),
      yaw: lerpAngle(A.yaw, B.yaw, t), pitch: lerp(A.pitch, B.pitch, t), roll: lerp(A.roll, B.roll, t),
      moving: arc, landed: last && B.anchor ? clamp((t - .9) / .1, 0, 1) : 0, pad: last && !!B.anchor && t > .9
    };
  }

  /* ---------- loop ---------- */
  const cur = { x: 0, y: 0, s: 1, yaw: 150, pitch: 0, roll: 0, landed: 0, lift: 0 };
  let touched = false;
  let first = true, lastX = 0, lastY = 0;
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  addEventListener("pointermove", e => { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = -(e.clientY / innerHeight * 2 - 1); });
  function resize() { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); stops = readStops(); measure(); }
  addEventListener("resize", resize); resize();

  // a tap on the bee: a little loop and a puff of pollen
  let pokeT = 1;
  const poke = () => { if (pokeT >= 1 && cur.landed < .5) pokeT = 0; };
  // where the bee is on screen, so a tap can find it
  const screenPos = new THREE.Vector3();
  const where = () => { screenPos.set(0, 0, 0); flight.localToWorld(screenPos); screenPos.project(camera); return { x: (screenPos.x + 1) / 2 * innerWidth, y: (1 - screenPos.y) / 2 * innerHeight, r: Math.max(40, flight.scale.x / (halfSizes().halfH * 2) * innerHeight * .55) }; };

  const clock = new THREE.Clock();
  function frame() {
    raf = requestAnimationFrame(frame);
    if (!ready || document.hidden) { clock.getDelta(); return; }
    const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
    const tg = target();
    if (first || reduce) { Object.assign(cur, tg); first = false; }
    const glide = (tg as any).pad ? 1.9 : 3.2;
    const k = 1 - Math.exp(-dt * glide), ky = 1 - Math.exp(-dt * 2.6);
    cur.x = lerp(cur.x, tg.x, k); cur.y = lerp(cur.y, tg.y, k); cur.s = lerp(cur.s, tg.s, k);
    cur.pitch = lerp(cur.pitch, tg.pitch, k); cur.roll = lerp(cur.roll, tg.roll, k);
    cur.yaw = lerpAngle(cur.yaw, tg.yaw, ky);
    // standing height: lift the bee so its feet, not its middle, rest on the edge
    cur.lift = lerp(cur.lift, (tg as any).pad ? -footY : 0, k);
    const near = Math.hypot(cur.x - tg.x, cur.y - tg.y) < .012 && Math.abs(cur.s - tg.s) < .02;
    const want = (tg as any).pad && near ? 1 : 0;
    cur.landed = lerp(cur.landed, want, 1 - Math.exp(-dt * (want ? 1.6 : 4)));
    if (!touched && cur.landed > .85) { touched = true; document.dispatchEvent(new CustomEvent("bee:landed")); }
    if (touched && cur.landed < .5) { touched = false; document.dispatchEvent(new CustomEvent("bee:left")); }
    const vx = (cur.x - lastX) / dt, vy = (cur.y - lastY) / dt; lastX = cur.x; lastY = cur.y;

    const km = 1 - Math.exp(-dt * 2);
    mouse.sx = lerp(mouse.sx, mouse.x, km); mouse.sy = lerp(mouse.sy, mouse.y, km);
    const free = 1 - cur.landed; // once it has landed it sits still
    const { halfH, halfW } = halfSizes();
    const hover = (Math.sin(t * 2.1) * .045 + Math.sin(t * 3.7) * .015) * free;
    // a slow, natural wander around its spot: never the same path twice
    const amp = (reduce ? 0 : 1) * (innerWidth < 760 ? .55 : 1) * free;
    const wx = (Math.sin(t * .23) * .11 + Math.sin(t * .57 + 1.3) * .045) * amp;
    const wy = (Math.sin(t * .31 + 2.1) * .075 + Math.cos(t * .67) * .03) * amp;
    const wdx = (Math.cos(t * .23) * .23 * .11 + Math.cos(t * .57 + 1.3) * .57 * .045) * amp; // which way it is drifting
    // the tap loop: a quick hop and a full roll
    if (pokeT < 1) pokeT = Math.min(1, pokeT + dt / 1.1);
    const pk = pokeT < 1 ? Math.sin(pokeT * Math.PI) : 0;
    flight.position.set(
      (cur.x + wx) * halfW + (Math.sin(t * 1.3) * .04 + mouse.sx * .12) * free,
      (cur.y + wy) * halfH + hover * halfH * .5 + mouse.sy * .08 * free + pk * halfH * .18 + cur.lift * halfH * 2 * .30 * cur.s,
      Math.sin(t * .9) * .15 * free);
    flight.scale.setScalar(halfH * 2 * .30 * cur.s);
    flight.rotation.set(0, -THREE.MathUtils.degToRad(cur.yaw + mouse.sx * 12 * free + clamp(wdx * 900, -35, 35)), 0);
    const pitch = cur.pitch - clamp(vy * 22, -28, 28) * free + Math.sin(t * 2.1 + 1) * 3 * free + mouse.sy * 6 * free;
    const ease3 = (x: number) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    const roll = cur.roll + clamp(vx * 18, -30, 30) * free + Math.sin(t * 1.7) * 4 * free + (pokeT < 1 ? ease3(pokeT) * 360 : 0);
    beeRoot.rotation.set(THREE.MathUtils.degToRad(roll), 0, THREE.MathUtils.degToRad(pitch), "YZX");

    // wing beat; on the logo the wings fold back and rest
    const freq = Math.PI * 2 * (17 + tg.moving * 5 + pk * 8);
    for (const f of flaps) {
      const a = reduce ? 0 : Math.sin(t * freq + f.phase) * free;
      f.g.rotation.x = lerp(-.25, -.05, cur.landed) + a * .95;
      f.g.rotation.y = a * .18 + cur.landed * .5;
      // the faint motion-blur copies fade out when the bee lands
      if (f.op < .5) f.mat.opacity = f.op * free;
    }
    renderer.render(scene, camera);
  }
  let raf = 0;
  frame();
  return { refresh, hold, poke, where };
}
