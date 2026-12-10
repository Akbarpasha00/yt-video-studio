"""Scaffold a project:  python engine/new.py projects/my-topic --format short|long [--voice te-IN-MohanNeural]"""
import argparse, pathlib
from common import save

ap = argparse.ArgumentParser()
ap.add_argument("dir"); ap.add_argument("--format", choices=["short", "long"], default="short")
ap.add_argument("--voice", default="te-IN-ShrutiNeural"); ap.add_argument("--rate")
a = ap.parse_args()
d = pathlib.Path(a.dir); d.mkdir(parents=True, exist_ok=True)
if (d / "config.json").exists():
    raise SystemExit(f"{d} already has a project; not overwriting")
save(d / "config.json", {"format": a.format, "voice": a.voice, "rate": a.rate or ("+12%" if a.format == "short" else "+5%"),
                         "keywords": ["బాధ్యత"], "chapters": {"1": "అధ్యాయం శీర్షిక"} if a.format == "long" else {}})
save(d / "script.json", [{"ch": 1, "id": "hook", "text": "ఇక్కడ మొదటి వాక్యం. హుక్ మొదటి 1.5 సెకన్లలో రావాలి!"},
                         {"ch": 1, "id": "cta", "text": "మీ అభిప్రాయం కామెంట్‌లో చెప్పండి."}])
safe = "x 70-910, y 280-1560" if a.format == "short" else "stage y 110-860, captions below"
(d / "scenes.js").write_text(f"""/* Scenes for this project. One SC.<id> per paragraph id in script.json.
   Each is (t, p) => draw the frame at absolute time t; p = paragraph {{s,e,tok}}.
   Time a reveal to a spoken word with tw('<id>','<part of word>') . Safe area: {safe}.
   Helpers from templates/kit.js: pop, inn, txt, grp, panel, chip, stamp, burst, marker-like arrow, icon/IC.*, carTop, carSide, euRing ... */
const SC={{}};
SC.hook=(t,p)=>{{
  grp(CX,CY-200,pop(t,p.s),1,()=>txt('హుక్',0,0,120,C.white,{{glow:30,gc:C.cyan}}));
  stamp(t,tw('hook','సెకన్లలో'),CX,CY+150,'1.5 సె.',C.amber);
}};
SC.cta=(t,p)=>{{
  chip(t,tw('cta','కామెంట్‌లో')-.1,CX,CY,'కామెంట్‌లో చెప్పండి',C.amber,{{sz:44}});
}};
""", encoding="utf-8")
print(f"created {d}: edit script.json and scenes.js, then run engine/voice.py {d}")
