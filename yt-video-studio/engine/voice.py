"""Narrate script.json with a Microsoft neural voice (edge-tts), one clip per paragraph, with word timings.
   python engine/voice.py PROJECT      -> vo/pNN.mp3, voice.wav, timing.json (+ caption tokens)
Sends only the script text to Microsoft's TTS service."""
import asyncio, re, subprocess
import edge_tts
from common import project, load, save

D, CFG = project()
SHORT = CFG["format"] == "short"
GAP, CH_GAP, LEAD = (0.28, 0.28, 0.1) if SHORT else (0.45, 2.6, 0.6)   # pause between paragraphs / chapters, lead-in
paras = load(D / "script.json")
(D / "vo").mkdir(exist_ok=True)

async def gen(i, p):
    c = edge_tts.Communicate(p["text"], CFG["voice"], rate=CFG["rate"], boundary="WordBoundary")
    audio, words = bytearray(), []
    async for ch in c.stream():
        if ch["type"] == "audio": audio += ch["data"]
        elif ch["type"] == "WordBoundary":
            words.append({"w": ch["text"], "s": ch["offset"] / 1e7, "e": (ch["offset"] + ch["duration"]) / 1e7})
    f = D / "vo" / f"p{i:02d}.mp3"; f.write_bytes(audio); return f, words

def dur(f):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)],
                                capture_output=True, text=True).stdout)

core = lambda s: re.sub(r"[^\w]", "", s)
def tokens(text, words, start):
    """Map each word of the script (with punctuation) to a time, via a character stream of the spoken words."""
    chars = []
    for w in words:
        c = core(w["w"]); n = max(1, len(c))
        for i, ch in enumerate(c):
            chars.append((ch, w["s"] + (w["e"] - w["s"]) * i / n, w["s"] + (w["e"] - w["s"]) * (i + 1) / n))
    stream, pos, out, bad = "".join(c[0] for c in chars), 0, [], 0
    for tk in text.split():
        c = core(tk)
        if not c: continue
        k = stream.find(c, pos)
        if k < 0 or k - pos > 6:
            bad += 1; prev = out[-1]["e"] if out else start
            out.append({"w": tk, "s": prev, "e": prev + .3}); continue
        out.append({"w": tk, "s": round(chars[k][1], 3), "e": round(chars[k + len(c) - 1][2], 3)}); pos = k + len(c)
    return out, bad

async def main():
    t, out, parts, bad = LEAD, [], [], 0
    for i, p in enumerate(paras):
        f, words = await gen(i, p)
        if i and p["ch"] != paras[i - 1]["ch"]: t += CH_GAP - GAP
        d = dur(f)
        ws = [{"w": w["w"], "s": round(t + w["s"], 3), "e": round(t + w["e"], 3)} for w in words]
        tok, b = tokens(p["text"], ws, t); bad += b
        out.append({"id": p["id"], "ch": p["ch"], "s": round(t, 3), "e": round(t + d, 3), "words": ws, "tok": tok})
        parts.append((f, t)); t += d + GAP
        print(f"{p['id']:12s} {d:6.2f}s  words={len(words)}", flush=True)
    total = t + (0.8 if SHORT else 1.5)
    inputs, filt = [], []
    for k, (f, s) in enumerate(parts):
        inputs += ["-i", str(f)]; filt.append(f"[{k}]aresample=44100,adelay={int(s*1000)}:all=1[a{k}]")
    filt.append("".join(f"[a{k}]" for k in range(len(parts))) + f"amix=inputs={len(parts)}:normalize=0,apad,atrim=0:{total:.3f}[o]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", ";".join(filt), "-map", "[o]", "-ac", "1",
                    "-ar", "44100", str(D / "voice.wav")], check=True)
    save(D / "timing.json", {"duration": total, "paras": out})
    print(f"total {total:.1f}s, caption words not matched to audio: {bad}")

asyncio.run(main())
