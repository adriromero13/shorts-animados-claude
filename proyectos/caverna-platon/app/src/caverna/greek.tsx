// Estilo «cerámica griega de figuras rojas»: fondo negro (barniz), figuras terracota, líneas negras de relieve,
// acentos crema, textura de papel. Todo en SVG a 1920 x 1080.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, Easing } from "remotion";

export const W = 1920, H = 1080, FPS = 30;
export const K = {
  ink: "#1b1311", inkL: "#2a1d18", terra: "#c86a3c", terraD: "#9a4a28", terraDD: "#6e321c", terraL: "#df8d58",
  cream: "#f1e3c3", creamD: "#d9c49a", ochre: "#dc9e52", fire: "#f0b25a",
};
export type V = [number, number];

export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (f: number, a: number, b: number, fn: (t: number) => number = Easing.inOut(Easing.cubic)) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: fn });
export const ramp = (f: number, a: number, b: number) => clamp((f - a) / (b - a));
export const hexMix = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return "#" + pa.map((x, i) => Math.round(lerp(x, pb[i], clamp(t))).toString(16).padStart(2, "0")).join("");
};
/** ruido suave determinista (para parpadeos de fuego, temblores) */
export const wob = (t: number, seed = 0) => Math.sin(t * 0.13 + seed * 1.7) * 0.5 + Math.sin(t * 0.31 + seed * 3.1) * 0.3 + Math.sin(t * 0.71 + seed * 5.3) * 0.2;
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const f2 = (n: number) => Math.round(n * 100) / 100;
/** curva suave (Catmull-Rom → Bézier) por los puntos */
export const smooth = (p: V[], closed = true, k = 1) => {
  const n = p.length, at = (i: number) => p[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M${f2(p[0][0])},${f2(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    const c1 = [p1[0] + ((p2[0] - p0[0]) / 6) * k, p1[1] + ((p2[1] - p0[1]) / 6) * k], c2 = [p2[0] - ((p3[0] - p1[0]) / 6) * k, p2[1] - ((p3[1] - p1[1]) / 6) * k];
    d += `C${f2(c1[0])},${f2(c1[1])} ${f2(c2[0])},${f2(c2[1])} ${f2(p2[0])},${f2(p2[1])}`;
  }
  return closed ? d + "Z" : d;
};
export const poly = (p: V[], closed = true) => "M" + p.map((q) => `${f2(q[0])},${f2(q[1])}`).join("L") + (closed ? "Z" : "");
/** cápsula afilada de a a b (anchos wa, wb) */
export const seg = (a: V, b: V, wa: number, wb: number) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1e-6, nx = -dy / L, ny = dx / L, ra = wa / 2, rb = wb / 2;
  return `M${f2(a[0] + nx * ra)},${f2(a[1] + ny * ra)}L${f2(b[0] + nx * rb)},${f2(b[1] + ny * rb)}A${f2(rb)},${f2(rb)} 0 0 0 ${f2(b[0] - nx * rb)},${f2(b[1] - ny * rb)}L${f2(a[0] - nx * ra)},${f2(a[1] - ny * ra)}A${f2(ra)},${f2(ra)} 0 0 0 ${f2(a[0] + nx * ra)},${f2(a[1] + ny * ra)}Z`;
};
export const ell = (cx: number, cy: number, rx: number, ry: number, rot = 0, n = 28): V[] => {
  const c = Math.cos((rot * Math.PI) / 180), s = Math.sin((rot * Math.PI) / 180);
  return Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, x = rx * Math.cos(a), y = ry * Math.sin(a); return [cx + x * c - y * s, cy + x * s + y * c] as V; });
};
export const add = (a: V, b: V, k = 1): V => [a[0] + b[0] * k, a[1] + b[1] * k];
/** dirección a partir de un ángulo en grados: 0 = hacia abajo, + = hacia delante (+x) */
export const dir = (deg: number): V => [Math.sin((deg * Math.PI) / 180), Math.cos((deg * Math.PI) / 180)];

/** silueta unida: primero todos los trazos negros gruesos, luego los rellenos encima (sin líneas internas) */
export const Union: React.FC<{ d: string[]; fill: string; stroke?: string; sw?: number; opacity?: number }> = ({ d, fill, stroke, sw = 0, opacity }) => (
  <g opacity={opacity}>
    {stroke && sw > 0 ? d.map((x, i) => <path key={"s" + i} d={x} fill={stroke} stroke={stroke} strokeWidth={sw * 2} strokeLinejoin="round" />) : null}
    {d.map((x, i) => <path key={"f" + i} d={x} fill={fill} />)}
  </g>
);

/** cenefa de meandro (greca) */
export const Meander: React.FC<{ y: number; h?: number; color?: string; bg?: string; x0?: number; w?: number }> = ({ y, h = 34, color = K.terra, bg = K.ink, x0 = 0, w = W }) => {
  const id = `mea${Math.round(y)}${Math.round(x0)}`, s = h / 34;
  return (
    <g>
      <defs>
        <pattern id={id} x={x0} y={y} width={32 * s} height={h} patternUnits="userSpaceOnUse">
          <path d="M0,26 H32 M24,26 V6 H6 V20 H18 V12 H12" transform={`scale(${s})`} stroke={color} strokeWidth={3.2} fill="none" strokeLinecap="square" />
        </pattern>
      </defs>
      <rect x={x0} y={y} width={w} height={h} fill={bg} />
      <rect x={x0} y={y} width={w} height={h} fill={`url(#${id})`} />
      <rect x={x0} y={y + 1} width={w} height={2.5 * s} fill={color} />
      <rect x={x0} y={y + h - 3.5 * s} width={w} height={2.5 * s} fill={color} />
    </g>
  );
};

/** lámina: fondo, contenido SVG, textura de papel, viñeta y cenefas arriba y abajo */
export const Plate: React.FC<{ children: React.ReactNode; bg?: string; frieze?: boolean; vignette?: number; fade?: [number, number] }> = ({ children, bg = K.ink, frieze = true, vignette = 0.55, fade }) => {
  const f = useCurrentFrame();
  const op = fade ? Math.min(clamp(f / fade[0]), 1) : 1;
  return (
    <AbsoluteFill style={{ background: K.ink }}>
      <AbsoluteFill style={{ opacity: op }}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, background: bg }}>
          {children}
          <defs>
            <radialGradient id="vig" cx="50%" cy="50%" r="75%">
              <stop offset="55%" stopColor="#000" stopOpacity={0} />
              <stop offset="100%" stopColor="#000" stopOpacity={vignette} />
            </radialGradient>
          </defs>
          <rect width={W} height={H} fill="url(#vig)" />
        </svg>
        <Img src={staticFile("papel_claro.png")} style={{ position: "absolute", inset: 0, width: W, height: H, mixBlendMode: "multiply", opacity: 0.9 }} />
        <Img src={staticFile("papel_oscuro.png")} style={{ position: "absolute", inset: 0, width: W, height: H, mixBlendMode: "screen", opacity: 0.8 }} />
        {frieze ? (
          <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
            <Meander y={0} />
            <Meander y={H - 34} />
          </svg>
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** encadenado entre tramos de una escena: devuelve opacidad del tramo [a, b] con fundido de n cuadros */
export const xfade = (f: number, a: number, b: number, n = 15) => clamp(Math.min((f - a) / n + (a === 0 ? 1 : 0), (b - f) / n + 1));
