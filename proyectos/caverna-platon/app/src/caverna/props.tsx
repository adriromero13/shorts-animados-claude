// Atrezo: fuego, cadenas, siluetas (caballo, toro, pájaro, ciervo, ánfora, guerrero), móvil, laurel, corazón, iconos, rocas.
import React from "react";
import { K, V, seg, smooth, ell, poly, wob, rnd, dir, add, hexMix } from "./greek";
import { Figure, walk, POSE } from "./figure";

/** fuego con capas que bailan; (x, y) = base; f = cuadro */
export const Fire: React.FC<{ x: number; y: number; s?: number; f: number; glow?: number; logs?: boolean }> = ({ x, y, s = 1, f, glow = 1, logs = true }) => {
  const flame = (w: number, h: number, seed: number) => {
    const pts: V[] = [];
    const n = 9;
    for (let i = 0; i <= n; i++) {
      const t = i / n, side = Math.sin(t * Math.PI);
      const xx = (t - 0.5) * w * (1 - 0.15 * t), yy = -side * h * 0.15 - Math.pow(side, 3) * h * 0.25;
      pts.push([xx + wob(f + i * 9, seed + i) * w * 0.08, yy]);
    }
    const tips = [-0.25, 0.05, 0.3];
    const out: V[] = [[-w / 2, 0]];
    tips.forEach((tx, k) => {
      const hh = h * (0.75 + 0.25 * Math.sin(f * 0.37 + k * 2 + seed)) * (k === 1 ? 1 : 0.7);
      out.push([w * (tx - 0.12), -hh * 0.35]);
      out.push([w * tx + wob(f * 1.6, seed + k) * w * 0.12, -hh]);
      out.push([w * (tx + 0.1), -hh * 0.4]);
    });
    out.push([w / 2, 0]);
    out.push([0, h * 0.06]);
    return smooth(out);
  };
  const fl = 0.85 + 0.15 * wob(f * 2, 4);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs>
        <radialGradient id={`fg${Math.round(x)}`}>
          <stop offset="0%" stopColor={K.fire} stopOpacity={0.55 * glow * fl} />
          <stop offset="40%" stopColor={K.terra} stopOpacity={0.25 * glow * fl} />
          <stop offset="100%" stopColor={K.terra} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={0} cy={-60} r={420} fill={`url(#fg${Math.round(x)})`} />
      <path d={flame(150, 230, 1)} fill={K.terra} />
      <path d={flame(110, 170, 2)} fill={K.ochre} />
      <path d={flame(64, 105, 3)} fill={K.cream} />
      {logs ? (
        <g>
          <path d={seg([-95, 6], [85, -6], 26, 22)} fill={K.terraDD} stroke={K.ink} strokeWidth={3} />
          <path d={seg([-80, -8], [100, 10], 24, 22)} fill={K.terraD} stroke={K.ink} strokeWidth={3} />
        </g>
      ) : null}
      {[0, 1, 2, 3, 4].map((i) => {
        const life = ((f * 1.3 + i * 23) % 70) / 70;
        return <circle key={i} cx={Math.sin(i * 7 + f * 0.05) * 40 + (rnd(i) - 0.5) * 60} cy={-80 - life * 260} r={3.5 * (1 - life)} fill={K.cream} opacity={1 - life} />;
      })}
    </g>
  );
};

/** cadena crema de a a b con caída (sag) */
export const Chain: React.FC<{ a: V; b: V; sag?: number; link?: number; w?: number; color?: string }> = ({ a, b, sag = 30, link = 16, w = 3, color = K.cream }) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.round(L / link));
  const at = (t: number): V => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + sag * 4 * t * (1 - t)];
  const out = [];
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, p = at(t), q = at(Math.min(1, t + 0.01)), ang = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI;
    out.push(i % 2 ? <ellipse key={i} cx={p[0]} cy={p[1]} rx={link * 0.62} ry={link * 0.32} transform={`rotate(${ang} ${p[0]} ${p[1]})`} fill="none" stroke={color} strokeWidth={w} />
      : <line key={i} x1={p[0] - Math.cos((ang * Math.PI) / 180) * link * 0.55} y1={p[1] - Math.sin((ang * Math.PI) / 180) * link * 0.55} x2={p[0] + Math.cos((ang * Math.PI) / 180) * link * 0.55} y2={p[1] + Math.sin((ang * Math.PI) / 180) * link * 0.55} stroke={color} strokeWidth={w * 1.6} strokeLinecap="round" />);
  }
  return <g>{out}</g>;
};

// ---------- siluetas (cajas de ~200 de ancho, origen en el suelo, mirando a +x). Devuelven trazos para <Union>.
export const horse = (ph = 0): string[] => {
  const legs: [number, number][] = [[42, 0], [30, Math.PI], [-38, Math.PI * 0.5], [-50, Math.PI * 1.5]];
  return [
    smooth(ell(0, -100, 62, 27)),
    seg([42, -110], [74, -158], 30, 20), seg([74, -158], [104, -132], 20, 12),
    seg([72, -166], [68, -184], 7, 3),
    seg([-58, -108], [-84, -56], 10, 4),
    ...legs.flatMap(([x, o]) => { const a = 18 * Math.sin(ph + o), k: V = add([x, -84], dir(a), 42); return [seg([x, -88], k, 15, 9), seg(k, add(k, dir(a * 0.3 - (Math.sin(ph + o) > 0 ? 18 : 0)), 40), 9, 7)]; }),
  ];
};
export const bull = (ph = 0): string[] => {
  const legs: [number, number][] = [[50, 0], [36, Math.PI], [-46, Math.PI * 0.5], [-58, Math.PI * 1.5]];
  return [
    smooth(ell(0, -86, 74, 36)), smooth(ell(36, -104, 34, 26)),
    seg([62, -96], [96, -76], 36, 22),
    seg([80, -104], [104, -128], 9, 3), seg([104, -128], [112, -150], 5, 2),
    seg([-70, -94], [-92, -48], 8, 4),
    ...legs.map(([x, o]) => seg([x, -70], add([x, -70], dir(14 * Math.sin(ph + o)), 66), 16, 10)),
  ];
};
export const deer = (ph = 0): string[] => {
  const legs: [number, number][] = [[36, 0], [26, Math.PI], [-34, Math.PI * 0.5], [-44, Math.PI * 1.5]];
  return [
    smooth(ell(0, -104, 50, 20)), seg([34, -112], [58, -160], 18, 12), seg([58, -160], [84, -146], 13, 8),
    seg([58, -166], [50, -206], 4, 3), seg([52, -196], [34, -214], 3, 2), seg([54, -184], [74, -206], 3, 2), seg([62, -168], [82, -190], 3, 2),
    ...legs.map(([x, o]) => seg([x, -90], add([x, -90], dir(16 * Math.sin(ph + o)), 90), 9, 5)),
  ];
};
export const bird = (ph = 0): string[] => {
  const wing = Math.sin(ph) * 0.9;
  return [
    smooth(ell(0, 0, 34, 13)), smooth(ell(30, -8, 11, 10)), poly([[38, -10], [56, -4], [38, -2]]),
    poly([[-28, -4], [-62, -18], [-60, 6]]),
    smooth([[-12, -4], [-26, -60 * wing - 6], [8, -70 * wing - 4], [16, -4]]),
  ];
};
export const amphora = (): string[] => [
  smooth([[-18, -150], [18, -150], [14, -130], [40, -100], [48, -60], [30, -18], [14, 0], [-14, 0], [-30, -18], [-48, -60], [-40, -100], [-14, -130]]),
  seg([-14, -138], [-38, -108], 7, 7), seg([14, -138], [38, -108], 7, 7),
];
export const owl = (): string[] => [smooth(ell(0, -50, 30, 46)), smooth(ell(0, -100, 26, 22)), poly([[-22, -112], [-16, -132], [-8, -116]]), poly([[22, -112], [16, -132], [8, -116]])];
/** guerrero con escudo redondo y lanza (sombra o figura) */
export const Warrior: React.FC<{ x: number; y: number; s: number; ph: number; color?: string; face?: 1 | -1 }> = ({ x, y, s, ph, color, face = 1 }) => {
  const p = walk(ph, 0.8, 6);
  p.sh = [20, 70]; p.el = [60, -30];
  return (
    <Figure x={x} y={y} s={s} face={face} pose={p} look={{ hair: "long", beard: true, dress: "chiton", shadow: color }} extra={(j) => (
      <g>
        <path d={seg(add(j.Hd[1], [-40, 70]), add(j.Hd[1], [45, -90]), 4, 3)} fill={color ?? K.ink} />
        <path d={poly([[j.Hd[1][0] + 45, j.Hd[1][1] - 90], [j.Hd[1][0] + 52, j.Hd[1][1] - 112], [j.Hd[1][0] + 38, j.Hd[1][1] - 92]])} fill={color ?? K.ink} />
        <circle cx={j.Hd[0][0] + 14} cy={j.Hd[0][1] - 6} r={34} fill={color ?? K.terra} stroke={color ? "none" : K.ink} strokeWidth={2.4} />
        {color ? null : <circle cx={j.Hd[0][0] + 14} cy={j.Hd[0][1] - 6} r={14} fill="none" stroke={K.ink} strokeWidth={2} />}
      </g>
    )} />
  );
};

/** sombra en la pared: silueta desenfocada */
export const ShadowShape: React.FC<{ d: string[]; x: number; y: number; s: number; face?: 1 | -1; color?: string; opacity?: number; blur?: number }> = ({ d, x, y, s, face = 1, color = K.ink, opacity = 0.92, blur = 2.5 }) => (
  <g transform={`translate(${x},${y}) scale(${s * face},${s})`} filter={blur ? "url(#sblur)" : undefined} opacity={opacity}>
    {d.map((p, i) => <path key={i} d={p} fill={color} />)}
  </g>
);
export const ShadowDefs: React.FC<{ blur?: number }> = ({ blur = 3 }) => (
  <defs>
    <filter id="sblur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={blur} /></filter>
  </defs>
);

/** figurilla de madera en un palo (terracota con línea) */
export const Figurine: React.FC<{ d: string[]; x: number; y: number; s: number; stick?: number; face?: 1 | -1 }> = ({ d, x, y, s, stick = 140, face = 1 }) => (
  <g>
    <path d={seg([x, y], [x, y + stick], 7, 7)} fill={K.terraD} stroke={K.ink} strokeWidth={2} />
    <g transform={`translate(${x},${y}) scale(${s * face},${s})`}>
      {d.map((p, i) => <path key={"o" + i} d={p} fill={K.ink} stroke={K.ink} strokeWidth={5 / s} strokeLinejoin="round" />)}
      {d.map((p, i) => <path key={"f" + i} d={p} fill={K.terraL} />)}
    </g>
  </g>
);

/** móvil: (x, y) centro, h alto; children se dibujan recortados dentro de la pantalla (coordenadas de pantalla con origen arriba-izquierda) */
export const Phone: React.FC<{ x: number; y: number; h: number; rot?: number; screen?: string; glow?: number; children?: React.ReactNode; id: string }> = ({ x, y, h, rot = 0, screen = K.cream, glow = 0, children, id }) => {
  const w = h * 0.48, bz = h * 0.035, sw = w - bz * 2, shh = h - bz * 2;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`}>
      <defs>
        <clipPath id={`clip${id}`}><rect x={-sw / 2} y={-shh / 2} width={sw} height={shh} rx={h * 0.045} /></clipPath>
        <radialGradient id={`pg${id}`}><stop offset="0%" stopColor={K.cream} stopOpacity={0.5 * glow} /><stop offset="100%" stopColor={K.cream} stopOpacity={0} /></radialGradient>
      </defs>
      {glow > 0 ? <ellipse cx={0} cy={0} rx={h * 1.3} ry={h * 1.1} fill={`url(#pg${id})`} /> : null}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.07} fill={K.ink} stroke={K.creamD} strokeWidth={Math.max(1.5, h * 0.006)} />
      <rect x={-sw / 2} y={-shh / 2} width={sw} height={shh} rx={h * 0.045} fill={screen} />
      <g clipPath={`url(#clip${id})`}><g transform={`translate(${-sw / 2},${-shh / 2})`}>{children}</g></g>
      <rect x={-w * 0.12} y={-h / 2 + bz * 0.25} width={w * 0.24} height={bz * 0.5} rx={bz * 0.25} fill={K.ink} />
    </g>
  );
};

/** corona de laurel: hojas crema; t morph 0 = corona, 1 = corazón */
export const Laurel: React.FC<{ x: number; y: number; r: number; t?: number; color?: string; grow?: number }> = ({ x, y, r, t = 0, color = K.cream, grow = 1 }) => {
  const n = 13, leaves = [];
  const heart = (u: number): V => { const a = u * Math.PI * 2; return [16 * Math.pow(Math.sin(a), 3) / 17, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 17]; };
  for (const side of [-1, 1]) for (let i = 0; i < n; i++) {
    if (i / n > grow) continue;
    const u = i / n;
    // corona: de abajo (u=0) a arriba casi cerrando
    const a = Math.PI / 2 + side * (0.25 + u * 2.6);
    const pw: V = [Math.cos(a), Math.sin(a)];
    const hu = side < 0 ? 0.5 + u * 0.5 : 0.5 - u * 0.5;
    const ph = heart(hu), p: V = [pw[0] + (ph[0] - pw[0]) * t, pw[1] + (ph[1] - pw[1]) * t];
    const tang = (Math.atan2(p[1], p[0]) * 180) / Math.PI + 90 * side;
    for (const o of [-1, 1]) {
      leaves.push(<ellipse key={`${side}${i}${o}`} cx={x + p[0] * r} cy={y + p[1] * r} rx={r * 0.16} ry={r * 0.055} fill={color} transform={`rotate(${tang + o * 35 * side} ${x + p[0] * r} ${y + p[1] * r}) translate(${o * r * 0.1},0)`} />);
    }
  }
  return <g>{leaves}</g>;
};
export const heartPath = (cx: number, cy: number, s: number) => {
  const pts: V[] = [];
  for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2; pts.push([cx + (16 * Math.pow(Math.sin(a), 3) / 17) * s, cy - ((13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 17) * s]); }
  return poly(pts);
};
/** iconos de app simplificados en un círculo */
export const Icon: React.FC<{ kind: "bell" | "heart" | "play" | "chat" | "plus"; x: number; y: number; r: number; bg?: string; fg?: string }> = ({ kind, x, y, r, bg = K.terra, fg = K.cream }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={bg} stroke={K.ink} strokeWidth={r * 0.08} />
    {kind === "heart" ? <path d={heartPath(x, y + r * 0.05, r * 0.55)} fill={fg} /> : null}
    {kind === "play" ? <path d={poly([[x - r * 0.3, y - r * 0.42], [x + r * 0.45, y], [x - r * 0.3, y + r * 0.42]])} fill={fg} /> : null}
    {kind === "bell" ? <g fill={fg}><path d={smooth([[x - r * 0.42, y + r * 0.3], [x - r * 0.32, y - r * 0.2], [x, y - r * 0.5], [x + r * 0.32, y - r * 0.2], [x + r * 0.42, y + r * 0.3]])} /><circle cx={x} cy={y + r * 0.42} r={r * 0.12} /></g> : null}
    {kind === "chat" ? <g fill={fg}><rect x={x - r * 0.5} y={y - r * 0.38} width={r} height={r * 0.62} rx={r * 0.18} /><path d={poly([[x - r * 0.2, y + r * 0.2], [x - r * 0.35, y + r * 0.5], [x + r * 0.05, y + r * 0.22]])} /></g> : null}
    {kind === "plus" ? <path d={`M${x - r * 0.4},${y}H${x + r * 0.4}M${x},${y - r * 0.4}V${y + r * 0.4}`} stroke={fg} strokeWidth={r * 0.16} /> : null}
  </g>
);
export const Badge: React.FC<{ x: number; y: number; r: number; n: string }> = ({ x, y, r, n }) => (
  <g>
    <rect x={x - r * Math.max(1, n.length * 0.55)} y={y - r} width={2 * r * Math.max(1, n.length * 0.55)} height={2 * r} rx={r} fill={K.cream} stroke={K.ink} strokeWidth={r * 0.12} />
    <text x={x} y={y + r * 0.38} fontSize={r * 1.15} fontFamily="DejaVu Sans" fontWeight={700} fill={K.terraD} textAnchor="middle">{n}</text>
  </g>
);

/** borde de roca irregular: polígono de x0..x1 con base en y y picos hacia dentro (dir = -1 hacia arriba) */
export const rockEdge = (x0: number, x1: number, y: number, depth: number, d: -1 | 1, seed: number, step = 60): V[] => {
  const pts: V[] = [];
  for (let x = x0, i = 0; x <= x1 + step; x += step, i++) pts.push([Math.min(x, x1), y + d * depth * (0.35 + 0.65 * rnd(seed + i))]);
  return pts;
};
export const Rocks: React.FC<{ pts: V[]; close: V[]; fill?: string; line?: string; lw?: number }> = ({ pts, close, fill = K.inkL, line = K.terraD, lw = 3 }) => (
  <g>
    <path d={smooth([...pts, ...close], true, 0.6)} fill={fill} />
    <path d={smooth(pts, false, 0.6)} fill="none" stroke={line} strokeWidth={lw} />
  </g>
);

/** pared iluminada por el fuego: gradiente terracota desde (cx, cy) */
export const LitWall: React.FC<{ id: string; x: number; y: number; w: number; h: number; cx: number; cy: number; r: number; k?: number; col?: string; path?: string }> = ({ id, x, y, w, h, cx, cy, r, k = 1, col = K.terra, path }) => (
  <g>
    <defs>
      <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={hexMix(col, K.ochre, 0.3)} stopOpacity={0.95 * k} />
        <stop offset="55%" stopColor={col} stopOpacity={0.7 * k} />
        <stop offset="100%" stopColor={K.terraDD} stopOpacity={0} />
      </radialGradient>
    </defs>
    {path ? <path d={path} fill={`url(#${id})`} /> : <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />}
  </g>
);

export { POSE };
