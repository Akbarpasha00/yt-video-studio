"""Assemble PROJECT/video.html = size + config + templates/kit.js + PROJECT/scenes.js + templates/frame_<format>.js
   python engine/build.py PROJECT"""
import json
from common import project, size, ROOT

D, CFG = project()
w, h = size(CFG)
cy = 490 if CFG["format"] == "long" else 960
parts = [f"const W={w},H={h},CX={w//2},CY={cy};\nconst CFG={json.dumps(CFG, ensure_ascii=False)};\n",
         (ROOT / "templates/kit.js").read_text(encoding="utf-8"),
         (D / "scenes.js").read_text(encoding="utf-8"),
         (ROOT / f"templates/frame_{CFG['format']}.js").read_text(encoding="utf-8")]
html = (f'<!DOCTYPE html>\n<html><head><meta charset="utf-8"><title>{D.name}</title>\n'
        '<style>html,body{margin:0;background:#000}canvas{display:block;max-width:100vw;max-height:100vh}</style></head>\n'
        f'<body><canvas id="c" width="{w}" height="{h}"></canvas>\n<script>\n' + "\n".join(parts) + "\n</script></body></html>\n")
(D / "video.html").write_text(html, encoding="utf-8")
print(f"built {D / 'video.html'} ({w}x{h})")
