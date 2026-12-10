"""Tile PROJECT/stills/*.png into contact sheets for a quick visual check -> PROJECT/stills/sheet_N.png
   python engine/sheet.py PROJECT"""
import subprocess
from common import project, size

D, CFG = project()
w, h = size(CFG)
cols, rows = (3, 3) if w > h else (6, 3)
tw_, th = (640, 360) if w > h else (360, 640)
files = sorted((D / "stills").glob("t*.png")); per = cols * rows
for i in range(0, len(files), per):
    batch = files[i:i + per]; r = -(-len(batch) // cols)
    lst = D / "stills" / "_list.txt"
    lst.write_text("".join(f"file '{f.as_posix()}'\n" for f in batch))
    out = D / "stills" / f"sheet_{i // per}.png"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lst), "-vf",
                    f"scale={tw_}:{th},tile={cols}x{r}", "-frames:v", "1", str(out)], check=True)
    lst.unlink(); print(out)
