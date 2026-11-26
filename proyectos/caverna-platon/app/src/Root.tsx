import React from "react";
import { Composition } from "remotion";
import { Prueba } from "./caverna/Prueba";
import { ESCENAS } from "./caverna/escenas";
export const Root: React.FC = () => (
  <>
    <Composition id="Prueba" component={Prueba} durationInFrames={60} fps={30} width={1920} height={1080} />
    {ESCENAS.map((e) => <Composition key={e.id} id={e.id} component={e.c} durationInFrames={e.dur} fps={30} width={1920} height={1080} defaultProps={e.props ?? {}} />)}
  </>
);
