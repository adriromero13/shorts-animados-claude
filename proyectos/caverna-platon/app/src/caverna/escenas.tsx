import React from "react";
import { S01, S02, S03, S04, S05, S06, S07 } from "./escenas1";
import { S08, S08b, S09, S10, S10b, S11, S12, S13, S13b, S14 } from "./escenas2";
export type Escena = { id: string; c: React.FC<any>; dur: number; props?: Record<string, unknown>; titulo: string; seccion: string };
export const ESCENAS: Escena[] = [
  { id: "B01-prisioneros", c: S01, dur: 240, titulo: "Prisioneros frente al muro", seccion: "Gancho, mito" },
  { id: "B02-muro-movil", c: S02, dur: 240, titulo: "El muro se vuelve móvil", seccion: "Gancho" },
  { id: "B03-descenso-cadenas", c: S03, dur: 330, titulo: "Descenso a la cueva y cadenas", seccion: "Mito" },
  { id: "B04-corte-lateral", c: S04, dur: 330, titulo: "Corte lateral de la cueva", seccion: "Mito" },
  { id: "B05-porteadores", c: S05, dur: 360, titulo: "Porteadores con figuras", seccion: "Mito" },
  { id: "B06-concurso", c: S06, dur: 360, titulo: "Concurso de sombras", seccion: "Mito" },
  { id: "B07-liberado-fuego", c: S07, dur: 360, titulo: "El liberado frente al fuego", seccion: "Mito" },
  { id: "B08-subida", c: S08, dur: 360, titulo: "La subida (lo arrastran hacia la salida)", seccion: "Mito" },
  { id: "B08b-subida-solo", c: S08b, dur: 360, titulo: "La subida, solo (la inquietud de soltar el móvil)", seccion: "Conexión" },
  { id: "B09-fuera-de-la-cueva", c: S09, dur: 600, titulo: "Fuera: reflejos, cosas, estrellas, sol y silueta en el horizonte", seccion: "Mito" },
  { id: "B10-burlas", c: S10, dur: 480, titulo: "Vuelve, tropieza y se burlan", seccion: "Mito" },
  { id: "B10b-burlas-moviles", c: S10b, dur: 270, titulo: "Burlas con móviles: «Exagerado»", seccion: "Conexión" },
  { id: "B11-habitacion-medianoche", c: S11, dur: 420, titulo: "Habitación a medianoche", seccion: "Conexión" },
  { id: "B12-algoritmo-titiritero", c: S12, dur: 360, titulo: "El algoritmo titiritero", seccion: "Conexión" },
  { id: "B13-cadenas-notificaciones", c: S13, dur: 300, titulo: "Cadenas de notificaciones", seccion: "Conexión" },
  { id: "B13b-laurel-like", c: S13b, dur: 240, titulo: "La corona de laurel se convierte en un like", seccion: "Conexión" },
  { id: "B14-salir-al-sol", c: S14, dur: 270, titulo: "Deja el móvil y sale al sol", seccion: "Lección" },
];
