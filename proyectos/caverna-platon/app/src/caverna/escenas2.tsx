// B-rolls 8–14: la subida, fuera de la cueva, las burlas, y la caverna de hoy (móvil, algoritmo, cadenas, likes, salir).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Plate, K, V, W, H, ease, ramp, wob, rnd, smooth, poly, seg, lerp, clamp, hexMix, add, xfade, Union, ell } from "./greek";
import { Figure, Pose, Look, POSE, joints, mixPose, footY, walk } from "./figure";
import { Fire, Chain, horse, bull, bird, deer, amphora, owl, ShadowShape, ShadowDefs, Phone, Laurel, LitWall, Rocks, rockEdge, Icon, Badge, heartPath, Warrior } from "./props";
import { wp, Prisoners, prisonerLook } from "./escenas1";

const TEEN: Look = { hair: "short", dress: "modern", skin: K.terra };
const GREEK = "DejaVu Serif";

// ---------------- 8. La subida hacia la luz ----------------
const gyAt = (x: number) => 960 - 0.42 * x + 16 * Math.sin(x * 0.011) + 10 * Math.sin(x * 0.027);
export const S08: React.FC<{ guide?: boolean }> = ({ guide = true }) => {
  const f = useCurrentFrame();
  const s = 2.0, px = 380 + f * 5.2, L = ramp(px, 900, 2300);
  const camX = px - 760, camY = gyAt(px) - 800;
  const ph = f * 0.2;
  const shieldK = ease(f, 250, 290);
  let pose = walk(ph, 0.9, 16);
  if (guide) pose = { ...pose, lean: 8, sh: [pose.sh![0], 60], el: [pose.el![0], 0] };
  pose = mixPose(pose, { ...pose, sh: [pose.sh![0], 150], el: [pose.el![0], 100], head: 10 }, shieldK);
  const hip = gyAt(px) - footY(POSE.stand) * s + Math.abs(Math.sin(ph)) * -5;
  const gx = px + 230, gp = { ...walk(ph + 0.6, 1, 26), sh: [-30, -40] as [number, number], el: [10, 10] as [number, number] };
  const ghip = gyAt(gx) - footY(POSE.stand) * s;
  const jm = joints(pose), jg = joints(gp);
  const ground: V[] = Array.from({ length: 50 }, (_, i) => [-300 + i * 80, gyAt(-300 + i * 80)] as V);
  const ceil: V[] = Array.from({ length: 36 }, (_, i) => { const x = -300 + i * 80; return [x, gyAt(x) - 560 - 60 * rnd(i)] as V; }).filter(([x]) => x < 2620);
  const exitX = 2750, exitY = gyAt(2750) - 250;
  const bg = hexMix(K.ink, K.terraDD, L);
  return (
    <Plate bg={bg}>
      <defs>
        <radialGradient id="ex" cx={exitX} cy={exitY} r={1300} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={K.cream} stopOpacity={1} /><stop offset="25%" stopColor={K.cream} stopOpacity={0.8} />
          <stop offset="60%" stopColor={K.ochre} stopOpacity={0.25} /><stop offset="100%" stopColor={K.terra} stopOpacity={0} />
        </radialGradient>
      </defs>
      <g transform={`translate(${-camX},${-camY})`}>
        <rect x={-400} y={-1500} width={4500} height={3500} fill="url(#ex)" opacity={0.35 + 0.65 * L} />
        <ellipse cx={exitX + 120} cy={exitY - 40} rx={360} ry={420} fill={K.cream} />
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={poly([[exitX, exitY - 200 + i * 60], [exitX - 1500, exitY + 100 + i * 220], [exitX - 1500, exitY + 160 + i * 220]])} fill={K.cream} opacity={0.06 + 0.06 * L} />)}
        <Rocks pts={[...ceil]} close={[[2620, -1600], [-300, -1600]]} fill={hexMix("#140d0b", K.terraDD, L * 0.6)} line={K.terraD} lw={4} />
        <path d={smooth([[2600, -1600], [2620, gyAt(2620) - 560], [2700, gyAt(2700) - 700], [3000, -1600]], true, 0.4)} fill={hexMix("#140d0b", K.terraDD, L * 0.6)} />
        <Rocks pts={ground} close={[[3700, 2200], [-300, 2200]]} fill={hexMix("#1a110e", K.terraD, L * 0.7)} line={K.terra} lw={4} />
        {Array.from({ length: 18 }, (_, i) => { const x = -100 + i * 190 + rnd(i) * 60; return <path key={i} d={smooth(ell(x, gyAt(x) - 6, 26 + rnd(i + 9) * 20, 12 + rnd(i + 3) * 8))} fill={hexMix(K.terraDD, K.terraD, L)} stroke={K.ink} strokeWidth={2.5} />; })}
        {guide ? (
          <g>
            <Figure x={gx} y={ghip} s={s} face={1} pose={gp} look={{ hair: "long", beard: true, band: true, dress: "chiton", skin: K.terraD }} />
            <path d={`M${wp(gx, ghip, s, 1, jg.Hd[0])[0]},${wp(gx, ghip, s, 1, jg.Hd[0])[1]} Q${(gx + px) / 2},${(ghip + hip) / 2 + 30} ${wp(px, hip, s, 1, jm.Hd[1])[0]},${wp(px, hip, s, 1, jm.Hd[1])[1]}`} stroke={K.cream} strokeWidth={4} fill="none" />
          </g>
        ) : null}
        <Figure x={px} y={hip} s={s} pose={pose} look={prisonerLook(0, { collar: false, expr: L > 0.6 ? "pain" : "neutral" })} />
      </g>
      <rect width={W} height={H} fill={K.cream} opacity={0.35 * ramp(f, 280, 360)} />
    </Plate>
  );
};
export const S08b: React.FC = () => <S08 guide={false} />;

// ---------------- 9. Fuera: reflejos, cosas, estrellas, sol y silueta ----------------
const Hills: React.FC<{ y: number; col: string; seed: number; amp?: number }> = ({ y, col, seed, amp = 60 }) => (
  <path d={smooth([...Array.from({ length: 12 }, (_, i) => [-200 + i * 210, y - amp * (0.3 + rnd(seed + i))] as V), [2300, 1200], [-200, 1200]], true, 0.8)} fill={col} />
);
const Sky: React.FC<{ id: string; top: string; bot: string }> = ({ id, top, bot }) => (
  <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={top} /><stop offset="100%" stopColor={bot} /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
  </g>
);
const Olive: React.FC<{ x: number; y: number; s: number; f: number }> = ({ x, y, s, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d={smooth([[-20, 0], [-14, -80], [-34, -150], [-10, -160], [4, -100], [30, -170], [44, -150], [16, -80], [22, 0]], true, 0.5)} fill={K.terraDD} stroke={K.ink} strokeWidth={3} />
    {Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2, cx = Math.cos(a) * 90, cy = -200 + Math.sin(a) * 55; return <path key={i} d={smooth(ell(cx + Math.sin(f * 0.03 + i) * 2, cy, 70, 44))} fill={i % 2 ? K.terraD : K.terra} stroke={K.ink} strokeWidth={3} />; })}
    {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={(rnd(i) - 0.5) * 240} cy={-200 + (rnd(i + 40) - 0.5) * 140} rx={9} ry={3.5} transform={`rotate(${rnd(i + 7) * 180} ${(rnd(i) - 0.5) * 240} ${-200 + (rnd(i + 40) - 0.5) * 140})`} fill={K.ink} />)}
  </g>
);
export const S09: React.FC = () => {
  const f = useCurrentFrame();
  const s = 2.3;
  const v = [xfade(f, 0, 128), xfade(f, 115, 248), xfade(f, 235, 368), xfade(f, 355, 488), xfade(f, 475, 600)];
  const kneel: Pose = { ...POSE.kneel, head: 40, sh: [30, 55], el: [20, 25] };
  const kneelHip = 790 - footY(kneel) * s;
  const standHip = (gy: number) => gy - footY(POSE.stand) * s;
  const sunY = lerp(800, 470, ease(f, 360, 480, (x) => 1 - Math.pow(1 - x, 2)));
  return (
    <Plate bg={K.cream}>
      <ShadowDefs />
      {v[0] > 0 ? (
        <g opacity={v[0]}>
          <Sky id="sk1" top={K.cream} bot={hexMix(K.cream, K.ochre, 0.4)} />
          <Hills y={620} col={K.terraL} seed={3} />
          <rect x={0} y={700} width={W} height={400} fill={K.terraD} />
          <ellipse cx={1080} cy={860} rx={560} ry={110} fill={K.ink} />
          <defs><clipPath id="pond"><ellipse cx={1080} cy={860} rx={560} ry={110} /></clipPath></defs>
          <g clipPath="url(#pond)" opacity={0.6}>
            <g transform={`translate(0,${790 * 2 + 10}) scale(1,-1)`}>
              <Figure x={760 + 20 * Math.sin(f * 0.05)} y={kneelHip} s={s} pose={kneel} look={prisonerLook(0, { collar: false, expr: f < 60 ? "closed" : "neutral", skin: K.terraD })} />
            </g>
            {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${700 + rnd(i) * 600},${790 + i * 16} q30,${(i % 2 ? 4 : -4)} 60,0 t60,0`} stroke={K.cream} strokeWidth={2.5} fill="none" opacity={0.5 + 0.4 * Math.sin(f * 0.1 + i)} transform={`translate(${Math.sin(f * 0.04 + i) * 20},0)`} />)}
          </g>
          <Figure x={760} y={kneelHip} s={s} pose={kneel} look={prisonerLook(0, { collar: false, expr: f < 60 ? "closed" : "neutral" })} />
        </g>
      ) : null}
      {v[1] > 0 ? (
        <g opacity={v[1]}>
          <Sky id="sk2" top={K.cream} bot={hexMix(K.cream, K.ochre, 0.5)} />
          <Hills y={640} col={K.terraL} seed={8} />
          <rect x={0} y={760} width={W} height={400} fill={K.terraD} />
          <Olive x={1600} y={800} s={1.6} f={f} />
          <g transform={`translate(${1220},${800}) scale(${-1.5},1.5)`}>
            <Union d={horse(0).map((d, i) => (i === 1 || i === 2 ? d : d))} fill={K.terra} stroke={K.ink} sw={3} />
          </g>
          <circle cx={1060} cy={555} r={5} fill={K.ink} />
          <ShadowShape d={bird(f * 0.5)} x={lerp(200, 1300, ramp(f, 115, 250))} y={300 - 40 * Math.sin(f * 0.05)} s={1.1} color={K.terraD} blur={0} opacity={1} />
          <Figure x={640} y={standHip(800)} s={s} pose={{ ...POSE.stand, head: -4, sh: [10, lerp(10, 75, ease(f, 150, 220))], el: [10, lerp(12, 0, ease(f, 150, 220))] }} look={prisonerLook(0, { collar: false })} />
        </g>
      ) : null}
      {v[2] > 0 ? (
        <g opacity={v[2]}>
          <Sky id="sk3" top={K.ink} bot={K.inkL} />
          {Array.from({ length: 90 }, (_, i) => <circle key={i} cx={rnd(i) * W} cy={40 + rnd(i + 100) * 640} r={1.5 + rnd(i + 200) * 2.5} fill={K.cream} opacity={0.4 + 0.6 * Math.abs(Math.sin(f * 0.05 + i))} />)}
          <path d={[[300, 200], [420, 160], [520, 230], [610, 190], [700, 260]].map((p, i) => `${i ? "L" : "M"}${p[0] + 900},${p[1]}`).join("")} stroke={K.cream} strokeWidth={1.5} fill="none" opacity={0.35} />
          <circle cx={1500} cy={220} r={70} fill={K.cream} />
          <circle cx={1530} cy={200} r={64} fill={K.ink} />
          <Hills y={760} col={K.terraDD} seed={11} amp={80} />
          <Figure x={860} y={standHip(800)} s={s} pose={{ ...POSE.stand, head: -32, lean: -4 }} look={prisonerLook(0, { collar: false })} />
        </g>
      ) : null}
      {v[3] > 0 ? (
        <g opacity={v[3]}>
          <Sky id="sk4" top={hexMix(K.terraD, K.cream, ease(f, 360, 480))} bot={hexMix(K.terra, K.cream, 0.5 + 0.5 * ease(f, 360, 480))} />
          <g transform={`rotate(${f * 0.15} 1350 ${sunY})`}>
            {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return <path key={i} d={poly([[1350, sunY], [1350 + Math.cos(a - 0.06) * 1400, sunY + Math.sin(a - 0.06) * 1400], [1350 + Math.cos(a + 0.06) * 1400, sunY + Math.sin(a + 0.06) * 1400]])} fill={K.cream} opacity={0.22} />; })}
          </g>
          <circle cx={1350} cy={sunY} r={150} fill={K.cream} stroke={K.ochre} strokeWidth={10} />
          <Hills y={780} col={K.terraD} seed={14} />
          <rect x={0} y={800} width={W} height={300} fill={K.terraDD} />
          <Figure x={620} y={standHip(820)} s={s} pose={{ ...POSE.stand, head: -10, sh: [lerp(8, 40, ease(f, 400, 470)), lerp(-6, 45, ease(f, 400, 470))], el: [10, 10] }} look={prisonerLook(0, { collar: false })} />
        </g>
      ) : null}
      {v[4] > 0 ? (
        <g opacity={v[4]}>
          <Sky id="sk5" top={K.ochre} bot={K.cream} />
          <circle cx={1180} cy={640} r={260} fill={K.cream} />
          <path d={smooth([[-100, 1200], [-100, 600], [120, 560], [260, 640], [330, 720], [500, 760], [900, 790], [2100, 810], [2100, 1200]], true, 0.6)} fill={K.terraD} />
          <path d={smooth(ell(200, 690, 55, 45))} fill={K.ink} />
          <path d={smooth([[700, 1200], [800, 900], [1000, 840], [1250, 860], [1500, 950], [1600, 1200]], true, 0.6)} fill={K.ink} />
          <Figure x={1130} y={845 - footY(POSE.stand) * 2.6 - 4} s={2.6} face={-1} pose={{ ...POSE.stand, head: 14 }} look={{ hair: "long", shadow: K.ink }} />
        </g>
      ) : null}
    </Plate>
  );
};

// ---------------- 10. Vuelve a la cueva: tropieza y se burlan ----------------
const Echo: React.FC<{ x: number; y: number; f: number; t0: number; col?: string }> = ({ x, y, f, t0, col = K.cream }) => (
  <g>
    {[0, 1, 2].map((k) => { const t = ((f - t0 + k * 18) % 54) / 54; return f > t0 ? <path key={k} d={`M${x + 20 + t * 120},${y - 50 - t * 60} a${40 + t * 90},${40 + t * 90} 0 0 1 0,${100 + t * 120}`} stroke={col} strokeWidth={3} fill="none" opacity={(1 - t) * 0.6} /> : null; })}
  </g>
);
const HaHa: React.FC<{ x: number; y: number; f: number; t0: number; seed: number; size?: number }> = ({ x, y, f, t0, seed, size = 46 }) => (
  <g>
    {[0, 1, 2].map((k) => {
      const t = ((f - t0 + k * 25 + seed * 9) % 75) / 75;
      return f > t0 ? <text key={k} x={x + Math.sin(seed + k + t * 3) * 30 + k * 20} y={y - t * 160} fontSize={size * (0.8 + 0.4 * t)} fontFamily={GREEK} fontWeight={700} fill={K.cream} opacity={Math.sin(t * Math.PI)}>ΧΑ</text> : null;
    })}
  </g>
);
export const S10: React.FC = () => {
  const f = useCurrentFrame();
  const s = 2.1, gy = 960;
  const walkT = Math.min(f, 150), mx = -80 + walkT * 4.0;
  const grope: Pose = { ...walk(walkT * 0.16, 0.6, 2), sh: [70, 85], el: [0, -5], head: 6 };
  const fall: Pose = { lean: 75, head: -55, sh: [-80, -68], el: [0, 4], hip: [10, 22], kn: [-92, -98] };
  const fk = ease(f, 150, 172, (x) => x * x);
  const rise = ease(f, 240, 290);
  const kneelOut: Pose = { ...POSE.kneel, head: -10, lean: 10, sh: [40, 70], el: [10, 0] };
  let mp = mixPose(grope, fall, fk);
  mp = mixPose(mp, kneelOut, rise);
  const shrink = ease(f, 360, 400);
  mp = mixPose(mp, { ...kneelOut, lean: -6, sh: [30, 150], el: [20, 90], head: 6 }, shrink);
  const fallH = 52, mhip = lerp(gy - footY(POSE.stand) * s, gy - fallH * s, fk) + lerp(0, (fallH - footY(kneelOut)) * s, rise) + 0;
  const turnAt = [175, 188, 200, 212], xs = [880, 1100, 1320, 1540];
  const dark = ease(f, 330, 470);
  const pose = (i: number): Pose => {
    const laugh = ease(f, turnAt[i] + 15, turnAt[i] + 30);
    let p = mixPose({ ...POSE.seat, head: -6 }, { ...POSE.seat, head: -28 + 6 * Math.sin(f * 0.6 + i), lean: -4, sh: [30, 90], el: [50, 10] }, laugh);
    if (i === 1 || i === 3) p = mixPose(p, { ...POSE.seat, head: -6, sh: [30, 160], el: [50, -10], lean: 4 }, ease(f, 345 + i * 8, 370 + i * 8));
    return p;
  };
  const face = (i: number) => Math.cos(ease(f, turnAt[i], turnAt[i] + 14) * Math.PI);
  const fl = 0.85 + 0.15 * wob(f * 1.5, 10);
  return (
    <Plate>
      <ShadowDefs blur={5} />
      <LitWall id="w10" x={1500} y={0} w={500} h={1100} cx={1950} cy={500} r={650} k={fl * (1 - 0.4 * dark)} />
      <rect x={0} y={0} width={W} height={H} fill="url(#w10)" opacity={0} />
      {/* sombras enormes con puños alzados */}
      <g opacity={dark}>
        {[0, 1].map((k) => <Figure key={k} x={1700 + k * 170} y={720 - 40 * dark} s={3.6 + 1.4 * dark} face={-1} pose={{ ...POSE.stand, sh: [20, 160], el: [10, -10] }} look={{ hair: "long", shadow: K.ink }} opacity={0.75} />)}
      </g>
      <path d={smooth([[-100, 1100], [-100, 120], [120, 80], [240, 200], [200, 520], [260, 980], [300, 1100]], true, 0.5)} fill="#0e0908" stroke={K.terraDD} strokeWidth={3} />
      <rect x={0} y={gy - 2} width={W} height={200} fill={K.inkL} />
      <line x1={0} y1={gy} x2={W} y2={gy} stroke={K.terraDD} strokeWidth={3} />
      <rect x={xs[0] - 90} y={gy - 18 * s + 3 * s} width={xs[3] - xs[0] + 180} height={15 * s} rx={5 * s} fill={K.terraDD} stroke={K.ink} strokeWidth={2.4 * s} />
      {xs.map((x, i) => {
        const fc = face(i);
        return <Figure key={i} x={x} y={gy - 18 * s - (f > turnAt[i] + 20 ? Math.abs(Math.sin(f * 0.5 + i)) * 6 : 0)} s={s} flip={Math.abs(fc) < 0.02 ? 0.02 : fc} pose={pose(i)} look={prisonerLook(i, { expr: f > turnAt[i] + 15 ? (f > 345 && (i === 1 || i === 3) ? "shout" : "laugh") : "neutral" })} />;
      })}
      {xs.slice(1).map((x, i) => <Chain key={i} a={[xs[i], gy + 2]} b={[x, gy + 2]} sag={4} link={16} w={3} />)}
      {xs.map((x, i) => <React.Fragment key={i}><HaHa x={x - 60} y={gy - 290} f={f} t0={turnAt[i] + 20} seed={i} /><Echo x={x - 150} y={gy - 200} f={f} t0={turnAt[i] + 25} /></React.Fragment>)}
      <Figure x={mx + (fk > 0 ? 30 * fk : 0)} y={mhip} s={s} pose={mp} look={prisonerLook(0, { collar: false, expr: f < 150 ? "closed" : f < 240 ? "pain" : shrink > 0.3 ? "sad" : "shout" })} />
      <rect width={W} height={H} fill={K.ink} opacity={0.35 * dark} />
    </Plate>
  );
};

// ---------------- 10b. Las burlas, ahora con móviles ----------------
export const S10b: React.FC = () => {
  const f = useCurrentFrame();
  const s = 2.1, gy = 960, xs = [920, 1140, 1360, 1580];
  const holdPhone = (i: number): Pose => ({ ...POSE.seat, head: -6 + (f > 40 ? -16 + 5 * Math.sin(f * 0.55 + i) : 0), sh: [30, 70], el: [50, 60] });
  const sad = ease(f, 150, 190);
  return (
    <Plate>
      <LitWall id="w10b" x={0} y={0} w={W} h={H} cx={1250} cy={600} r={1100} k={0.55} />
      <rect x={0} y={gy - 2} width={W} height={200} fill={K.inkL} />
      <line x1={0} y1={gy} x2={W} y2={gy} stroke={K.terraDD} strokeWidth={3} />
      <rect x={xs[0] - 90} y={gy - 18 * s + 3 * s} width={xs[3] - xs[0] + 180} height={15 * s} rx={5 * s} fill={K.terraDD} stroke={K.ink} strokeWidth={2.4 * s} />
      {xs.map((x, i) => (
        <g key={i}>
          <Figure x={x} y={gy - 18 * s - (f > 40 ? Math.abs(Math.sin(f * 0.5 + i)) * 6 : 0)} s={s} face={-1} pose={holdPhone(i)} look={prisonerLook(i, { collar: false, expr: f > 40 ? "laugh" : "neutral" })} extra={(j) => (
            <g transform={`translate(${j.Hd[1][0] + 4},${j.Hd[1][1] - 18}) rotate(-12)`}>
              <circle cx={0} cy={0} r={34} fill={K.cream} opacity={0.14} />
              <rect x={-11} y={-22} width={22} height={44} rx={5} fill={K.ink} stroke={K.cream} strokeWidth={2.2} />
              <rect x={-8} y={-18} width={16} height={36} rx={3} fill={K.cream} opacity={0.9} />
            </g>
          )} />
          <HaHa x={x - 40} y={gy - 300} f={f} t0={45} seed={i} size={40} />
        </g>
      ))}
      <Figure x={480} y={gy - footY(POSE.stand) * s} s={s} pose={{ ...POSE.stand, head: lerp(0, 22, sad), sh: [40, 50], el: [40, 40], lean: lerp(0, 6, sad) }} look={{ hair: "short", dress: "modern", expr: sad > 0.5 ? "sad" : "neutral" }} extra={(j) => (
        <g transform={`translate(${(j.Hd[0][0] + j.Hd[1][0]) / 2 + 6},${(j.Hd[0][1] + j.Hd[1][1]) / 2 - 6}) rotate(${-20 + 30 * sad})`}>
          <path d="M-22,-14 L0,-8 L22,-14 L22,14 L0,20 L-22,14Z" fill={K.cream} stroke={K.ink} strokeWidth={2.2} />
          <line x1={0} y1={-8} x2={0} y2={20} stroke={K.ink} strokeWidth={2} />
        </g>
      )} />
      <g opacity={ease(f, 80, 95)} transform={`translate(1240,${330 - 10 * ease(f, 80, 110)}) scale(${0.9 + 0.1 * ease(f, 80, 100, (x) => 1 - Math.pow(1 - x, 3))})`}>
        <text x={0} y={0} textAnchor="middle" fontFamily={GREEK} fontWeight={700} fontSize={92} fill={K.cream} letterSpacing={6}>«EXAGERADO»</text>
      </g>
    </Plate>
  );
};

// ---------------- 11. Habitación a medianoche ----------------
export const S11: React.FC = () => {
  const f = useCurrentFrame();
  const z = 1 + 0.07 * ease(f, 0, 420);
  const swipe = (k: number) => ease(f % 70, 52, 66) + Math.floor(f / 70);
  const sw = swipe(0);
  const flick = Math.max(0, Math.sin(((f % 70) - 50) / 16 * Math.PI)) * ((f % 70) > 50 && (f % 70) < 66 ? 1 : 0);
  const s = 2.6, hipX = 760, hipY = 770;
  const pose: Pose = { lean: -38, head: 34, sh: [70, 82 + flick * 6], el: [118, 122 - flick * 18], hip: [86, 90], kn: [-2, -6] };
  const j = joints(pose), phone = wp(hipX, hipY, s, 1, j.Hd[1]);
  const shapes = [horse(f * 0.2), bird(f * 0.4), bull(f * 0.2), amphora(), deer(f * 0.2), owl()];
  const clock = f < 330 ? "00:00" : "00:01";
  return (
    <Plate>
      <ShadowDefs blur={4} />
      <g transform={`translate(${900 * (1 - z)},${560 * (1 - z)}) scale(${z})`}>
        <rect x={-100} y={-100} width={2200} height={1300} fill="#24150f" />
        <LitWall id="w11" x={-100} y={-100} w={2200} h={1300} cx={phone[0] + 80} cy={phone[1] - 120} r={900} k={0.75} col={hexMix(K.terra, K.ochre, 0.4)} />
        {/* ventana con luna */}
        <rect x={170} y={130} width={300} height={360} fill="#100a14" stroke={K.terraD} strokeWidth={10} />
        <circle cx={360} cy={230} r={46} fill={K.cream} /><circle cx={380} cy={216} r={42} fill="#100a14" />
        {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={200 + rnd(i) * 250} cy={160 + rnd(i + 9) * 300} r={2} fill={K.cream} opacity={0.5 + 0.5 * Math.sin(f * 0.06 + i)} />)}
        <line x1={320} y1={130} x2={320} y2={490} stroke={K.terraD} strokeWidth={8} /><line x1={170} y1={310} x2={470} y2={310} stroke={K.terraD} strokeWidth={8} />
        {/* desfile de sombras de cerámica en la pared, que cambian con cada deslizamiento del dedo */}
        {[0, 1, 2, 3].map((k) => {
          const idx = (k + Math.floor(sw)) % shapes.length, fr = sw - Math.floor(sw);
          const x = 760 + k * 360 - fr * 360 - ((f % 70) / 70) * 30;
          return k === 1 ? <Warrior key={k} x={x} y={560 - footY(POSE.stand) * 1.7} s={1.7} ph={f * 0.15} color={K.ink} /> : <ShadowShape key={k} d={shapes[idx]} x={x} y={idx === 1 ? 300 : 600} s={idx === 3 || idx === 5 ? 1.8 : 1.9} opacity={0.8} />;
        })}
        {/* cama */}
        <rect x={420} y={660} width={150} height={320} rx={16} fill={K.terraDD} stroke={K.ink} strokeWidth={4} />
        <rect x={420} y={800} width={1180} height={80} fill={K.terraDD} stroke={K.ink} strokeWidth={4} />
        <path d={smooth([[470, 760], [520, 700], [640, 690], [680, 760], [640, 800], [500, 805]])} fill={K.cream} stroke={K.ink} strokeWidth={3} />
        <Figure x={hipX} y={hipY} s={s} pose={pose} look={{ ...TEEN, eyeOpen: 1 }} extra={(jj) => (
          <g transform={`translate(${jj.Hd[1][0]},${jj.Hd[1][1]}) rotate(-60)`}>
            <rect x={-6} y={-26} width={12} height={52} rx={4} fill={K.ink} stroke={K.creamD} strokeWidth={1.5} />
          </g>
        )} />
        <path d={smooth([[700, 800], [760, 740], [960, 735], [1200, 745], [1470, 760], [1560, 790], [1560, 810], [700, 815]], true, 0.6)} fill={K.terra} stroke={K.ink} strokeWidth={4} />
        {[900, 1060, 1230, 1390].map((x, i) => <path key={i} d={`M${x},${748 + (i % 2) * 6} q20,30 6,60`} stroke={K.ink} strokeWidth={3} fill="none" />)}
        <path d={poly([[phone[0] + 8, phone[1] - 10], [phone[0] - 70, phone[1] - 140], [phone[0] - 10, phone[1] - 170]])} fill={K.cream} opacity={0.16} />
        <circle cx={phone[0]} cy={phone[1]} r={140} fill={K.cream} opacity={0.12} />
        {/* mesita y reloj */}
        <rect x={1640} y={700} width={240} height={280} fill={K.terraDD} stroke={K.ink} strokeWidth={4} />
        <rect x={1675} y={630} width={170} height={70} rx={10} fill={K.ink} stroke={K.terraD} strokeWidth={3} />
        <text x={1760} y={680} textAnchor="middle" fontFamily="DejaVu Sans Mono" fontWeight={700} fontSize={44} fill={K.cream}>{clock}</text>
      </g>
    </Plate>
  );
};

// ---------------- 12. El algoritmo titiritero ----------------
const Hand: React.FC<{ x: number; y: number; s: number; rot: number; face?: 1 | -1 }> = ({ x, y, s, rot, face = 1 }) => {
  const parts = [
    seg([0, -420], [0, -40], 90, 74),
    seg([0, -40], [0, 40], 86, 92),
    ...[-30, -10, 10, 30].map((dx, i) => seg([dx, 40], [dx * 1.1, 92 + (i === 1 || i === 2 ? 8 : 0)], 22, 18)),
    ...[-30, -10, 10, 30].map((dx, i) => seg([dx * 1.1, 92 + (i === 1 || i === 2 ? 8 : 0)], [dx * 1.1 + 12, 118], 18, 15)),
    seg([40, 0], [58, 56], 24, 18),
  ];
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s * face},${s})`}>
      <Union d={parts} fill={K.terra} stroke={K.ink} sw={3} />
      <path d={smooth([[-62, -420], [62, -420], [70, -250], [52, -200], [-52, -200], [-70, -250]], true, 0.4)} fill={K.terraL} stroke={K.ink} strokeWidth={3} />
      {[-30, 0, 30].map((dx) => <path key={dx} d={`M${dx},-410 q6,90 -4,200`} stroke={K.ink} strokeWidth={2.5} fill="none" />)}
      {[-20, 0, 20].map((dx) => <path key={"k" + dx} d={`M${dx - 6},48 q6,-4 12,0`} stroke={K.ink} strokeWidth={2} fill="none" />)}
    </g>
  );
};
export const S12: React.FC = () => {
  const f = useCurrentFrame();
  const P = 60, k = Math.floor(f / P), lt = ease(f % P, 8, 30, (x) => 1 - Math.pow(1 - x, 3));
  const pull = Math.sin(ramp(f % P, 0, 22) * Math.PI);
  const scroll = (k + lt) * 230;
  const tilt = 5 * Math.sin(f * 0.05) - 6 * pull, barY = 250 - 40 * pull, barX = 960;
  const px = 960, py = 700, ph = 660, sw = ph * 0.48 - ph * 0.07, sh = ph - ph * 0.07;
  const cardsTop = py - sh / 2;
  const cards = Array.from({ length: 7 }, (_, i) => { const n = i + Math.floor(scroll / 230); return { n, y: cardsTop + 30 + n * 230 - scroll }; });
  const art = [horse(0), bird(0), heartPath(0, -60, 70), amphora(), bull(0), deer(0), owl()];
  const barPts = [-260, -130, 0, 130, 260].map((dx) => [barX + dx * Math.cos((tilt * Math.PI) / 180), barY + dx * Math.sin((tilt * Math.PI) / 180)] as V);
  return (
    <Plate>
      <defs><radialGradient id="g12" cx="960" cy="620" r="800" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor={K.terra} stopOpacity={0.35} /><stop offset="100%" stopColor={K.terra} stopOpacity={0} /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#g12)" />
      <Phone id="p12" x={px} y={py} h={ph} glow={0.6} screen={K.cream}>
        {cards.map((c, i) => (
          <g key={c.n} transform={`translate(${sw / 2},${c.y - cardsTop + 95})`}>
            <rect x={-sw / 2 + 18} y={-95} width={sw - 36} height={200} rx={16} fill={c.n % 3 === 0 ? K.terra : c.n % 3 === 1 ? K.terraL : K.ochre} stroke={K.ink} strokeWidth={3} />
            <g transform={`translate(${-30},${85}) scale(0.62)`}>{(c.n % 7 === 2 ? [heartPath(0, -100, 80)] : art[c.n % 7] as string[]).map((d, m) => <path key={m} d={d} fill={K.ink} />)}</g>
            <Icon kind="heart" x={sw / 2 - 52} y={70} r={18} bg={K.cream} fg={K.terraD} />
          </g>
        ))}
      </Phone>
      {cards.map((c, i) => {
        const y = c.y + 5;
        if (y < cardsTop + 5 || y > cardsTop + sh - 60) return null;
        const bp = barPts[(c.n % 3) + 1];
        const ax = px + (c.n % 2 ? 70 : -70);
        return <line key={c.n} x1={bp[0]} y1={bp[1]} x2={ax} y2={y} stroke={K.cream} strokeWidth={2.5} opacity={0.9 * clamp((y - cardsTop) / 60) * clamp((cardsTop + sh - 60 - y) / 80)} />;
      })}
      {[barPts[0], barPts[4]].map((b, i) => <line key={i} x1={b[0]} y1={b[1]} x2={px + (i ? 1 : -1) * sw / 2} y2={py - sh / 2 + 20} stroke={K.cream} strokeWidth={2.5} />)}
      <path d={seg(barPts[0], barPts[4], 26, 26)} fill={K.terraD} stroke={K.ink} strokeWidth={3} />
      <path d={seg([barX, barY - 70], [barX, barY + 70], 22, 22)} fill={K.terraD} stroke={K.ink} strokeWidth={3} transform={`rotate(${tilt} ${barX} ${barY})`} />
      <Hand x={barPts[0][0]} y={barPts[0][1] - 150} s={1.4} rot={tilt * 0.6} />
      <Hand x={barPts[4][0]} y={barPts[4][1] - 150} s={1.4} rot={tilt * 0.6} face={-1} />
    </Plate>
  );
};

// ---------------- 13. Cadenas de notificaciones alrededor de la muñeca ----------------
export const S13: React.FC = () => {
  const f = useCurrentFrame();
  const tug = ease(f, 160, 200) * (1 + 0.1 * Math.sin(f * 0.3));
  const wy = 430 + 40 * tug;
  const arm = [seg([-120, wy - 20], [880, wy], 150, 112), seg([880, wy], [1010, wy + 10], 120, 130), ...[-36, -12, 12, 36].map((dy, i) => seg([1010, wy + 10 + dy], [1095 + (i === 0 ? -10 : 0), wy + 30 + dy * 1.2 + 14 * tug], 24, 20)), seg([960, wy - 40], [1040, wy - 70], 26, 20)];
  const A: V = [880, wy + 50], B: V = [1520, 900], C: V = [1050, 1050];
  const at = (t: number): V => [(1 - t) ** 2 * A[0] + 2 * (1 - t) * t * C[0] + t * t * B[0], (1 - t) ** 2 * A[1] + 2 * (1 - t) * t * C[1] + t * t * B[1]];
  const n = 9, grow = ramp(f, 10, 150);
  const kinds = ["bell", "heart", "play", "chat"] as const;
  const badge = Math.min(99, Math.floor(ramp(f, 20, 200) * 99));
  return (
    <Plate>
      <defs><radialGradient id="g13" cx="1500" cy="880" r="700" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor={K.cream} stopOpacity={0.25} /><stop offset="100%" stopColor={K.cream} stopOpacity={0} /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#g13)" />
      {/* el móvil como ancla */}
      <g transform="translate(1560,905) rotate(-8)">
        <rect x={-150} y={-70} width={300} height={140} rx={24} fill={K.ink} stroke={K.creamD} strokeWidth={4} />
        <rect x={-132} y={-54} width={264} height={108} rx={14} fill={K.cream} />
        <circle cx={0} cy={0} r={26} fill={K.terra} /><path d={poly([[-8, -13], [14, 0], [-8, 13]])} fill={K.cream} />
      </g>
      {/* parte de atrás de la pulsera */}
      <path d={smooth(ell(860, wy, 30, 78))} fill="none" stroke={K.creamD} strokeWidth={16} />
      <Union d={arm} fill={K.terra} stroke={K.ink} sw={3} />
      <path d={smooth([[-120, wy - 100], [80, wy - 96], [130, wy - 20], [100, wy + 70], [-120, wy + 80]], true, 0.4)} fill={K.terraL} stroke={K.ink} strokeWidth={3} />
      {[-60, -20, 20].map((d) => <path key={d} d={`M${-100},${wy + d} q120,10 200,${d * 0.2}`} stroke={K.ink} strokeWidth={2.5} fill="none" />)}
      {/* la pulsera: burbuja de notificaciones */}
      <rect x={820} y={wy - 78} width={118} height={156} rx={30} fill={K.cream} stroke={K.ink} strokeWidth={4} />
      <Icon kind="bell" x={879} y={wy - 20} r={30} />
      <Badge x={912} y={wy - 52} r={18} n={badge >= 99 ? "99+" : String(badge)} />
      {[0, 1].map((i) => <rect key={i} x={842} y={wy + 26 + i * 18} width={74 - i * 22} height={8} rx={4} fill={K.terraD} />)}
      {/* eslabones */}
      {Array.from({ length: n }, (_, i) => {
        const t = (i + 0.8) / (n + 0.4), show = ramp(grow * n - i, 0, 1);
        if (show <= 0) return null;
        const p = at(t), q = at(Math.min(1, t + 0.01)), ang = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI;
        const sc = 0.6 + 0.4 * ease(show, 0, 1, (x) => 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2));
        return i % 2 === 0 ? (
          <g key={i} transform={`translate(${p[0]},${p[1]}) rotate(${ang}) scale(${sc})`}>
            <rect x={-52} y={-26} width={104} height={52} rx={26} fill="none" stroke={K.cream} strokeWidth={9} />
            <rect x={-40} y={-15} width={80} height={30} rx={15} fill={K.terra} />
            <circle cx={-24} cy={0} r={8} fill={K.cream} /><rect x={-10} y={-4} width={40} height={8} rx={4} fill={K.cream} />
          </g>
        ) : (
          <g key={i} transform={`translate(${p[0]},${p[1]}) scale(${sc})`}>
            <Icon kind={kinds[(i >> 1) % 4]} x={0} y={0} r={34} bg={K.terraD} />
            <circle cx={0} cy={0} r={38} fill="none" stroke={K.cream} strokeWidth={6} />
          </g>
        );
      })}
      {/* avisos que siguen saltando */}
      {Array.from({ length: 6 }, (_, i) => {
        const t0 = 40 + i * 42, t = ramp(f, t0, t0 + 50);
        if (t <= 0 || t >= 1) return null;
        const x = 1180 + (i % 3) * 200, y = 240 + (i % 2) * 140 - t * 40;
        return (
          <g key={i} opacity={Math.sin(t * Math.PI)} transform={`translate(${x},${y}) scale(${0.8 + 0.2 * t})`}>
            <rect x={-130} y={-36} width={260} height={72} rx={20} fill={K.cream} stroke={K.ink} strokeWidth={3} />
            <Icon kind={kinds[i % 4]} x={-90} y={0} r={22} />
            <rect x={-56} y={-14} width={150} height={10} rx={5} fill={K.terraD} /><rect x={-56} y={6} width={100} height={10} rx={5} fill={K.terraL} />
          </g>
        );
      })}
    </Plate>
  );
};

// ---------------- 13b. La corona de laurel se convierte en un «me gusta» ----------------
export const S13b: React.FC = () => {
  const f = useCurrentFrame();
  const t = ease(f, 60, 150), fill = ease(f, 140, 165, (x) => 1 - Math.pow(1 - x, 3));
  const count = Math.floor(Math.pow(ramp(f, 165, 235), 2) * 12873);
  const num = count.toLocaleString("es-ES").replace(/,/g, ".");
  const pop = 1 + 0.12 * Math.sin(ramp(f, 140, 175) * Math.PI);
  return (
    <Plate>
      <defs><radialGradient id="g13b" cx="960" cy="500" r="700" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor={K.terra} stopOpacity={0.35} /><stop offset="100%" stopColor={K.terra} stopOpacity={0} /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#g13b)" />
      <g transform={`translate(960,480) scale(${pop}) translate(-960,-480)`}>
        <path d={heartPath(960, 480, 270)} fill={K.terra} stroke={K.ink} strokeWidth={6} opacity={fill} />
        <Laurel x={960} y={480} r={270} t={t} grow={ramp(f, 0, 40)} />
      </g>
      {f > 165 ? (
        <g>
          <path d={heartPath(800, 890, 34)} fill={K.cream} />
          <text x={850} y={908} fontFamily="DejaVu Sans" fontWeight={700} fontSize={64} fill={K.cream}>{num}</text>
        </g>
      ) : null}
      {Array.from({ length: 7 }, (_, i) => {
        const t0 = 160 + i * 11, u = ramp(f, t0, t0 + 45);
        if (u <= 0 || u >= 1) return null;
        return <text key={i} x={960 + (rnd(i) - 0.5) * 900} y={760 - u * 260} fontFamily="DejaVu Sans" fontWeight={700} fontSize={48} fill={K.cream} opacity={Math.sin(u * Math.PI)} textAnchor="middle">+1</text>;
      })}
    </Plate>
  );
};

// ---------------- 14. Deja el móvil y sale al sol ----------------
export const S14: React.FC = () => {
  const f = useCurrentFrame();
  const s = 2.4, gy = 940;
  const place = ease(f, 5, 40), off = ease(f, 42, 50), turn = ease(f, 55, 75), open = ease(f, 140, 175), out = ease(f, 200, 265);
  const x = lerp(820, 1500, ease(f, 75, 185, (u) => u)) + 260 * out;
  const walking = f > 75 && f < 265;
  const ph = (f - 75) * 0.2;
  const sc = s * (1 - 0.25 * out);
  let pose: Pose = mixPose({ ...POSE.stand, sh: [10, lerp(60, 30, place)], el: [10, lerp(10, 30, place)], lean: lerp(10, 2, place), head: 20 * (1 - turn) }, POSE.stand, turn);
  if (walking) pose = walk(ph, 0.9, 4);
  const flip = Math.cos(turn * Math.PI) * -1;
  const lightK = open;
  const door = { x: 1460, y: 300, w: 300, h: gy - 300 };
  const silhouette = ease(f, 185, 230);
  return (
    <Plate>
      <rect width={W} height={H} fill={hexMix("#24150f", K.terraDD, lightK * 0.6)} />
      <LitWall id="w14" x={0} y={0} w={W} h={H} cx={560} cy={660} r={500} k={0.7 * (1 - off)} col={hexMix(K.terra, K.cream, 0.4)} />
      {/* puerta y luz */}
      <rect x={door.x - 20} y={door.y - 20} width={door.w + 40} height={door.h + 20} fill={K.terraDD} stroke={K.ink} strokeWidth={4} />
      <rect x={door.x} y={door.y} width={door.w} height={door.h} fill={hexMix(K.ink, K.cream, lightK)} />
      <circle cx={door.x + door.w * 0.6} cy={door.y + 200} r={70} fill={K.cream} stroke={K.ochre} strokeWidth={8} opacity={lightK} />
      <path d={poly([[door.x, gy], [door.x + door.w, gy], [door.x - 200, 1080], [door.x - 900, 1080]])} fill={K.cream} opacity={0.5 * lightK} />
      <rect x={door.x} y={door.y} width={door.w * (1 - 0.82 * open)} height={door.h} fill={K.terra} stroke={K.ink} strokeWidth={4} />
      <circle cx={door.x + door.w * (1 - 0.82 * open) - 30} cy={door.y + door.h / 2} r={9} fill={K.ink} opacity={1 - open} />
      <rect x={0} y={gy} width={W} height={200} fill={K.terraDD} />
      <line x1={0} y1={gy} x2={W} y2={gy} stroke={K.ink} strokeWidth={4} />
      {/* mesa con el móvil */}
      <rect x={300} y={700} width={420} height={26} fill={K.terraD} stroke={K.ink} strokeWidth={4} />
      {[330, 660].map((xx) => <rect key={xx} x={xx} y={726} width={22} height={gy - 726} fill={K.terraD} stroke={K.ink} strokeWidth={3} />)}
      <g transform={`translate(${lerp(640, 600, place)},${lerp(560, 690, place)}) rotate(${lerp(-60, -90, place)})`}>
        <rect x={-13} y={-28} width={26} height={56} rx={5} fill={K.ink} stroke={K.creamD} strokeWidth={2} />
        <rect x={-10} y={-24} width={20} height={48} rx={3} fill={K.cream} opacity={1 - off} />
      </g>
      <circle cx={610} cy={680} r={90} fill={K.cream} opacity={0.18 * (1 - off)} />
      <g opacity={1 - ease(f, 245, 268)}>
        <Figure x={x} y={gy - footY(walking ? POSE.stand : pose) * sc} s={sc} flip={Math.abs(flip) < 0.02 ? 0.02 : flip} pose={pose} look={{ ...TEEN, shadow: silhouette > 0.5 ? K.ink : undefined }} />
      </g>
      <rect width={W} height={H} fill={K.cream} opacity={0.85 * ease(f, 225, 270)} />
    </Plate>
  );
};
