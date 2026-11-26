// B-rolls 1–7: el mito dentro de la cueva.
import React from "react";
import { useCurrentFrame } from "remotion";
import { Plate, K, V, W, H, ease, ramp, wob, rnd, smooth, poly, seg, lerp, clamp, hexMix, add, xfade } from "./greek";
import { Figure, Pose, Look, POSE, joints, mixPose, footY, walk } from "./figure";
import { Fire, Chain, horse, bull, bird, deer, amphora, owl, ShadowShape, ShadowDefs, Figurine, Phone, Laurel, LitWall, Rocks, rockEdge } from "./props";

export const wp = (x: number, y: number, s: number, face: number, v: V): V => [x + v[0] * s * face, y + v[1] * s];
const LOOKS: Look[] = [
  { hair: "long", beard: true, dress: "loin", collar: true },
  { hair: "long", dress: "loin", collar: true },
  { hair: "short", beard: true, dress: "loin", collar: true },
  { hair: "long", dress: "loin", collar: true, skin: K.terraL },
  { hair: "short", dress: "loin", collar: true },
  { hair: "long", beard: true, dress: "loin", collar: true, skin: K.terraL },
];
export const prisonerLook = (i: number, extra: Look = {}): Look => ({ ...LOOKS[i % LOOKS.length], ...extra });

/** fila de prisioneros sentados en un banco de piedra, encadenados por el cuello y los tobillos */
export const Prisoners: React.FC<{ xs: number[]; gy: number; s: number; pose: (i: number) => Pose; look?: (i: number) => Look; face?: 1 | -1; chains?: boolean; bench?: boolean; dy?: (i: number) => number }> = ({ xs, gy, s, pose, look = (i) => prisonerLook(i), face = 1, chains = true, bench = true, dy = () => 0 }) => {
  const hy = gy - 18 * s;
  const js = xs.map((_, i) => joints(pose(i)));
  const lo = Math.min(...xs), hi = Math.max(...xs);
  return (
    <g>
      {bench ? <rect x={Math.min(lo - 40 * s * face, lo + 40 * s * face)} y={hy + 3 * s} width={hi - lo + 80 * s} height={15 * s} rx={5 * s} fill={K.terraDD} stroke={K.ink} strokeWidth={2.4 * s} /> : null}
      {xs.map((x, i) => <Figure key={i} x={x} y={hy + dy(i)} s={s} face={face} pose={pose(i)} look={look(i)} />)}
      {chains ? xs.slice(1).map((x, i) => (
        <React.Fragment key={i}>
          <Chain a={wp(xs[i], hy + dy(i), s, face, js[i].N)} b={wp(x, hy + dy(i + 1), s, face, js[i + 1].N)} sag={26 * s} link={8 * s} w={1.4 * s} />
          <Chain a={wp(xs[i], hy + dy(i), s, face, js[i].A[1])} b={wp(x, hy + dy(i + 1), s, face, js[i + 1].A[1])} sag={4 * s} link={8 * s} w={1.4 * s} />
        </React.Fragment>
      )) : null}
    </g>
  );
};

/** suelo de cueva: banda oscura con borde terracota */
const Floor: React.FC<{ y: number; x0?: number; x1?: number; seed?: number }> = ({ y, x0 = -200, x1 = W + 200, seed = 1 }) => (
  <Rocks pts={rockEdge(x0, x1, y, 14, -1, seed, 90)} close={[[x1, H + 50], [x0, H + 50]]} fill={K.inkL} line={K.terraDD} />
);
const Stalactites: React.FC<{ x0: number; x1: number; y: number; depth: number; seed: number; fill?: string }> = ({ x0, x1, y, depth, seed, fill = "#120c0b" }) => {
  const pts: V[] = [];
  for (let x = x0, i = 0; x <= x1; x += 70, i++) { const d = rnd(seed + i); pts.push([x, y + depth * (d > 0.7 ? 1 : 0.25 + 0.3 * d)]); pts.push([x + 35, y + depth * 0.15]); }
  return <Rocks pts={pts} close={[[x1, -50], [x0, -50]]} fill={fill} line={K.terraDD} lw={2} />;
};

/** sombras que desfilan por la pared (caballo, hombre con ánfora, toro, pájaro) */
const Parade: React.FC<{ f: number; x0: number; x1: number; base: number; s: number; speed?: number; items?: number }> = ({ f, x0, x1, base, s, speed = 2.2, items = 4 }) => {
  const span = x1 - x0 + 500 * s;
  const kinds = [0, 1, 2, 3].slice(0, items);
  return (
    <g>
      {kinds.map((k) => {
        const x = x0 - 250 * s + ((f * speed + k * (span / items)) % span);
        if (k === 0) return <ShadowShape key={k} d={horse(f * 0.22)} x={x} y={base - 40 * s} s={s} />;
        if (k === 1) return (
          <g key={k}>
            <Figure x={x} y={base - 95 * s} s={s * 0.95} pose={walk(f * 0.22, 0.8)} look={{ hair: "long", shadow: K.ink }} />
            <ShadowShape d={amphora()} x={x + 30 * s} y={base - 175 * s} s={s * 0.55} />
          </g>
        );
        if (k === 2) return <ShadowShape key={k} d={bull(f * 0.2)} x={x} y={base - 30 * s} s={s * 0.95} />;
        return <ShadowShape key={k} d={bird(f * 0.5)} x={x} y={base - 260 * s + Math.sin(f * 0.08) * 20} s={s * 0.9} />;
      })}
    </g>
  );
};

// ---------------- 1. Prisioneros frente al muro ----------------
export const S01: React.FC = () => {
  const f = useCurrentFrame();
  const z = 1 + 0.08 * ease(f, 0, 240), fl = 0.88 + 0.12 * wob(f * 1.5, 2);
  const wallEdge: V[] = Array.from({ length: 14 }, (_, i) => [1140 + rnd(i + 3) * 70, -40 + i * 90] as V);
  return (
    <Plate>
      <ShadowDefs blur={3.5} />
      <g transform={`translate(${1250 * (1 - z)},${560 * (1 - z)}) scale(${z})`}>
        <defs><radialGradient id="lf" cx="0" cy="300" r="900" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor={K.terra} stopOpacity={0.22 * fl} /><stop offset="100%" stopColor={K.terra} stopOpacity={0} /></radialGradient></defs>
        <rect x={-100} y={-100} width={2200} height={1300} fill="url(#lf)" />
        <path id="pared" d={smooth([...wallEdge, [2100, 1200], [2100, -60]], true, 0.5)} fill="#2a1a14" />
        <LitWall id="w1" x={0} y={0} w={0} h={0} cx={1560} cy={480} r={700} k={fl} path={smooth([...wallEdge, [2100, 1200], [2100, -60]], true, 0.5)} />
        <g clipPath="url(#cw1)">
          <defs><clipPath id="cw1"><path d={smooth([...wallEdge, [2100, 1200], [2100, -60]], true, 0.5)} /></clipPath></defs>
          <Parade f={f} x0={1150} x1={1960} base={860} s={2.1} speed={2.6} items={3} />
          {[1260, 1420, 1580, 1740].map((x, i) => <ShadowShape key={i} d={[smooth([[x - 40, 900], [x - 36, 840], [x - 22, 820], [x - 18, 780], [x, 760], [x + 18, 780], [x + 22, 820], [x + 36, 840], [x + 40, 900]])]} x={0} y={Math.sin(f * 0.05 + i) * 2} s={1} opacity={0.85} />)}
        </g>
        <Floor y={890} seed={4} />
        <Prisoners xs={[170, 370, 570, 770, 970]} gy={905} s={2.0} pose={(i) => ({ ...POSE.seat, head: -8 + 3 * Math.sin(f * 0.03 + i) })} />
      </g>
      <g transform={`translate(${-40 * ease(f, 0, 240)},0)`}>
        <Stalactites x0={-100} x1={2100} y={34} depth={150} seed={9} />
      </g>
    </Plate>
  );
};

// ---------------- 2. El muro se convierte en un móvil ----------------
const SHAPE_N = 96;
const rockShape = (cx: number, cy: number): V[] => Array.from({ length: SHAPE_N }, (_, i) => {
  const a = (i / SHAPE_N) * Math.PI * 2, r = 1 + 0.05 * Math.sin(a * 5 + 1) + 0.04 * Math.sin(a * 9 + 2) + 0.03 * Math.sin(a * 13);
  return [cx + Math.cos(a) * 640 * r, cy + Math.sin(a) * 360 * r] as V;
});
const phoneShape = (cx: number, cy: number, w: number, h: number): V[] => Array.from({ length: SHAPE_N }, (_, i) => {
  const a = (i / SHAPE_N) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), n = 7;
  const r = Math.pow(Math.pow(Math.abs(c / (w / 2)), n) + Math.pow(Math.abs(s / (h / 2)), n), -1 / n);
  return [cx + c * r, cy + s * r] as V;
});
export const S02: React.FC = () => {
  const f = useCurrentFrame();
  const t = ease(f, 55, 175), fl = 0.88 + 0.12 * wob(f * 1.5, 1);
  const A = rockShape(960, 500), B = phoneShape(960, 520, 420, 840);
  const shp = A.map((p, i) => [lerp(p[0], B[i][0], t), lerp(p[1], B[i][1], t)] as V);
  const d = smooth(shp, true, 0.8), dOut = smooth(shp.map(([x, y]) => [960 + (x - 960) * (1 + 0.05 * t), 520 + (y - 520) * (1 + 0.03 * t)] as V), true, 0.8);
  const feed = ramp(f, 110, 170);
  return (
    <Plate>
      <ShadowDefs blur={3} />
      <defs>
        <clipPath id="c2"><path d={d} /></clipPath>
        <radialGradient id="scr" cx="960" cy="520" r="700" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor={K.cream} /><stop offset="100%" stopColor={K.creamD} /></radialGradient>
        <radialGradient id="pglow" cx="960" cy="520" r="900" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor={K.cream} stopOpacity={0.35} /><stop offset="100%" stopColor={K.cream} stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#pglow)" opacity={t} />
      <path d={dOut} fill={K.ink} stroke={K.creamD} strokeWidth={4} opacity={ramp(t, 0.55, 0.9) * (1 - ramp(t, 0.85, 1))} />
      <rect x={960 - 232} y={520 - 444} width={464} height={888} rx={62} fill={K.ink} stroke={K.creamD} strokeWidth={4} opacity={ramp(t, 0.85, 1)} />
      <path d={d} fill="#2a1a14" />
      <LitWall id="w2" x={0} y={0} w={0} h={0} cx={960} cy={480} r={760} k={fl * (1 - t)} path={d} />
      <path d={d} fill="url(#scr)" opacity={t} />
      <rect x={960 - 210} y={520 - 420} width={420} height={840} rx={46} fill="url(#scr)" stroke={K.ink} strokeWidth={2} opacity={ramp(t, 0.8, 1)} />
      <g clipPath="url(#c2)">
        <g opacity={1 - feed}>
          <Parade f={f + 60} x0={300} x1={1620} base={820} s={2.0} speed={3} items={4} />
        </g>
        <g opacity={feed}>
          {[0, 1, 2, 3, 4, 5].map((k) => {
            const y = 1300 + k * 300 - ((f - 100) * 4.2) % 1800 - 300;
            const kinds = [horse(f * 0.2), bird(f * 0.4), bull(f * 0.2), deer(f * 0.2), amphora(), owl()];
            return (
              <g key={k}>
                <rect x={790} y={y - 250} width={340} height={270} rx={18} fill={K.creamD} opacity={0.55} />
                <ShadowShape d={kinds[k]} x={960} y={y - (k === 1 ? 110 : 30)} s={k === 4 || k === 5 ? 1.1 : 1.0} blur={1.5} />
              </g>
            );
          })}
        </g>
      </g>
      <rect x={960 - 50} y={520 - 420 + 16} width={100} height={12} rx={6} fill={K.ink} opacity={ramp(t, 0.75, 1)} />
      <Figure x={260} y={1230} s={5.2} pose={{ lean: 4, head: -18, sh: [10, 20], el: [30, 40], hip: [0, 0], kn: [0, 0] }} look={prisonerLook(0, { skin: hexMix(K.terra, K.terraL, t) })} />
      <Figure x={1700} y={1260} s={4.6} face={-1} pose={{ lean: 6, head: -14, sh: [10, 20], el: [30, 40], hip: [0, 0], kn: [0, 0] }} look={prisonerLook(1, { skin: hexMix(K.terra, K.terraL, t) })} />
    </Plate>
  );
};

// ---------------- 3. Descenso a la cueva + cadenas ----------------
export const S03: React.FC = () => {
  const f = useCurrentFrame();
  const cy = ease(f, 0, 205, (x) => x * x * (3 - 2 * x)) * 2350;
  const torches = [300, 900, 1500, 2100, 2700].map((y, i) => ({ y, x: i % 2 ? 1500 : 420, side: i % 2 ? 1 : -1 }));
  const wallL = Array.from({ length: 40 }, (_, i) => [330 + rnd(i) * 120 + Math.sin(i * 0.6) * 60, -200 + i * 100] as V);
  const wallR = Array.from({ length: 40 }, (_, i) => [1590 - rnd(i + 50) * 120 - Math.sin(i * 0.5) * 60, -200 + i * 100] as V);
  const A = xfade(f, 0, 205, 18), B = clamp((f - 190) / 18);
  // tramo B: primer plano del collar y la cadena
  const tug = Math.max(0, Math.sin(((f - 215) / 60) * Math.PI)) * (f > 215 && f < 275 ? 1 : 0);
  const p: Pose = { ...POSE.seat, head: -6 - 22 * tug + Math.sin(f * 0.9) * 2 * tug, lean: 6 - 8 * tug, sh: [20, 26], el: [50, 52] };
  const s = 7, hx = 640, hy = 1270;
  const j = joints(p), neck = wp(hx, hy, s, 1, j.N);
  return (
    <Plate>
      <ShadowDefs />
      <g opacity={A}>
        <g transform={`translate(0,${-cy * 0.55})`}>
          {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M-50,${i * 160 + 40} Q960,${i * 160 + 40 + (rnd(i) - 0.5) * 120} 1970,${i * 160 + 60}`} stroke={K.terraDD} strokeWidth={3} fill="none" opacity={0.5} />)}
        </g>
        <g transform={`translate(0,${-cy})`}>
          <rect x={-100} y={2650} width={2200} height={600} fill="#24160f" />
          <LitWall id="w3" x={-100} y={2500} w={2200} h={800} cx={1250} cy={2780} r={600} k={0.8} />
          <Parade f={f} x0={1000} x1={1500} base={2860} s={1.0} speed={2} items={2} />
          <Floor y={2880} seed={2} />
          <Prisoners xs={[560, 680, 800, 920]} gy={2890} s={1.0} pose={() => POSE.seat} />
          <Rocks pts={wallL} close={[[-200, 3800], [-200, -300]]} fill="#140d0b" line={K.terraD} lw={4} />
          <Rocks pts={wallR} close={[[2200, 3800], [2200, -300]]} fill="#140d0b" line={K.terraD} lw={4} />
          {torches.map((t, i) => (
            <g key={i}>
              <LitWall id={`tl${i}`} x={t.x - 400} y={t.y - 400} w={800} h={800} cx={t.x} cy={t.y - 40} r={330} k={0.55 + 0.1 * wob(f * 2, i)} />
              <path d={seg([t.x, t.y + 70], [t.x + 18 * t.side, t.y], 14, 10)} fill={K.terraDD} stroke={K.ink} strokeWidth={3} />
              <Fire x={t.x + 18 * t.side} y={t.y} s={0.32} f={f + i * 17} logs={false} glow={0.6} />
            </g>
          ))}
        </g>
        <g transform={`translate(0,${-cy * 1.5})`}>
          {[200, 1100, 1900, 2800, 3500].map((y, i) => (
            <path key={i} d={smooth([[i % 2 ? 2000 : -100, y - 160], [i % 2 ? 1720 : 180, y - 40], [i % 2 ? 1690 : 220, y + 90], [i % 2 ? 1780 : 120, y + 220], [i % 2 ? 2000 : -100, y + 300]])} fill="#0e0908" stroke={K.terraDD} strokeWidth={3} />
          ))}
        </g>
      </g>
      <g opacity={B}>
        <LitWall id="w3b" x={1100} y={0} w={900} h={1100} cx={1700} cy={420} r={700} k={0.9 + 0.1 * wob(f, 3)} />
        <Parade f={f} x0={1250} x1={1960} base={760} s={1.4} speed={2.4} items={2} />
        <Figure x={hx} y={hy} s={s} pose={p} look={prisonerLook(0, { collar: false, expr: tug > 0.3 ? "pain" : "neutral" })} extra={(jj) => (
          <g>
            {[jj.Hd[0], jj.Hd[1]].map((h, i) => <circle key={i} cx={h[0] - 2} cy={h[1] - 4} r={8.5} fill="none" stroke={K.cream} strokeWidth={3.4} />)}
            <path d={seg(add(jj.N, jj.f, -10), add(jj.N, jj.f, 10), 7, 7)} fill={K.cream} stroke={K.ink} strokeWidth={1} />
          </g>
        )} />
        <Chain a={neck} b={[1250, 1010]} sag={lerp(160, 8, tug)} link={34} w={6} />
        <circle cx={1250} cy={1010} r={28} fill="none" stroke={K.cream} strokeWidth={8} />
      </g>
    </Plate>
  );
};

// ---------------- 4. Corte lateral de la cueva ----------------
export const S04: React.FC = () => {
  const f = useCurrentFrame();
  const z = 1 + 0.04 * ease(f, 0, 330);
  const op = (a: number) => ease(f, a, a + 25);
  const fire: V = [400, 650];
  const carriers = [{ x: 610, d: horse(f * 0.15), s: 0.42, h: 0 }, { x: 690, d: amphora(), s: 0.5, h: 1 }];
  const wallX = 1790, ground = 880;
  const cave: V[] = [[150, 140], [270, 150], [330, 260], [420, 360], [700, 330], [1100, 300], [1500, 320], [1840, 380], [1860, 640], [1850, 900], [1500, 915], [900, 912], [300, 910], [240, 700], [260, 470], [190, 360], [90, 240], [60, 150]];
  return (
    <Plate>
      <ShadowDefs blur={2} />
      <g transform={`translate(${960 * (1 - z)},${540 * (1 - z)}) scale(${z})`}>
        <rect x={-50} y={0} width={2100} height={150} fill={K.cream} />
        <circle cx={120} cy={80} r={34} fill={K.ochre} />
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1={120} y1={80} x2={120 + Math.cos(i * 0.52 + f * 0.01) * 70} y2={80 + Math.sin(i * 0.52 + f * 0.01) * 70} stroke={K.ochre} strokeWidth={4} />)}
        <rect x={-50} y={140} width={2100} height={1000} fill={K.terraDD} />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-50,${190 + i * 110} Q600,${170 + i * 110 + rnd(i) * 60} 1100,${200 + i * 110} T2050,${190 + i * 110}`} stroke={K.terraD} strokeWidth={4} fill="none" opacity={0.6} />)}
        <path d={smooth(cave, true, 0.7)} fill={K.ink} stroke={K.terra} strokeWidth={4} />
        <defs><clipPath id="cave4"><path d={smooth(cave, true, 0.7)} /></clipPath></defs>
        <g clipPath="url(#cave4)">
          <g opacity={op(20)}><LitWall id="w4" x={0} y={0} w={2000} h={1100} cx={fire[0]} cy={fire[1]} r={1500} k={0.55} /></g>
          <g opacity={op(10)}>
            {[0, 1, 2].map((i) => <path key={i} d={seg([150 + i * 60, 300 + i * 70], [240 + i * 60, 360 + i * 70], 24, 24)} fill={K.terraD} opacity={0.5} />)}
          </g>
          <g opacity={op(200)}><LitWall id="w4b" x={1300} y={200} w={700} h={800} cx={wallX} cy={470} r={420} k={0.95} /></g>
          <g opacity={op(200)}>
            {carriers.map((c, i) => {
              const fy = 640 + Math.sin(f * 0.15 + i * 2) * 8, P: V = [c.x, fy - 60 * c.s];
              const k = (wallX - fire[0]) / (P[0] - fire[0]), Q: V = [wallX, fire[1] + (P[1] - fire[1]) * k], S = c.s * k * 0.42;
              return (
                <g key={i}>
                  <ShadowShape d={c.d} x={wallX - 70} y={Q[1] + 60 * S} s={S} opacity={0.9} />
                  {[[P[0], P[1] - 55 * c.s], [P[0], P[1] + 55 * c.s]].map((q, m) => <line key={m} x1={fire[0]} y1={fire[1]} x2={wallX} y2={fire[1] + (q[1] - fire[1]) * k} stroke={K.cream} strokeWidth={2} strokeDasharray="10 10" opacity={0.55} />)}
                </g>
              );
            })}
          </g>
          <g opacity={op(120)}>
            {carriers.map((c, i) => (
              <g key={i}>
                <Figurine d={c.d} x={c.x} y={640 + Math.sin(f * 0.15 + i * 2) * 8} s={c.s} stick={120} />
                <Figure x={c.x - 20} y={ground - 100 * 0.9} s={0.9} pose={{ ...POSE.stand, sh: [10, 150], el: [10, 10], hip: [8 * Math.sin(f * 0.15 + i * 2), -8 * Math.sin(f * 0.15 + i * 2)] }} look={{ hair: i ? "short" : "long", beard: !i, dress: "chiton" }} />
              </g>
            ))}
          </g>
          <g opacity={op(30)}>
            <path d={smooth([[230, 920], [240, 720], [300, 700], [520, 705], [560, 740], [570, 920]], true, 0.4)} fill={K.terraD} stroke={K.ink} strokeWidth={3} />
            <Fire x={fire[0]} y={706} s={0.5} f={f} />
          </g>
          <g opacity={op(80)}>
            <rect x={760} y={720} width={60} height={ground - 720 + 30} fill={K.terraD} stroke={K.ink} strokeWidth={3} />
            {[750, 790, 830, 870].map((y) => <line key={y} x1={760} y1={y} x2={820} y2={y} stroke={K.ink} strokeWidth={2} />)}
          </g>
          <g opacity={op(160)}>
            <Prisoners xs={[1080, 1240, 1400, 1560]} gy={ground + 5} s={1.0} pose={() => POSE.seat} />
          </g>
          <rect x={wallX} y={300} width={90} height={620} fill={K.terraD} opacity={0.35} />
        </g>
      </g>
    </Plate>
  );
};

// ---------------- 5. Porteadores con figuras (paneo hasta la pared) ----------------
export const S05: React.FC = () => {
  const f = useCurrentFrame();
  const cam = ease(f, 15, 345) * 1750, fl = 0.88 + 0.12 * wob(f * 1.5, 5);
  const props = [horse(f * 0.2), amphora(), bull(f * 0.2), bird(f * 0.5), deer(f * 0.2), owl()];
  const carrierX = (i: number) => -150 + i * 380 + f * 1.4;
  const wallTop = 740;
  return (
    <Plate>
      <ShadowDefs blur={4} />
      <g transform={`translate(${-cam * 0.5},0)`}>
        <LitWall id="w5a" x={-500} y={0} w={3000} h={1100} cx={350} cy={620} r={900} k={0.5 * fl} />
        <Fire x={350} y={760} s={1.15} f={f} />
      </g>
      <g transform={`translate(${-cam},0)`}>
        {/* pared del fondo con las sombras */}
        <path d={smooth([[2850, -40], [2800, 300], [2870, 700], [2830, 1100], [3800, 1100], [3800, -40]], true, 0.5)} fill="#2a1a14" />
        <LitWall id="w5b" x={2800} y={-40} w={1100} h={1200} cx={3250} cy={480} r={720} k={0.95 * fl} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const x = carrierX(i) + 950, sp = props[i];
          return x > 2750 && x < 3900 ? <ShadowShape key={i} d={sp} x={x} y={i === 3 ? 330 : 700} s={2.6} /> : null;
        })}
        {/* porteadores (solo se ve medio cuerpo sobre el muro) */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const x = carrierX(i), ph = f * 0.18 + i;
          const pose: Pose = { ...walk(ph, 0.7, 6), sh: [20, 165], el: [30, 5] };
          const j = joints(pose), hand = wp(x, 770, 2.3, 1, j.Hd[1]);
          return x < 2500 ? (
            <g key={i}>
              <Figure x={x} y={770 + Math.abs(Math.sin(ph)) * -6} s={2.3} pose={pose} look={{ hair: i % 2 ? "short" : "long", beard: i % 3 === 0, band: true, dress: "chiton" }} />
              <Figurine d={sp(i, props)} x={hand[0]} y={hand[1] - 150} s={0.85} stick={160} />
            </g>
          ) : null;
        })}
        {/* muro bajo */}
        <rect x={-300} y={wallTop} width={2700} height={400} fill={K.terraD} />
        <rect x={-300} y={wallTop} width={2700} height={10} fill={K.terraDD} />
        {Array.from({ length: 30 }, (_, i) => <line key={i} x1={-300 + i * 90 + (i % 2) * 45} y1={wallTop + 80} x2={-300 + i * 90 + (i % 2) * 45} y2={1080} stroke={K.ink} strokeWidth={3} />)}
        <line x1={-300} y1={wallTop + 80} x2={2400} y2={wallTop + 80} stroke={K.ink} strokeWidth={3} />
        <g transform={`translate(0,${wallTop + 16})`}><rect x={-300} y={0} width={2700} height={52} fill={K.ink} /><svg x={-300} y={0} width={2700} height={52} overflow="visible"><MeanderStrip w={2700} /></svg></g>
        <Prisoners xs={[2560, 2720]} gy={1000} s={2.1} pose={(i) => ({ ...POSE.seat, head: -10 + 3 * Math.sin(f * 0.04 + i) })} />
      </g>
      <g transform={`translate(${-cam * 1.6},0)`}>
        {[900, 2700].map((x, i) => <path key={i} d={smooth([[x, -40], [x + 50, 200], [x + 30, 600], [x + 70, 1120], [x - 80, 1120], [x - 50, 500], [x - 70, -40]])} fill="#0f0a09" opacity={0.92} stroke={K.terraDD} strokeWidth={3} />)}
      </g>
    </Plate>
  );
};
const sp = (i: number, props: string[][]) => props[i % props.length];
const MeanderStrip: React.FC<{ w: number }> = ({ w }) => (
  <g>{Array.from({ length: Math.ceil(w / 48) }, (_, i) => <path key={i} d={`M${i * 48},40 H${i * 48 + 48} M${i * 48 + 36},40 V10 H${i * 48 + 9} V31 H${i * 48 + 27} V19 H${i * 48 + 18}`} stroke={K.terra} strokeWidth={4.5} fill="none" />)}</g>
);

// ---------------- 6. Concurso de sombras y corona de laurel ----------------
export const S06: React.FC = () => {
  const f = useCurrentFrame();
  const fl = 0.88 + 0.12 * wob(f * 1.5, 6);
  const xs = [190, 420, 650, 880, 1110], s = 2.15, gy = 1000;
  const pointAt = [52, 70, 138, 165, 60];
  const win = 2;
  const cheer = ease(f, 255, 275);
  const pose = (i: number): Pose => {
    const pt = ease(f, pointAt[i], pointAt[i] + 12) * (1 - ease(f, 205, 225)) + (i === win ? ease(f, 138, 150) * (1 - ease(f, 235, 255)) : 0) * 0;
    let p = mixPose({ ...POSE.seat, head: -12 }, POSE.point, clamp(pt));
    if (i !== win) p = mixPose(p, { ...POSE.cheer, head: -14 + 6 * Math.sin(f * 0.5 + i) }, cheer);
    else p = mixPose(p, { ...POSE.seat, head: -18, sh: [30, 40] }, ease(f, 225, 250));
    return p;
  };
  const look = (i: number): Look => prisonerLook(i, { expr: (f > pointAt[i] && f < 220) || (i !== win && f > 260) ? (i !== win && f > 260 ? "laugh" : "shout") : "neutral" });
  const hy = gy - 18 * s, jw = joints(pose(win)), head = wp(xs[win], hy, s, 1, jw.Hc);
  const wy = lerp(-120, head[1] - 34, ease(f, 195, 250, (x) => 1 - Math.pow(1 - x, 3)));
  return (
    <Plate>
      <ShadowDefs blur={3} />
      <path d={smooth([[620, -40], [560, 300], [640, 640], [2000, 660], [2000, -40]], true, 0.5)} fill="#2a1a14" />
      <LitWall id="w6" x={0} y={0} w={0} h={0} cx={1350} cy={330} r={700} k={fl} path={smooth([[620, -40], [560, 300], [640, 640], [2000, 660], [2000, -40]], true, 0.5)} />
      <g>
        {f > 25 ? <ShadowShape d={bird(f * 0.5)} x={lerp(500, 2100, ramp(f, 25, 150))} y={250 + Math.sin(f * 0.1) * 30} s={1.7} /> : null}
        {f > 130 ? <ShadowShape d={horse(f * 0.22)} x={lerp(500, 1700, ramp(f, 130, 360))} y={600} s={2.0} /> : null}
      </g>
      <Floor y={985} seed={6} />
      <Prisoners xs={xs} gy={gy} s={s} pose={pose} look={look} dy={(i) => (i !== win ? -Math.abs(Math.sin(f * 0.45 + i)) * 10 * cheer : 0)} />
      {f > 190 ? (
        <g>
          <Laurel x={head[0] - 4} y={wy} r={44} />
          {f > 250 ? Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + f * 0.02, rr = 70 + 30 * ramp(f, 250, 300); return <path key={i} d={`M${head[0] + Math.cos(a) * rr},${head[1] - 40 + Math.sin(a) * rr} l0,-10 M${head[0] + Math.cos(a) * rr - 5},${head[1] - 45 + Math.sin(a) * rr} l10,0`} stroke={K.cream} strokeWidth={3} opacity={1 - ramp(f, 300, 360)} />; }) : null}
        </g>
      ) : null}
    </Plate>
  );
};

// ---------------- 7. El liberado se gira hacia el fuego ----------------
export const S07: React.FC = () => {
  const f = useCurrentFrame();
  const gy = 930, s = 2.3;
  const free = ease(f, 10, 50), up = ease(f, 60, 115), turn = ease(f, 118, 150), flare = ease(f, 150, 175) * (1 - 0.6 * ease(f, 200, 300));
  const shield = ease(f, 160, 185);
  let p = mixPose(POSE.seat, POSE.stand, up);
  p = mixPose(p, POSE.shield, shield);
  const hipY = lerp(gy - 18 * s, gy - footY(POSE.stand) * s, up) + lerp(0, (footY(POSE.stand) - footY(POSE.shield)) * s, shield);
  const x = 1150 + 50 * ease(f, 170, 230), flip = Math.cos(turn * Math.PI);
  const j0 = joints(POSE.seat), neck = wp(1150, gy - 18 * s, s, 1, j0.N);
  const fireS = 0.95 * (1 + 0.45 * flare);
  return (
    <Plate>
      <ShadowDefs />
      <LitWall id="w7" x={-200} y={0} w={2400} h={1100} cx={380} cy={700} r={1100 + 500 * flare} k={0.55 + 0.4 * flare} />
      <Floor y={gy - 10} seed={8} />
      <g opacity={0.35 + 0.45 * ease(f, 190, 300)}>
        {[[640, horse(0)], [760, amphora()], [870, bull(0)]].map(([xx, d], i) => <Figurine key={i} d={d as string[]} x={xx as number} y={560 + Math.sin(f * 0.1 + i) * 6} s={0.55} stick={150} />)}
        <rect x={560} y={700} width={400} height={230} fill={K.terraD} stroke={K.ink} strokeWidth={3} />
        <g transform="translate(560,712)"><MeanderStrip w={400} /></g>
      </g>
      <Fire x={330} y={gy + 10} s={fireS} f={f} glow={1 + flare} />
      <Prisoners xs={[1500, 1700]} gy={gy + 10} s={s * 0.95} pose={() => POSE.seat} />
      {/* el liberador, una figura con manto que lo obliga a levantarse */}
      <g opacity={ease(f, 30, 60) * (1 - ease(f, 150, 175))}>
        <Figure x={1330} y={gy - footY(POSE.stand) * s} s={s} face={-1} pose={{ ...POSE.stand, sh: [10, 75], el: [10, 10], lean: -4 + 6 * up }} look={{ hair: "long", beard: true, band: true, dress: "chiton", skin: K.terraD }} />
      </g>
      <rect x={1150 - 60 * s} y={gy - 18 * s + 3 * s} width={130 * s} height={15 * s} rx={5 * s} fill={K.terraDD} stroke={K.ink} strokeWidth={2.4 * s} />
      <Figure x={x} y={hipY} s={s} flip={flip === 0 ? 0.001 : flip} pose={p} look={prisonerLook(0, { collar: free < 0.3, expr: shield > 0.4 ? "pain" : "neutral" })} />
      <g opacity={1 - free}>
        <Chain a={neck} b={[1500 + j0.N[0] * s * 0.95, gy + 10 - 18 * s * 0.95 + j0.N[1] * s * 0.95]} sag={50 + 200 * free} link={18} w={3} />
      </g>
      {free > 0 && free < 1 ? Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={neck[0] + 20 + i * 14} cy={neck[1] + 30 + free * (gy - neck[1] - 30) * (0.6 + 0.08 * i)} rx={9} ry={5} fill="none" stroke={K.cream} strokeWidth={3} opacity={1 - free * 0.3} />) : null}
      <rect width={W} height={H} fill={K.cream} opacity={0.6 * Math.max(0, 1 - Math.abs(f - 172) / 22) * ramp(f, 150, 172)} />
    </Plate>
  );
};
