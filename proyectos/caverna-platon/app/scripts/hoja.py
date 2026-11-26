# uso: python3 scripts/hoja.py <salida.jpg> <prefijo> <id,id,...> <f,f,...>
import sys
from PIL import Image
out, pre, ids, frs = sys.argv[1], sys.argv[2], sys.argv[3].split(","), [int(x) for x in sys.argv[4].split(",")]
w, h = 480, 270
sh = Image.new("RGB", (w * len(frs), h * len(ids)), "black")
for r, i in enumerate(ids):
    for c, f in enumerate(frs):
        try: sh.paste(Image.open(f"{pre}{i}_{f}.jpg").resize((w, h)), (c * w, r * h))
        except FileNotFoundError: pass
sh.save(out, quality=85)
