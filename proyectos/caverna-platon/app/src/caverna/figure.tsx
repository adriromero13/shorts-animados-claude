// Figura humana de perfil al estilo de las figuras rojas: miembros terracota con línea negra, cabeza de perfil
// con ojo almendrado frontal, pelo negro con cinta crema. Unidades de figura: de pie mide ~200 (cadera en 0,0).
import React from "react";
import { K, V, seg, smooth, add, dir, hexMix, poly } from "./greek";

export type Pose = {
  lean?: number; head?: number;
  /** [lejano, cercano]: hombro (respecto al torso), codo (flexión), cadera, rodilla (negativa = dobla hacia atrás) */
  sh?: [number, number]; el?: [number, number]; hip?: [number, number]; kn?: [number, number];
};
export type Look = {
  hair?: "long" | "short" | "bald"; beard?: boolean; band?: boolean;
  dress?: "loin" | "chiton" | "modern" | "none"; expr?: "neutral" | "laugh" | "pain" | "closed" | "shout" | "sad";
  /** silueta de sombra: todo de un color, sin líneas */
  shadow?: string; skin?: string; far?: string; lw?: number; collar?: boolean; eyeOpen?: number;
};

const T = { torso: 62, sh: 54, r: 17, thigh: 48, shin: 46, ua: 34, fa: 32 };

export const mixPose = (a: Pose, b: Pose, t: number): Pose => {
  const L = (x = 0, y = 0) => x + (y - x) * t, P = (x: [number, number] = [0, 0], y: [number, number] = [0, 0]): [number, number] => [L(x[0], y[0]), L(x[1], y[1])];
  return { lean: L(a.lean, b.lean), head: L(a.head, b.head), sh: P(a.sh, b.sh), el: P(a.el, b.el), hip: P(a.hip, b.hip), kn: P(a.kn, b.kn) };
};
export const POSE = {
  stand: { lean: 0, head: 0, sh: [8, -6], el: [10, 12], hip: [-3, 3], kn: [0, 0] } as Pose,
  seat: { lean: 6, head: 0, sh: [28, 34], el: [52, 46], hip: [122, 128], kn: [-108, -112] } as Pose,
  point: { lean: 8, head: -8, sh: [30, 105], el: [52, 8], hip: [122, 128], kn: [-108, -112] } as Pose,
  cheer: { lean: 0, head: -14, sh: [160, 150], el: [20, 30], hip: [122, 128], kn: [-108, -112] } as Pose,
  shield: { lean: -12, head: -6, sh: [20, 150], el: [10, 95], hip: [-12, 10], kn: [-4, -14] } as Pose,
  kneel: { lean: 25, head: 30, sh: [40, 60], el: [10, 20], hip: [90, 85], kn: [-90, -95] } as Pose,
  fallen: { lean: 70, head: -40, sh: [60, 80], el: [10, 10], hip: [60, 40], kn: [-60, -80] } as Pose,
};
/** ciclo de paso: fase en radianes, amplitud */
export const walk = (ph: number, amp = 1, lean = 4): Pose => {
  const s = Math.sin(ph), c = Math.cos(ph);
  return {
    lean, head: 0, sh: [-18 * s * amp + 6, 18 * s * amp + 6], el: [18 + 8 * c, 18 - 8 * c],
    hip: [24 * s * amp, -24 * s * amp], kn: [-Math.max(0, 45 * Math.sin(ph + 1.2)) * amp - 4, -Math.max(0, 45 * Math.sin(ph + 1.2 + Math.PI)) * amp - 4],
  };
};

const HEAD: V[] = [[-0.55, 0.95], [-0.92, 0.45], [-1.0, -0.1], [-0.8, -0.65], [-0.3, -0.98], [0.3, -0.98], [0.72, -0.68], [0.86, -0.32], [0.9, -0.14], [1.2, 0.3], [1.0, 0.36], [1.02, 0.48], [0.94, 0.54], [0.99, 0.62], [0.9, 0.72], [0.93, 0.86], [0.7, 1.0], [0.3, 0.98], [0.0, 0.9]];
const HAIR_LONG: V[] = [[0.8, -0.58], [0.5, -0.98], [-0.1, -1.12], [-0.75, -0.92], [-1.1, -0.3], [-1.06, 0.45], [-0.85, 1.05], [-0.55, 1.16], [-0.5, 0.8], [-0.45, 0.3], [-0.3, -0.3], [0.1, -0.56], [0.55, -0.56]];
const HAIR_SHORT: V[] = [[0.82, -0.5], [0.52, -1.0], [-0.2, -1.12], [-0.88, -0.78], [-1.06, -0.1], [-0.88, 0.42], [-0.46, 0.36], [-0.3, -0.12], [0.1, -0.42], [0.5, -0.44]];
const BEARD: V[] = [[-0.25, 0.3], [0.1, 0.62], [0.55, 0.74], [0.88, 0.76], [0.95, 0.95], [0.78, 1.22], [0.3, 1.22], [-0.25, 0.95]];

const Head: React.FC<{ c: V; ang: number; look: Look; sw: number; skin: string }> = ({ c, ang, look, sw, skin }) => {
  const r = T.r, s = sw / r, ink = K.ink, e = look.expr ?? "neutral";
  if (look.shadow) {
    const hair = look.hair === "long" ? HAIR_LONG : look.hair === "short" ? HAIR_SHORT : null;
    return (
      <g transform={`translate(${c[0]},${c[1]}) rotate(${ang}) scale(${r})`} fill={look.shadow}>
        <path d={smooth(HEAD)} />
        {hair ? <path d={smooth(hair)} /> : null}
        {look.beard ? <path d={smooth(BEARD)} /> : null}
      </g>
    );
  }
  const eyeOpen = look.eyeOpen ?? (e === "laugh" || e === "closed" || e === "pain" ? 0 : 1);
  return (
    <g transform={`translate(${c[0]},${c[1]}) rotate(${ang}) scale(${r})`} strokeLinecap="round" strokeLinejoin="round">
      <path d={smooth(HEAD)} fill={skin} stroke={ink} strokeWidth={s} />
      {/* oreja */}
      <path d="M0.02,-0.08 C-0.2,-0.12 -0.24,0.26 0.0,0.26" fill="none" stroke={ink} strokeWidth={s * 0.9} />
      {/* ojo almendrado (de frente, como en la cerámica) */}
      {eyeOpen > 0.5 ? (
        <g>
          <path d="M0.42,-0.1 Q0.58,-0.24 0.74,-0.08 Q0.58,0.0 0.42,-0.1Z" fill={K.cream} stroke={ink} strokeWidth={s * 0.9} />
          <circle cx={0.6} cy={-0.1} r={0.065} fill={ink} />
        </g>
      ) : (
        <path d={e === "pain" ? "M0.42,-0.14 L0.74,-0.06 M0.42,-0.04 L0.72,-0.1" : "M0.42,-0.06 Q0.58,-0.18 0.74,-0.06"} fill="none" stroke={ink} strokeWidth={s} />
      )}
      <path d={e === "sad" ? "M0.4,-0.34 Q0.6,-0.32 0.8,-0.22" : e === "pain" || e === "shout" ? "M0.4,-0.24 Q0.6,-0.32 0.8,-0.36" : "M0.38,-0.28 Q0.58,-0.4 0.8,-0.26"} fill="none" stroke={ink} strokeWidth={s} />
      {/* boca */}
      {e === "laugh" || e === "shout" ? <path d="M1.0,0.47 L0.72,0.5 L0.86,0.74 L0.97,0.7Z" fill={ink} /> : e === "pain" ? <path d="M0.98,0.52 L0.82,0.54 L0.9,0.64Z" fill={ink} /> : <path d="M0.98,0.55 L0.84,0.56" stroke={ink} strokeWidth={s * 0.8} />}
      {look.beard ? <path d={smooth(BEARD)} fill={ink} /> : null}
      {look.hair === "long" ? <path d={smooth(HAIR_LONG)} fill={ink} /> : look.hair === "short" ? <path d={smooth(HAIR_SHORT)} fill={ink} /> : null}
      {look.band && look.hair === "long" ? <path d="M0.64,-0.7 Q-0.15,-1.02 -0.98,-0.22" fill="none" stroke={K.cream} strokeWidth={0.09} /> : null}
      {look.hair === "long" ? [[-0.6, -0.55], [-0.85, -0.1], [-0.72, 0.4], [-0.3, -0.75]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={0.07} fill={K.terraDD} />) : null}
    </g>
  );
};

export const Figure: React.FC<{ x: number; y: number; s?: number; face?: 1 | -1; flip?: number; pose: Pose; look?: Look; extra?: (j: Joints) => React.ReactNode; opacity?: number }> = ({ x, y, s = 1, face = 1, flip, pose, look = {}, extra, opacity }) => {
  const j = joints(pose);
  const lw = look.lw ?? 2.4, ink = K.ink;
  const sh = look.shadow;
  const skin = sh ?? look.skin ?? K.terra, far = sh ?? look.far ?? hexMix(skin, K.ink, 0.28);
  const stroke = sh ? "none" : ink, sw = sh ? 0 : lw;
  const P = (d: string, fill: string, k = 1) => <path d={d} fill={fill} stroke={stroke} strokeWidth={sw * k} strokeLinejoin="round" />;
  const L = (d: string, k = 0.8) => (sh ? null : <path d={d} fill="none" stroke={ink} strokeWidth={lw * k} strokeLinecap="round" />);
  const dress = look.dress ?? "loin";
  const U = (ds: string[], fill: string) => (
    <g>
      {sw ? ds.map((d, k) => <path key={"s" + k} d={d} fill={stroke} stroke={stroke} strokeWidth={sw * 2} strokeLinejoin="round" />) : null}
      {ds.map((d, k) => <path key={"f" + k} d={d} fill={fill} />)}
    </g>
  );
  const arm = (i: 0 | 1, col: string) => (
    <g>
      {U([seg(j.S, j.E[i], 14, 11), seg(j.E[i], j.Hd[i], 11, 8), `M${j.Hd[i][0]},${j.Hd[i][1]}m-6.5,0a6.5,6.5 0 1,0 13,0a6.5,6.5 0 1,0 -13,0`], col)}
      {dress === "modern" ? L(cuff(j.E[i], j.Hd[i], 0.78, 11)) : null}
    </g>
  );
  const leg = (i: 0 | 1, col: string) => (
    <g>
      {U([seg(j.H, j.K[i], 21, 14), seg(j.K[i], j.A[i], 14, 8), seg(j.A[i], j.F[i], 9, 6)], col)}
      {dress === "modern" ? L(cuff(j.K[i], j.A[i], 0.9, 14)) : L(`M${j.K[i][0] - 2},${j.K[i][1] - 3} q4,3 1,7`, 0.55)}
    </g>
  );
  // torso en coordenadas locales (a = adelante, b = hacia arriba)
  const toW = (a: number, b: number): V => [j.f[0] * a + j.up[0] * b, j.f[1] * a + j.up[1] * b];
  const torso: V[] = ([[-14, 0], [12, 0], [13, 14], [11, 26], [19, 44], [12, 58], [-4, 63], [-15, 57], [-14, 36], [-11, 18]] as V[]).map(([a, b]) => toW(a, b));
  const skirtW = 28, skirtL = 0.36;
  const skirt = (i: 0 | 1) => seg(j.H, add(j.H, [(j.K[i][0] - j.H[0]) * skirtL, (j.K[i][1] - j.H[1]) * skirtL]), skirtW, skirtW * 0.9);
  const tf = `translate(${x},${y}) scale(${s * face * (flip ?? 1)},${s})`;
  return (
    <g transform={tf} opacity={opacity}>
      {arm(0, far)}
      {leg(0, far)}
      {leg(1, skin)}
      {dress === "loin" ? (
        <g>
          {P(skirt(0), skin)}
          {P(skirt(1), skin)}
        </g>
      ) : null}
      {dress === "chiton" ? (() => {
        const kf = (j.K[1][0] - j.H[0]) * j.f[0] + (j.K[1][1] - j.H[1]) * j.f[1] >= (j.K[0][0] - j.H[0]) * j.f[0] + (j.K[0][1] - j.H[1]) * j.f[1] ? 1 : 0;
        const KF = j.K[kf], KB = j.K[1 - kf];
        const hem: V[] = [add(add(KF, j.f, 12), [0, 8]), add(add(KB, j.f, -12), [0, 8])];
        const pts: V[] = [toW(-15, 14), toW(13, 14), hem[0], lerpV(hem[0], hem[1], 0.5), hem[1]];
        return (
          <g>
            {P(poly(pts), skin)}
            {[0.25, 0.5, 0.75].map((k) => { const a = lerpV(toW(-15, 14), toW(13, 14), k), b = lerpV(hem[1], hem[0], k); return <React.Fragment key={k}>{L(`M${a[0]},${a[1]}L${b[0]},${b[1]}`, 0.5)}</React.Fragment>; })}
            {L(`M${hem[0][0]},${hem[0][1] - 5}L${hem[1][0]},${hem[1][1] - 5}`, 0.5)}
          </g>
        );
      })() : null}
      {dress === "modern" ? P(seg(j.H, add(j.H, [(j.K[1][0] - j.H[0]) * 0.35, (j.K[1][1] - j.H[1]) * 0.35]), 26, 22), skin) : null}
      {P(smooth(torso), skin)}
      {!sh && dress === "loin" ? (
        <g>
          {L(`M${toW(2, 46)[0]},${toW(2, 46)[1]} Q${toW(12, 40)[0]},${toW(12, 40)[1]} ${toW(15, 46)[0]},${toW(15, 46)[1]}`, 0.6)}
          {L(`M${toW(10, 30)[0]},${toW(10, 30)[1]} L${toW(10, 12)[0]},${toW(10, 12)[1]}`, 0.5)}
        </g>
      ) : null}
      {!sh && dress === "chiton" ? [0, 1, 2].map((k) => <React.Fragment key={k}>{L(`M${toW(-6 + k * 7, 56)[0]},${toW(-6 + k * 7, 56)[1]} Q${toW(-4 + k * 7, 30)[0]},${toW(-4 + k * 7, 30)[1]} ${toW(-7 + k * 8, 4)[0]},${toW(-7 + k * 8, 4)[1]}`, 0.5)}</React.Fragment>) : null}
      {!sh && dress === "modern" ? (
        <g>
          {L(`M${toW(-12, 56)[0]},${toW(-12, 56)[1]} Q${toW(-20, 66)[0]},${toW(-20, 66)[1]} ${toW(-8, 66)[0]},${toW(-8, 66)[1]}`, 0.8)}
          {L(`M${toW(-14, 8)[0]},${toW(-14, 8)[1]} L${toW(13, 8)[0]},${toW(13, 8)[1]}`, 0.7)}
          {L(`M${toW(4, 26)[0]},${toW(4, 26)[1]} L${toW(14, 26)[0]},${toW(14, 26)[1]}`, 0.6)}
        </g>
      ) : null}
      {P(seg(add(j.N, j.up, -6), add(j.Hc, j.up, -6), 11, 10), skin)}
      {look.collar ? <path d={seg(add(j.N, j.f, -9), add(j.N, j.f, 9), 6, 6)} fill={K.cream} stroke={stroke} strokeWidth={sw * 0.6} transform="" /> : null}
      <Head c={j.Hc} ang={j.headAng} look={look} sw={lw} skin={skin} />
      {arm(1, skin)}
      {extra ? extra(j) : null}
    </g>
  );
};

const lerpV = (a: V, b: V, t: number): V => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const cuff = (a: V, b: V, t: number, w: number) => {
  const p = lerpV(a, b, t), dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, n: V = [-dy / L, dx / L];
  return `M${p[0] + n[0] * w * 0.5},${p[1] + n[1] * w * 0.5}L${p[0] - n[0] * w * 0.5},${p[1] - n[1] * w * 0.5}`;
};

export type Joints = ReturnType<typeof joints>;
export const joints = (p: Pose) => {
  const lean = p.lean ?? 0, sh = p.sh ?? [0, 0], el = p.el ?? [0, 0], hip = p.hip ?? [0, 0], kn = p.kn ?? [0, 0];
  const up: V = [Math.sin((lean * Math.PI) / 180), -Math.cos((lean * Math.PI) / 180)], f: V = [-up[1], up[0]];
  const H: V = [0, 0], N = add(H, up, T.torso), S = add(H, up, T.sh);
  const headAng = lean + (p.head ?? 0);
  const Hc = add(N, [Math.sin((headAng * Math.PI) / 180), -Math.cos((headAng * Math.PI) / 180)], T.r + 5);
  const E = [0, 1].map((i) => add(S, dir(lean + sh[i]), T.ua)) as [V, V];
  const Hd = [0, 1].map((i) => add(E[i], dir(lean + sh[i] + el[i]), T.fa)) as [V, V];
  const Kn = [0, 1].map((i) => add(H, dir(hip[i]), T.thigh)) as [V, V];
  const A = [0, 1].map((i) => add(Kn[i], dir(hip[i] + kn[i]), T.shin)) as [V, V];
  const F = [0, 1].map((i) => { const a = hip[i] + kn[i], r = (a * Math.PI) / 180; return add(A[i], [Math.cos(r), -Math.sin(r)], 15); }) as [V, V];
  return { up, f, H, N, S, Hc, headAng, E, Hd, K: Kn, A, F };
};
/** altura del suelo bajo la cadera para una pose (el pie más bajo) */
export const footY = (p: Pose) => { const j = joints(p); return Math.max(j.A[0][1], j.A[1][1], j.F[0][1], j.F[1][1]) + 4; };
