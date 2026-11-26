import React from "react";
import { useCurrentFrame } from "remotion";
import { Plate, K } from "./greek";
import { Figure, POSE, walk } from "./figure";
import { Fire, Chain, horse, bull, bird, deer, amphora, ShadowShape, ShadowDefs, Figurine, Phone, Laurel, Icon, Badge, Warrior, LitWall } from "./props";
export const Prueba: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Plate>
      <ShadowDefs />
      <LitWall id="w" x={1100} y={40} w={820} h={600} cx={1500} cy={330} r={500} />
      <ShadowShape d={horse(f * 0.2)} x={1300} y={420} s={1.6} />
      <ShadowShape d={bird(f * 0.3)} x={1650} y={180} s={1.5} />
      <Fire x={200} y={500} f={f} s={0.7} />
      <Figure x={420} y={500} s={1.6} pose={POSE.stand} look={{ hair: "long", beard: true, band: true, dress: "chiton" }} />
      <Figure x={640} y={500} s={1.6} pose={walk(f * 0.2)} look={{ hair: "short", dress: "modern", expr: "laugh" }} />
      <Figure x={860} y={470} s={1.6} pose={POSE.seat} look={{ hair: "long", dress: "loin", collar: true }} />
      <Figure x={1040} y={470} s={1.6} pose={POSE.point} look={{ hair: "long", beard: true, dress: "loin", expr: "shout" }} />
      <Figure x={300} y={950} s={1.6} pose={POSE.shield} look={{ hair: "long", dress: "loin", expr: "pain" }} />
      <Figure x={520} y={950} s={1.6} pose={POSE.cheer} look={{ hair: "long", dress: "loin", expr: "laugh" }} />
      <Figure x={760} y={950} s={1.6} pose={POSE.kneel} look={{ hair: "long", dress: "loin" }} />
      <Chain a={[900, 700]} b={[1100, 720]} />
      <Figurine d={bull(0)} x={1000} y={850} s={0.7} />
      <Figurine d={amphora()} x={1150} y={850} s={0.7} />
      <Warrior x={1300} y={1000} s={1.4} ph={f * 0.2} />
      <Phone id="p" x={1550} y={830} h={330} glow={0.6}><rect x={20} y={20} width={100} height={60} fill={K.terra} /></Phone>
      <Laurel x={1780} y={760} r={70} t={0} />
      <Laurel x={1780} y={940} r={70} t={1} />
      <Icon kind="bell" x={1100} y={980} r={30} /><Badge x={1125} y={955} r={12} n="9" />
      <ShadowShape d={deer(1)} x={1800} y={560} s={1} color={K.ink} />
      <ShadowShape d={amphora()} x={1200} y={600} s={1} />
    </Plate>
  );
};
