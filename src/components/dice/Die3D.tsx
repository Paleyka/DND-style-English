import React, { useEffect, useRef } from 'react';
import {
  ACESFilmicToneMapping, AmbientLight, CanvasTexture, DirectionalLight, Group, MeshStandardMaterial, Mesh, PerspectiveCamera, PMREMGenerator, PointLight, SRGBColorSpace, Scene, WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ATLAS_COLS, ATLAS_ROWS, CELL_CENTROID, buildD20, buildFramedD20, restingQuaternion, tumbleAt, tumblePlan, type D20Model } from './d20geometry';

/**
 * A real-time 3D d20. The value is decided by the engine before this mounts;
 * the throw is a deterministic path that ends on that face (see d20geometry).
 * Loaded lazily, so players who never roll, or who turn 3D off, never
 * download three.js.
 */

const THROW_MS = 1500;
const BUFFER = 512; // the shared renderer's drawing size; each die scales the picture into its own canvas
let model: D20Model | null = null;
let atlas: { color: HTMLCanvasElement; bump: HTMLCanvasElement } | null = null;

function getModel() { return (model ??= buildD20(1)); }

/**
 * Numbers 1..20 drawn into a 5×4 atlas; each cell holds one recessed face.
 * `color` is the dark hammered floor with copper numerals; `bump` is a height
 * map (numerals raised, floor pitted) so light catches their edges.
 */
function getAtlas(): { color: HTMLCanvasElement; bump: HTMLCanvasElement } {
  if (atlas) return atlas;
  const cw = 256, ch = 256;
  const mk = () => { const c = document.createElement('canvas'); c.width = cw * ATLAS_COLS; c.height = ch * ATLAS_ROWS; return c; };
  const color = mk(), bump = mk();
  const x = color.getContext('2d')!, y = bump.getContext('2d')!;
  // Deterministic speckle, so every die and every visit looks the same.
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  x.fillStyle = '#2b2522'; x.fillRect(0, 0, color.width, color.height);
  y.fillStyle = '#808080'; y.fillRect(0, 0, bump.width, bump.height);
  for (let i = 0; i < 26000; i++) {
    const px = rnd() * color.width, py = rnd() * color.height, r = 0.8 + rnd() * 2.2, l = rnd();
    x.fillStyle = l > 0.5 ? `rgba(120, 104, 92, ${0.10 + rnd() * 0.18})` : `rgba(8, 6, 5, ${0.2 + rnd() * 0.3})`;
    x.beginPath(); x.arc(px, py, r, 0, Math.PI * 2); x.fill();
    y.fillStyle = l > 0.5 ? 'rgba(150,150,150,.5)' : 'rgba(100,100,100,.5)';
    y.beginPath(); y.arc(px, py, r, 0, Math.PI * 2); y.fill();
  }
  for (let n = 1; n <= 20; n++) {
    const col = (n - 1) % ATLAS_COLS, row = Math.floor((n - 1) / ATLAS_COLS);
    const ox = col * cw, oy = row * ch;
    // Canvas y runs down, UV v runs up: flip the cell fractions.
    const pt = ([u, v]: [number, number]) => [ox + u * cw, oy + (1 - v) * ch] as const;
    const [cx, cy] = pt(CELL_CENTROID);
    // Soot gathers where the floor meets the walls.
    const vg = x.createRadialGradient(cx, cy, 30, cx, cy, 150);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)');
    x.fillStyle = vg; x.fillRect(ox, oy, cw, ch);

    const label = String(n);
    const size = label.length > 1 ? 128 : 150;
    const ty = cy + 8;
    for (const g of [x, y]) { g.font = `700 ${size}px Cinzel, Georgia, serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; }
    // Height: a soft-edged raised numeral.
    y.save(); y.filter = 'blur(3px)'; y.fillStyle = '#fff'; y.fillText(label, cx, ty); y.restore();
    y.fillStyle = '#f4f4f4'; y.fillText(label, cx, ty);
    // Colour: cast shadow, then copper with a lit upper edge.
    x.save(); x.filter = 'blur(4px)'; x.fillStyle = 'rgba(0,0,0,.8)'; x.fillText(label, cx + 3, ty + 5); x.restore();
    const cu = x.createLinearGradient(0, ty - size / 2, 0, ty + size / 2);
    cu.addColorStop(0, '#f2b48c'); cu.addColorStop(0.45, '#c97c52'); cu.addColorStop(1, '#7c4026');
    x.fillStyle = cu; x.fillText(label, cx, ty);
    x.save(); x.globalCompositeOperation = 'source-atop';
    x.strokeStyle = 'rgba(255, 224, 196, .5)'; x.lineWidth = 3; x.strokeText(label, cx - 1.5, ty - 2);
    x.restore();
    if (n === 6 || n === 9) {
      x.fillStyle = cu; x.fillRect(cx - 26, ty + size * 0.48, 52, 8);
      y.fillStyle = '#f4f4f4'; y.fillRect(cx - 26, ty + size * 0.48, 52, 8);
    }
  }
  atlas = { color, bump };
  return atlas;
}

async function fontsReady() {
  try {
    await Promise.race([document.fonts?.load('900 96px Cinzel'), new Promise((r) => setTimeout(r, 800))]);
  } catch { /* fall back to Georgia */ }
}

/**
 * One WebGL renderer for every die on the page. Browsers allow only a few
 * WebGL contexts and each costs a shader compile, so dice share this one and
 * copy its picture into their own 2D canvas.
 */
interface Engine { renderer: WebGLRenderer; scene: Scene; camera: PerspectiveCamera; die: Group; tex: CanvasTexture; lost: boolean }
let engine: Engine | null = null;
const lostListeners = new Set<() => void>();

function getEngine(): Engine {
  if (engine && !engine.lost) return engine;
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power', preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(BUFFER, BUFFER, false);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = pmrem.fromScene(room, 0.04).texture;
  pmrem.dispose();
  room.traverse((o) => { (o as Mesh).geometry?.dispose?.(); });

  const camera = new PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0, 5.2);
  scene.add(new AmbientLight(0xffe2c0, 0.3));
  const key = new DirectionalLight(0xfff1dc, 2.4); key.position.set(-2.5, 3.5, 4); scene.add(key);
  const rim = new PointLight(0xffb27a, 14, 12); rim.position.set(2.6, -1.4, 1.5); scene.add(rim);

  const m = getModel();
  const maps = getAtlas();
  const tex = new CanvasTexture(maps.color);
  tex.colorSpace = SRGBColorSpace;
  const bump = new CanvasTexture(maps.bump);
  for (const t of [tex, bump]) t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  // Antique copper frame, darker in the slopes, over a dark hammered floor.
  const rimMat = new MeshStandardMaterial({ color: 0xc98058, metalness: 1, roughness: 0.26, envMapIntensity: 1.2 });
  const wallMat = new MeshStandardMaterial({ color: 0x6e3e28, metalness: 1, roughness: 0.55, envMapIntensity: 0.8 });
  const floorMat = new MeshStandardMaterial({ map: tex, bumpMap: bump, bumpScale: 4, metalness: 0.85, roughness: 0.5, envMapIntensity: 0.9 });
  const die = new Group();
  die.add(new Mesh(buildFramedD20(m, { rim: 0.74, floor: 0.66, depth: 0.07 }), [rimMat, wallMat, floorMat]));
  // A slight forward tilt shows the top faces, so the die reads as a solid.
  const tilt = new Group();
  tilt.rotation.set(0.16, -0.1, 0);
  tilt.add(die);
  scene.add(tilt);

  const e: Engine = { renderer, scene, camera, die, tex, lost: false };
  renderer.domElement.addEventListener('webglcontextlost', (ev) => {
    ev.preventDefault();
    e.lost = true;
    lostListeners.forEach((f) => f());
  });
  engine = e;
  // Redraw the numbers once the title font has arrived.
  fontsReady().then(() => { atlas = null; const a = getAtlas(); tex.image = a.color; bump.image = a.bump; tex.needsUpdate = true; bump.needsUpdate = true; });
  return e;
}

export default function Die3D({ value, rollKey, size, instant, onReady, onRevealed, onFail }: {
  value: number; rollKey: string | number; size: number; instant: boolean;
  onReady: () => void; onRevealed: () => void; onFail: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const cb = useRef({ onReady, onRevealed, onFail });
  cb.current = { onReady, onRevealed, onFail };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) { cb.current.onFail(); return; }
    let e: Engine;
    try { e = getEngine(); } catch { cb.current.onFail(); return; }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(size * dpr); canvas.height = Math.round(size * dpr);
    let disposed = false;
    let raf = 0;
    const onLost = () => { if (!disposed) cb.current.onFail(); };
    lostListeners.add(onLost);

    const end = restingQuaternion(getModel(), value);
    const plan = tumblePlan(rollKey, value);
    const draw = (t: number) => {
      if (e.lost) return;
      const st = tumbleAt(plan, end, t);
      e.die.quaternion.copy(st.q);
      e.die.position.y = st.lift * 0.55;
      e.die.scale.set(1 + st.squash, 1 - st.squash, 1 + st.squash);
      e.renderer.render(e.scene, e.camera);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(e.renderer.domElement, 0, 0, canvas.width, canvas.height);
      const s = shadowRef.current;
      if (s) { s.style.transform = `translateX(-50%) scale(${1 - st.lift * 0.35})`; s.style.opacity = String(0.55 - st.lift * 0.3); }
    };

    cb.current.onReady();
    let revealed = false;
    const reveal = () => { if (!revealed) { revealed = true; cb.current.onRevealed(); } };
    if (instant) { draw(1); reveal(); }
    else {
      const t0 = performance.now();
      const tick = (now: number) => {
        if (disposed) return;
        const t = (now - t0) / THROW_MS;
        draw(t);
        if (t < 1) raf = requestAnimationFrame(tick);
        else reveal();
      };
      draw(0);
      raf = requestAnimationFrame(tick);
    }
    // Repaint once more when the font-corrected numbers are ready.
    let late = 0;
    if (instant) late = window.setTimeout(() => { if (!disposed) draw(1); }, 900);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      clearTimeout(late);
      lostListeners.delete(onLost);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rollKey, value, size, instant]);

  return (
    <>
      <div className="die3d-shadow" ref={shadowRef} aria-hidden="true" />
      <canvas className="die3d-canvas" ref={canvasRef} aria-hidden="true" />
    </>
  );
}
