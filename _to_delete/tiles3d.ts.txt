import {
  CanvasTexture,
  Color,
  InstancedBufferAttribute,
  InstancedMesh,
  LinearFilter,
  Matrix4,
  PerspectiveCamera,
  PlaneGeometry,
  Quaternion,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
  DoubleSide,
} from "three";
import { MOTIF_PATHS, PAIRS, seeded, type TileSpec } from "../tiles/motifs";

/** Resolves CSS colours like "var(--bg)" against an element. */
function resolveColor(value: string, el: HTMLElement) {
  if (!value.startsWith("var(")) return value;
  const name = value.slice(4, -1).trim();
  return getComputedStyle(el).getPropertyValue(name).trim() || "#000";
}

/** 4×3 atlas of the 12 motifs, white on transparent. */
function buildAtlas() {
  const cell = 384;
  const canvas = document.createElement("canvas");
  canvas.width = cell * 4;
  canvas.height = cell * 3;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff";
  MOTIF_PATHS.forEach((m, i) => {
    ctx.save();
    ctx.translate((i % 4) * cell, Math.floor(i / 4) * cell);
    ctx.scale(cell / 100, cell / 100);
    ctx.fill(new Path2D(m.d), m.evenodd ? "evenodd" : "nonzero");
    ctx.restore();
  });
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  // No mipmaps: atlas cells must never bleed into each other
  tex.generateMipmaps = false;
  tex.minFilter = LinearFilter;
  tex.magFilter = LinearFilter;
  return tex;
}

const vertex = /* glsl */ `
  attribute vec3 aBg; attribute vec3 aFg; attribute float aMotif; attribute float aRot;
  attribute vec3 aBg2; attribute vec3 aFg2; attribute float aMotif2; attribute float aRot2;
  varying vec2 vUv; varying float vShade;
  varying vec3 vBg; varying vec3 vFg; varying float vMotif; varying float vRot;
  varying vec3 vBg2; varying vec3 vFg2; varying float vMotif2; varying float vRot2;
  void main() {
    vUv = uv;
    vBg = aBg; vFg = aFg; vMotif = aMotif; vRot = aRot;
    vBg2 = aBg2; vFg2 = aFg2; vMotif2 = aMotif2; vRot2 = aRot2;
    vec3 n = normalize(mat3(instanceMatrix) * vec3(0.0, 0.0, 1.0));
    vShade = 0.78 + 0.22 * abs(dot(n, normalize(vec3(-0.35, 0.5, 1.0))));
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`;

const fragment = /* glsl */ `
  uniform sampler2D uAtlas;
  varying vec2 vUv; varying float vShade;
  varying vec3 vBg; varying vec3 vFg; varying float vMotif; varying float vRot;
  varying vec3 vBg2; varying vec3 vFg2; varying float vMotif2; varying float vRot2;
  vec2 rot(vec2 uv, float q) {
    uv -= 0.5;
    float a = -floor(q + 0.5) * 1.5707963;
    uv = mat2(cos(a), -sin(a), sin(a), cos(a)) * uv;
    return uv + 0.5;
  }
  float motif(float m, vec2 uv) {
    m = floor(m + 0.5); // varyings drift under perspective (8.0 → 7.9999): snap to the exact cell
    uv = clamp(uv, 0.004, 0.996);
    vec2 cell = vec2(mod(m, 4.0), floor(m / 4.0));
    vec2 st = (cell + vec2(uv.x, 1.0 - uv.y)) / vec2(4.0, 3.0);
    return texture2D(uAtlas, vec2(st.x, 1.0 - st.y)).a;
  }
  void main() {
    bool front = gl_FrontFacing;
    vec2 uv = front ? vUv : vec2(1.0 - vUv.x, vUv.y);
    float a = front ? motif(vMotif, rot(uv, vRot)) : motif(vMotif2, rot(uv, vRot2));
    vec3 col = front ? mix(vBg, vFg, a) : mix(vBg2, vFg2, a);
    gl_FragColor = vec4(col * vShade, 1.0);
    #include <colorspace_fragment>
  }
`;

type Options = {
  canvas: HTMLCanvasElement;
  host: HTMLElement; // element whose box the wall fills
  tiles: TileSpec[];
  cols: number;
  rows: number;
  /** Extra space above the wall (in tiles) so lifted tiles are not clipped */
  headroom: number;
  onFirstFrame: () => void;
};

export function createTileWall({ canvas, host, tiles, cols, rows, headroom, onFirstFrame }: Options) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const viewH = rows + headroom;
  const fov = 22;
  const camera = new PerspectiveCamera(fov, cols / viewH, 0.1, 200);
  const camZ = viewH / 2 / Math.tan((fov * Math.PI) / 360);
  camera.position.set(cols / 2, viewH / 2, camZ);
  camera.lookAt(cols / 2, viewH / 2, 0);

  const count = cols * rows;
  const geo = new PlaneGeometry(1, 1);
  const rnd = seeded(1234);
  const toRgb = (c: string) => new Color(resolveColor(c, host)).toArray() as number[];
  const bg: number[] = [], fg: number[] = [], motif: number[] = [], rot: number[] = [];
  const bg2: number[] = [], fg2: number[] = [], motif2: number[] = [], rot2: number[] = [];
  tiles.forEach((t) => {
    bg.push(...toRgb(t.bg)); fg.push(...toRgb(t.fg)); motif.push(t.motif); rot.push(t.rotation / 90);
    const [b2, f2] = PAIRS[Math.floor(rnd() * PAIRS.length)];
    bg2.push(...toRgb(b2)); fg2.push(...toRgb(f2)); motif2.push(Math.floor(rnd() * 12)); rot2.push(Math.floor(rnd() * 4));
  });
  const attr = (arr: number[], size: number) => new InstancedBufferAttribute(new Float32Array(arr), size);
  geo.setAttribute("aBg", attr(bg, 3)); geo.setAttribute("aFg", attr(fg, 3));
  geo.setAttribute("aMotif", attr(motif, 1)); geo.setAttribute("aRot", attr(rot, 1));
  geo.setAttribute("aBg2", attr(bg2, 3)); geo.setAttribute("aFg2", attr(fg2, 3));
  geo.setAttribute("aMotif2", attr(motif2, 1)); geo.setAttribute("aRot2", attr(rot2, 1));

  const atlas = buildAtlas();
  const material = new ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms: { uAtlas: { value: atlas } }, side: DoubleSide });
  const mesh = new InstancedMesh(geo, material, count);
  scene.add(mesh);

  // Per-tile springs
  const state = Array.from({ length: count }, (_, i) => ({
    cx: (i % cols) + 0.5,
    cy: rows - Math.floor(i / cols) - 0.5, // row 0 at the top, like the DOM grid
    tilt: 0, tiltV: 0,
    lift: 0, liftV: 0,
    ax: 0, ay: 1,
    flip: 0, flipV: 0, flipTarget: 0,
  }));

  const pointer = { x: -99, y: -99, active: false, last: 0 };
  const m = new Matrix4(), q = new Quaternion(), qf = new Quaternion(), pos = new Vector3(), scl = new Vector3(1, 1, 1), axis = new Vector3();

  const toWorld = (clientX: number, clientY: number) => {
    const r = canvas.getBoundingClientRect();
    return { x: ((clientX - r.left) / r.width) * cols, y: ((r.bottom - clientY) / r.height) * viewH };
  };
  const onMove = (e: PointerEvent) => {
    const p = toWorld(e.clientX, e.clientY);
    pointer.x = p.x; pointer.y = p.y; pointer.active = true; pointer.last = performance.now();
  };
  const onLeave = () => { pointer.active = false; };
  const onClick = (e: MouseEvent) => {
    const p = toWorld(e.clientX, e.clientY);
    if (p.y < 0 || p.y > rows || p.x < 0 || p.x > cols) return;
    const i = Math.floor(rows - p.y) * cols + Math.floor(p.x);
    if (state[i]) state[i].flipTarget += Math.PI;
  };
  host.addEventListener("pointermove", onMove);
  host.addEventListener("pointerleave", onLeave);
  host.addEventListener("click", onClick);

  const resize = () => {
    const w = host.clientWidth;
    const h = (w / cols) * viewH;
    renderer.setSize(w, h, false);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(host);

  let raf = 0, visible = true, first = true, t0 = performance.now(), prev = t0;
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(frame);
  });
  io.observe(host);

  function frame(now: number) {
    raf = 0;
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;
    const idle = !pointer.active || now - pointer.last > 2500;
    const t = (now - t0) / 1000;
    for (let i = 0; i < count; i++) {
      const s = state[i];
      let targetTilt = 0, targetLift = 0;
      if (!idle) {
        const dx = s.cx - pointer.x, dy = s.cy - pointer.y;
        const d = Math.hypot(dx, dy);
        const f = Math.max(0, 1 - d / 2.6);
        const k = f * f * (3 - 2 * f); // smoothstep
        targetTilt = k * 1.05;
        targetLift = k * 0.55;
        if (d > 0.001) { s.ax = -dy / d; s.ay = dx / d; } // lean away from the pointer
      } else {
        // gentle travelling ripple while idle
        const w = Math.sin(t * 1.4 - s.cx * 0.55) * 0.5 + 0.5;
        targetTilt = Math.pow(w, 6) * 0.35;
        s.ax = 0; s.ay = 1;
      }
      // critically-damped-ish springs
      s.tiltV += ((targetTilt - s.tilt) * 140 - s.tiltV * 18) * dt;
      s.tilt += s.tiltV * dt;
      s.liftV += ((targetLift - s.lift) * 140 - s.liftV * 18) * dt;
      s.lift += s.liftV * dt;
      s.flipV += ((s.flipTarget - s.flip) * 90 - s.flipV * 14) * dt;
      s.flip += s.flipV * dt;

      axis.set(s.ax, s.ay, 0).normalize();
      q.setFromAxisAngle(axis, s.tilt);
      qf.setFromAxisAngle(axis.set(0, 1, 0), s.flip);
      q.multiply(qf);
      pos.set(s.cx, s.cy, s.lift);
      m.compose(pos, q, scl.set(1.002, 1.002, 1));
      mesh.setMatrixAt(i, m);
    }
    mesh.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
    if (first) { first = false; onFirstFrame(); }
    if (visible) raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    host.removeEventListener("pointermove", onMove);
    host.removeEventListener("pointerleave", onLeave);
    host.removeEventListener("click", onClick);
    geo.dispose(); material.dispose(); atlas.dispose(); renderer.dispose();
  };
}
