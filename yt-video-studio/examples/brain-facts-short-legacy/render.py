"""render.py stills OUTDIR            -> PNG stills at each section start+0.6 and middle
   render.py video OUT.mp4 HEIGHT AUDIO -> frames piped into ffmpeg (HEIGHT 1920 = final)
Always writes sfx.json (the sound-effect timeline from the page)."""
import json, sys, os, base64, subprocess, math, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent
mode, out = sys.argv[1], sys.argv[2]
timing = json.load(open(ROOT / "timing.json"))

with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome")
    pg = b.new_page(viewport={"width": 1080, "height": 1920})
    pg.goto((ROOT / "reel.html").as_uri())
    info = pg.evaluate("d => setTiming(d)", timing)
    json.dump(info["sfx"], open(ROOT / "sfx.json", "w"), indent=0)
    grab = "t => { render(t); return document.getElementById('c').toDataURL('image/%s', 0.93); }"

    if mode == "stills":
        os.makedirs(out, exist_ok=True)
        S = info["S"] + [info["dur"]]
        times = [0.0]
        for a, c in zip(S, S[1:]):
            times += [a + 0.6, (a + c) / 2, c - 0.25]
        if len(sys.argv) > 3:
            times = [float(x) for x in sys.argv[3].split(",")]
        for t in times:
            data = pg.evaluate(grab % "png", t)
            open(os.path.join(out, f"t{t:06.2f}.png"), "wb").write(base64.b64decode(data.split(",")[1]))
        print("stills:", len(times))
    else:
        h, audio = int(sys.argv[3]), sys.argv[4]
        final = h >= 1920
        n = math.ceil(info["dur"] * 30)
        cmd = ["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-vcodec", "mjpeg", "-framerate", "30", "-i", "-",
               "-i", audio, "-af", "loudnorm=I=-14:TP=-1:LRA=11", "-ar", "48000",
               "-vf", f"scale=-2:{h}:flags=lanczos", "-c:v", "libx264", "-preset", "slow" if final else "veryfast",
               "-crf", "17" if final else "23", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "256k",
               "-shortest", "-movflags", "+faststart", out]
        ff = subprocess.Popen(cmd, stdin=subprocess.PIPE)
        for f in range(n):
            data = pg.evaluate(grab % "jpeg", f / 30)
            ff.stdin.write(base64.b64decode(data.split(",")[1]))
            if f % 150 == 0:
                print("frame", f, "/", n, flush=True)
        ff.stdin.close(); ff.wait()
        print("done", out, ff.returncode)
    b.close()
