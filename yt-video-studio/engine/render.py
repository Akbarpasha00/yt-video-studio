"""Render a built project with Chrome (Playwright, channel=chrome: no extra browser download).
   python engine/render.py PROJECT info                    -> missing word cues, sfx.json, chapter timestamps
   python engine/render.py PROJECT stills [t1,t2,...]      -> PROJECT/stills/*.png (default: 3 per paragraph)
   python engine/render.py PROJECT video OUT.mp4 [WORKERS] [HEIGHT]  -> parallel segments + concat + mix.wav"""
import json, sys, os, base64, subprocess, math, pathlib, shutil
from concurrent.futures import ProcessPoolExecutor
from common import project, size, load, save

FPS = 30
GRAB = "t => { render(t); return document.getElementById('c').toDataURL('image/%s', 0.92); }"

def open_page(p, D, wh):
    b = p.chromium.launch(channel="chrome")
    pg = b.new_page(viewport={"width": wh[0], "height": wh[1]})
    pg.goto((D / "video.html").as_uri())
    errors = []; pg.on("pageerror", lambda e: errors.append(str(e)))
    info = pg.evaluate("d => setTiming(d)", load(D / "timing.json"))
    return b, pg, info

def seg(args):
    D, wh, a, b_, out, h = args
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b, pg, _ = open_page(p, pathlib.Path(D), wh)
        crf = "18" if h >= min(wh) else "23"
        ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-vcodec", "mjpeg", "-framerate", str(FPS), "-i", "-",
                               "-vf", f"scale=-2:{h}:flags=lanczos", "-c:v", "libx264", "-preset", "medium", "-crf", crf,
                               "-pix_fmt", "yuv420p", out], stdin=subprocess.PIPE)
        for f in range(a, b_):
            ff.stdin.write(base64.b64decode(pg.evaluate(GRAB % "jpeg", f / FPS).split(",")[1]))
        ff.stdin.close(); ff.wait(); b.close()
    return out

if __name__ == "__main__":
    from playwright.sync_api import sync_playwright
    D, CFG = project(); wh = size(CFG); mode = sys.argv[2]
    with sync_playwright() as p:
        b, pg, info = open_page(p, D, wh)
        save(D / "sfx.json", info["sfx"])
        if mode == "info":
            print("missing word cues:", info["missing"] or "none"); print("sound effects:", len(info["sfx"]))
            print(f"duration: {info['dur']:.1f}s")
            for c in info.get("chapters", []): print(f"{int(c['t']//60)}:{int(c['t']%60):02d} {c['title']}")
        elif mode == "stills":
            out = D / "stills"; shutil.rmtree(out, ignore_errors=True); out.mkdir()
            tl = load(D / "timing.json")
            times = [float(x) for x in sys.argv[3].split(",")] if len(sys.argv) > 3 else \
                [round(x, 2) for q in tl["paras"] for x in (q["s"] + 1.2, (q["s"] + q["e"]) / 2, q["e"] - .3)]
            for t in times:
                (out / f"t{t:07.2f}.png").write_bytes(base64.b64decode(pg.evaluate(GRAB % "png", t).split(",")[1]))
            print("stills:", len(times), "->", out)
        b.close()
    if mode == "video":
        out = pathlib.Path(sys.argv[3]).resolve(); out.parent.mkdir(parents=True, exist_ok=True)
        k = int(sys.argv[4]) if len(sys.argv) > 4 else max(1, min(4, (os.cpu_count() or 2) // 2))
        h = int(sys.argv[5]) if len(sys.argv) > 5 else wh[1]
        if not (D / "mix.wav").exists(): sys.exit("run engine/audio.py first")
        work = out.parent / f"_work_{out.stem}"; work.mkdir(exist_ok=True)
        n = math.ceil(info["dur"] * FPS); cuts = [round(n * i / k) for i in range(k + 1)]
        jobs = [(str(D), wh, cuts[i], cuts[i + 1], str(work / f"seg{i}.mp4"), h) for i in range(k)]
        with ProcessPoolExecutor(k) as ex:
            for r in ex.map(seg, jobs): print("segment done", pathlib.Path(r).name, flush=True)
        lst = work / "list.txt"; lst.write_text("".join(f"file '{j[4]}'\n" for j in jobs))
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lst), "-i", str(D / "mix.wav"),
                        "-af", "loudnorm=I=-14:TP=-1:LRA=11", "-ar", "48000", "-c:v", "copy", "-c:a", "aac", "-b:a", "256k",
                        "-shortest", "-movflags", "+faststart", str(out)], check=True)
        shutil.rmtree(work, ignore_errors=True)
        print("done", out)
