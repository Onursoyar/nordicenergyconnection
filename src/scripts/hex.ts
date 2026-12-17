import * as THREE from "three";

// The glass hexagon on the home screen, tuned to be light:
// - the gold glow behind it is plain CSS, not part of the 3D scene
// - a simple reflective material instead of real glass refraction
// - low pixel ratio, stops drawing when hidden or off screen
// Returns a stop() function so it can be cleaned up when you leave the page.
export function startHex(canvas: HTMLCanvasElement) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.25));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, .1, 100); camera.position.set(0, 0, 9);

  // a tiny hand-made "studio" to reflect: warm top light, dark floor
  const envCanvas = document.createElement("canvas"); envCanvas.width = 256; envCanvas.height = 128;
  const e = envCanvas.getContext("2d")!;
  const eg = e.createLinearGradient(0, 0, 0, 128);
  eg.addColorStop(0, "#fffaf0"); eg.addColorStop(.45, "#f1d9a2"); eg.addColorStop(.55, "#8a7a5a"); eg.addColorStop(1, "#1a1d1b");
  e.fillStyle = eg; e.fillRect(0, 0, 256, 128);
  e.fillStyle = "rgba(255,255,255,.95)"; e.fillRect(40, 18, 60, 14); e.fillRect(160, 26, 40, 10);
  const env = new THREE.CanvasTexture(envCanvas); env.mapping = THREE.EquirectangularReflectionMapping; env.colorSpace = THREE.SRGBColorSpace;
  scene.environment = env;

  const shape = new THREE.Shape(), hole = new THREE.Path();
  for (let i = 0; i < 6; i++) {
    const a = Math.PI / 3 * i + Math.PI / 6;
    i ? shape.lineTo(Math.cos(a) * 1.55, Math.sin(a) * 1.55) : shape.moveTo(Math.cos(a) * 1.55, Math.sin(a) * 1.55);
    i ? hole.lineTo(Math.cos(a) * .78, Math.sin(a) * .78) : hole.moveTo(Math.cos(a) * .78, Math.sin(a) * .78);
  }
  shape.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: .7, bevelEnabled: true, bevelThickness: .12, bevelSize: .1, bevelSegments: 3 });
  geo.center();
  const glass = new THREE.MeshPhysicalMaterial({
    color: "#fff8ec", metalness: .2, roughness: .05, transparent: true, opacity: .3, depthWrite: false, side: THREE.DoubleSide,
    clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.6,
  });
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), new THREE.LineBasicMaterial({ color: "#b08a36", transparent: true, opacity: .85 }));
  const cell = new THREE.Group(); cell.add(new THREE.Mesh(geo, glass), edges); scene.add(cell);
  scene.add(new THREE.DirectionalLight("#fff1d6", 2).translateX(3).translateY(4).translateZ(5));

  let mx = 0, my = 0, sx = 0, sy = 0, onScreen = true, raf = 0;
  const onMove = (ev: PointerEvent) => { mx = ev.clientX / innerWidth - .5; my = ev.clientY / innerHeight - .5; };
  addEventListener("pointermove", onMove, { passive: true });
  const io = new IntersectionObserver(([en]) => onScreen = en.isIntersecting); io.observe(canvas);
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  addEventListener("resize", resize); resize();

  const t0 = performance.now();
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (!onScreen || document.hidden) return;
    const t = (now - t0) / 1000;
    sx += (mx - sx) * .06; sy += (my - sy) * .06;
    cell.rotation.set(-.18 + sy * .4 + Math.sin(t * .4) * .08, (reduce ? .3 : Math.sin(t * .35) * .45) + sx * .6, Math.sin(t * .25) * .12);
    renderer.render(scene, camera);
  };
  raf = requestAnimationFrame(frame);
  requestAnimationFrame(() => canvas.classList.add("on"));

  return function stop() {
    cancelAnimationFrame(raf); io.disconnect();
    removeEventListener("pointermove", onMove); removeEventListener("resize", resize);
    geo.dispose(); glass.dispose(); env.dispose(); renderer.dispose(); renderer.forceContextLoss();
  };
}
