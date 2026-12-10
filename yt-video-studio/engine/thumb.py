"""Render the project's thumbnail: calls window.thumb() (define your own in scenes.js to override the frame's default)
   python engine/thumb.py PROJECT OUT.png   -> 1280x720 (long) or 1080x1920 (short)"""
import base64, subprocess, sys, pathlib
from playwright.sync_api import sync_playwright
from common import project, size, load

D, CFG = project(); w, h = size(CFG); out = pathlib.Path(sys.argv[2]).resolve()
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome"); pg = b.new_page(viewport={"width": w, "height": h})
    pg.goto((D / "video.html").as_uri()); pg.evaluate("d => setTiming(d)", load(D / "timing.json"))
    data = pg.evaluate("() => { thumb(); return document.getElementById('c').toDataURL('image/png'); }"); b.close()
tmp = out.with_suffix(".full.png"); tmp.write_bytes(base64.b64decode(data.split(",")[1]))
scale = "1280:720" if w > h else "1080:1920"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-vf", f"scale={scale}:flags=lanczos", str(out)], check=True)
tmp.unlink(); print("thumbnail", out)
