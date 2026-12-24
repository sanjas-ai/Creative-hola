"use client";

import { useEffect, useRef } from "react";

/**
 * Sea-glass lens over a project image (desktop only).
 * On hover a WebGL2 canvas is created over the image; a lens follows the cursor
 * with a slight lag, magnifies, splits colour faintly at its rim and catches a
 * cala-turquoise edge light. On leave it eases out and the context is destroyed,
 * so at most one GL context exists at a time and nothing runs while idle.
 */
const VERT = `#version 300 es
in vec2 p; out vec2 uv;
void main(){ uv = p * .5 + .5; uv.y = 1. - uv.y; gl_Position = vec4(p, 0., 1.); }`;

const FRAG = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform sampler2D tex;
uniform vec4 rect;      // drawn image rect in canvas uv (x, y, w, h)
uniform vec4 bg;        // frame colour outside the image
uniform vec2 mouse;     // canvas uv
uniform float aspect;   // w / h
uniform float k;        // 0..1 hover strength
uniform float radius;

vec4 img(vec2 q){
  vec2 t = (q - rect.xy) / rect.zw;
  if (t.x < 0. || t.y < 0. || t.x > 1. || t.y > 1.) return bg;
  vec4 s = texture(tex, t);
  return vec4(mix(bg.rgb, s.rgb, s.a), 1.);   // transparent PNGs sit on the frame colour
}

void main(){
  vec2 d = uv - mouse; d.x *= aspect;
  float r = length(d);
  float inside = smoothstep(radius, radius * .82, r) * k;     // lens body
  float rim = smoothstep(radius * .7, radius, r) * inside;      // outer band of the lens
  vec2 dir = r > 0. ? d / r : vec2(0.);
  // magnify toward the centre, bend harder at the rim
  vec2 off = -(d * .32 + dir * rim * .02) * inside;
  off.x /= aspect;
  vec2 q = uv + off;
  vec2 ca = dir * rim * .004; ca.x /= aspect;                   // faint colour split at the rim
  vec4 c = vec4(img(q + ca).r, img(q).g, img(q - ca).b, 1.);
  // sea-glass: turquoise edge light + soft highlight up-left
  vec3 cala = vec3(.247, .816, .788);
  c.rgb = mix(c.rgb, cala, rim * .28);
  float hl = smoothstep(radius * .9, 0., length(d + vec2(radius * .35, radius * .35))) * inside;
  c.rgb += hl * .06;
  float a = smoothstep(radius * 1.01, radius * .97, r) * step(.001, k); // only the lens is drawn
  o = vec4(c.rgb * a, a);                                             // premultiplied
}`;

function parseColor(s: string): [number, number, number, number] {
  const m = s.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0, 0];
  return [m[0] / 255, m[1] / 255, m[2] / 255, m[3] ?? 1];
}

export default function LensLayer() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const anchor = ref.current;
    const host = anchor?.parentElement; // the image wrapper
    const frame = host?.parentElement; // the clipped frame (bg colour lives here)
    if (!anchor || !host || !frame) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    let gl: WebGL2RenderingContext | null = null;
    let canvas: HTMLCanvasElement | null = null;
    let raf = 0;
    let k = 0, kTarget = 0;
    const m = { x: 0.5, y: 0.5 }, mt = { x: 0.5, y: 0.5 };
    let u: Record<string, WebGLUniformLocation | null> = {};

    const teardown = () => {
      cancelAnimationFrame(raf); raf = 0;
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
      canvas?.remove(); canvas = null; gl = null;
    };

    let hi: HTMLImageElement | null = null;
    const loadHi = () => {
      const img = host.querySelector("img");
      if (!img || hi) return;
      const url = new URL(img.currentSrc || img.src, location.href);
      if (url.pathname === "/_next/image") url.searchParams.set("w", "1920");
      hi = new Image();
      hi.decoding = "async";
      hi.src = url.toString();
      hi.decode().then(() => { if (kTarget > 0 && !gl && setup()) raf = requestAnimationFrame(tick); }).catch(() => {});
    };

    const setup = (): boolean => {
      const img = host.querySelector("img");
      if (!img || !hi || !hi.complete || !hi.naturalWidth) return false;
      canvas = document.createElement("canvas");
      canvas.setAttribute("aria-hidden", "true");
      canvas.className = "absolute inset-0 size-full pointer-events-none";
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = host.clientWidth, h = host.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      gl = canvas.getContext("webgl2", { premultipliedAlpha: true, alpha: true, antialias: false });
      if (!gl) { canvas = null; return false; }
      const sh = (type: number, src: string) => { const s = gl!.createShader(type)!; gl!.shaderSource(s, src); gl!.compileShader(s); return s; };
      const prog = gl.createProgram()!;
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { teardown(); return false; }
      gl.useProgram(prog);
      const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, hi); } catch { teardown(); return false; }
      for (const n of ["rect", "bg", "mouse", "aspect", "k", "radius"]) u[n] = gl.getUniformLocation(prog, n);

      // Where the <img> actually paints its picture (object-fit cover/contain + padding)
      const cs = getComputedStyle(img);
      const pl = parseFloat(cs.paddingLeft), pt = parseFloat(cs.paddingTop);
      const bw = img.clientWidth - pl - parseFloat(cs.paddingRight), bh = img.clientHeight - pt - parseFloat(cs.paddingBottom);
      const ir = img.naturalWidth / img.naturalHeight, br = bw / bh;
      const cover = cs.objectFit === "cover";
      let dw = bw, dh = bh;
      if (cover ? ir > br : ir < br) dw = bh * ir; else dh = bw / ir;
      const x = pl + (bw - dw) / 2, y = pt + (bh - dh) / 2;
      gl.uniform4f(u.rect, x / w, y / h, dw / w, dh / h);
      gl.uniform4f(u.bg, ...parseColor(getComputedStyle(frame).backgroundColor));
      gl.uniform1f(u.aspect, w / h);
      gl.uniform1f(u.radius, 0.2);
      gl.viewport(0, 0, canvas.width, canvas.height);
      host.appendChild(canvas);
      return true;
    };

    const tick = () => {
      if (!gl) return;
      k += (kTarget - k) * 0.08;
      m.x += (mt.x - m.x) * 0.12; m.y += (mt.y - m.y) * 0.12;
      gl.uniform2f(u.mouse, m.x, m.y);
      gl.uniform1f(u.k, k);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (kTarget === 0 && k < 0.01) { teardown(); return; }
      raf = requestAnimationFrame(tick);
    };

    const toLocal = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      mt.x = (e.clientX - r.left) / r.width; mt.y = (e.clientY - r.top) / r.height;
    };
    const onEnter = (e: PointerEvent) => {
      toLocal(e);
      kTarget = 1;
      if (!gl) { m.x = mt.x; m.y = mt.y; if (!setup()) { loadHi(); return; } }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => { toLocal(e); };
    const onLeave = () => { kTarget = 0; };

    frame.addEventListener("pointerenter", onEnter);
    frame.addEventListener("pointermove", onMove);
    frame.addEventListener("pointerleave", onLeave);
    return () => {
      frame.removeEventListener("pointerenter", onEnter);
      frame.removeEventListener("pointermove", onMove);
      frame.removeEventListener("pointerleave", onLeave);
      teardown();
      u = {};
    };
  }, []);

  return <span ref={ref} hidden />;
}
