// uso: node scripts/render.mjs <carpeta_salida> [id,id,...]   (sin ids: todas las escenas)
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition, getCompositions } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const [outDir, ids] = process.argv.slice(2);
const browserExecutable = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
const all = (await getCompositions(serveUrl, { browserExecutable })).filter((c) => c.id !== "Prueba").map((c) => c.id);
fs.mkdirSync(outDir, { recursive: true });
for (const id of ids ? ids.split(",") : all) {
  const out = path.join(outDir, `${id}.mp4`);
  if (fs.existsSync(out) && !process.env.FORZAR) { console.log("ya existe", id); continue; }
  const composition = await selectComposition({ serveUrl, browserExecutable, id });
  const t0 = Date.now();
  await renderMedia({ composition, serveUrl, codec: "h264", crf: 17, outputLocation: out + ".tmp.mp4", concurrency: Number(process.env.HILOS ?? 4), browserExecutable, muted: true, timeoutInMilliseconds: 120000 });
  fs.renameSync(out + ".tmp.mp4", out);
  console.log("listo", id, ((Date.now() - t0) / 1000).toFixed(0), "s");
}
