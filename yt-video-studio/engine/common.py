"""Shared helpers: a *project* is a folder with config.json, script.json and scenes.js."""
import json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SIZES = {"long": (1920, 1080), "short": (1080, 1920)}
DEFAULTS = {"format": "short", "voice": "te-IN-ShrutiNeural", "rate": "+5%", "keywords": [], "chapters": {},
            "chapterLabel": "అధ్యాయం", "pad": 0.045}

def project(argv_index=1):
    if len(sys.argv) <= argv_index:
        sys.exit(f"usage: python {pathlib.Path(sys.argv[0]).name} PROJECT_DIR ...")
    d = pathlib.Path(sys.argv[argv_index]).resolve()
    if not (d / "config.json").exists():
        sys.exit(f"{d} has no config.json (create one with engine/new.py)")
    cfg = {**DEFAULTS, **json.loads((d / "config.json").read_text(encoding="utf-8"))}
    return d, cfg

def size(cfg):
    return SIZES[cfg["format"]]

def load(p):
    return json.loads(pathlib.Path(p).read_text(encoding="utf-8"))

def save(p, obj):
    pathlib.Path(p).write_text(json.dumps(obj, ensure_ascii=False, indent=1), encoding="utf-8")
