// uso: COMP=<id> node scripts/fotos.mjs <prefijo> <f,f,...> [escala]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
const [prefix, frames, scale = "0.5"] = process.argv.slice(2);
const browserExecutable = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
const comps = (process.env.COMP ?? "Prueba").split(",");
for (const id of comps) {
  const composition = await selectComposition({ serveUrl, browserExecutable, id });
  for (const f of frames.split(",").map(Number)) {
    if (f >= composition.durationInFrames) continue;
    await renderStill({ composition, browserExecutable, serveUrl, frame: f, output: `${prefix}${id}_${f}.jpg`, imageFormat: "jpeg", jpegQuality: 88, scale: Number(scale),
      onBrowserLog: (l) => { if (l.type === "error") console.log("[error]", l.text.slice(0, 300)); } });
  }
  console.log("ok", id);
}
