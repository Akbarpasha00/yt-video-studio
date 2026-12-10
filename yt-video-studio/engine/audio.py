"""Mix narration + synthesized sound effects + a quiet synthesized ambient pad (ducked under speech) -> PROJECT/mix.wav
   No samples and no licensed music: everything is generated here.   python engine/audio.py PROJECT"""
import json, wave
import numpy as np
from common import project

D, CFG = project()
SR = 44100; rng = np.random.default_rng(3)
def tt(d): return np.arange(int(d * SR)) / SR
def onepole(x, c):
    y = np.empty_like(x); acc = 0.0
    for i in range(len(x)): acc += c[i] * (x[i] - acc); y[i] = acc
    return y
def whoosh():
    t = tt(.55); y = onepole(rng.standard_normal(len(t)), .02 + .25 * np.sin(np.linspace(0, np.pi, len(t))) ** 2)
    y *= np.sin(np.linspace(0, np.pi, len(t))) ** 2; return y / np.abs(y).max()
def pop():
    t = tt(.1); return np.sin(2 * np.pi * np.cumsum(350 + 500 * np.exp(-t * 40)) / SR) * np.exp(-t * 38)
def stamp():
    t = tt(.35); y = np.sin(2 * np.pi * np.cumsum(60 + 50 * np.exp(-t * 30)) / SR) * np.exp(-t * 10)
    y += np.convolve(rng.standard_normal(len(t)), np.ones(12) / 12, "same") * np.exp(-t * 40); return y / np.abs(y).max()
def swell():
    t = tt(2.2); y = sum(np.sin(2 * np.pi * 220 * 2 ** (s / 12) * t) for s in (0, 4, 7)) * np.sin(np.linspace(0, np.pi, len(t))) ** 2
    return y / np.abs(y).max()
def ding():
    t = tt(.8); y = (np.sin(2*np.pi*1320*t) + .5*np.sin(2*np.pi*1980*t)) * np.exp(-t * 5); return y / np.abs(y).max()
short = CFG["format"] == "short"
BANK = {"whoosh": (whoosh(), .22 if short else .16), "pop": (pop(), .2 if short else .14), "stamp": (stamp(), .32 if short else .26),
        "swell": (swell(), .12), "ding": (ding(), .2)}

with wave.open(str(D / "voice.wav")) as w:
    voice = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
voice = voice / np.abs(voice).max() * .9
n = len(voice); mix = voice.copy()
for e in json.load(open(D / "sfx.json")):
    if e["ty"] not in BANK: continue
    s, g = BANK[e["ty"]]; i = int(e["t"] * SR); seg = s[: max(0, n - i)] * g; mix[i:i + len(seg)] += seg
t = np.arange(n) / SR; chords = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]   # Am F C G
pad = np.zeros(n, np.float32); L = 8.0
for k in range(int(n / SR / L) + 1):
    a, b = int(k * L * SR), min(n, int((k + 1) * L * SR + SR))
    if a >= n: break
    st = t[a:b] - k * L; env = np.clip(st / 2, 0, 1) * np.clip((L + 1 - st) / 2, 0, 1)
    for m in chords[k % 4]:
        f = 440 * 2 ** ((m - 69) / 12); pad[a:b] += (np.sin(2 * np.pi * f * st) + .3 * np.sin(4 * np.pi * f * st)) * env
pad /= np.abs(pad).max() or 1
env_v = np.convolve(np.abs(voice), np.ones(4410) / 4410, "same"); duck = 1 - .5 * np.clip(env_v / (env_v.max() * .3), 0, 1)
mix += pad * float(CFG["pad"]) * duck
pk = np.abs(mix).max(); mix *= .97 / pk if pk > .97 else 1
with wave.open(str(D / "mix.wav"), "w") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print(f"mix.wav {n / SR:.1f}s")
