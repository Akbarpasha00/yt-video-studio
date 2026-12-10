"""Synthesize SFX (no samples needed) and mix them under the voice -> mix.wav"""
import json, wave, sys, pathlib
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent
SR = 44100
rng = np.random.default_rng(7)

def read(p):
    with wave.open(str(p)) as w:
        x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
        if w.getnchannels() == 2: x = x.reshape(-1, 2).mean(1)
        assert w.getframerate() == SR
    return x

def tt(d): return np.arange(int(d * SR)) / SR

def whoosh():
    t = tt(.5); x = rng.standard_normal(len(t)); y = np.zeros_like(x)
    c = .02 + .3 * np.sin(np.linspace(0, np.pi, len(t))) ** 2; acc = 0.0
    for i in range(len(x)): acc += c[i] * (x[i] - acc); y[i] = acc
    y *= np.sin(np.linspace(0, np.pi, len(t))) ** 2
    return y / np.abs(y).max()

def pop():
    t = tt(.12); f = 300 + 700 * np.exp(-t * 40)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 35)

def tick():
    t = tt(.03); return np.sin(2 * np.pi * 2600 * t) * np.exp(-t * 250)

def stamp():
    t = tt(.4); low = np.sin(2 * np.pi * np.cumsum(55 + 60 * np.exp(-t * 30)) / SR) * np.exp(-t * 9)
    nz = np.convolve(rng.standard_normal(len(t)), np.ones(10) / 10, "same") * np.exp(-t * 45) * 1.5
    y = low + nz; return y / np.abs(y).max()

def ding():
    t = tt(.9); y = (np.sin(2*np.pi*1320*t) + .5*np.sin(2*np.pi*1980*t) + .25*np.sin(2*np.pi*2640*t)) * np.exp(-t * 5)
    return y / np.abs(y).max()

BANK = {"whoosh": (whoosh(), .30), "pop": (pop(), .30), "tick": (tick(), .18),
        "stamp": (stamp(), .45), "ding": (ding(), .22)}

voice = read(ROOT / "vo" / "voice.wav"); voice = voice / np.abs(voice).max() * .9
sfx = json.load(open(ROOT / "sfx.json"))
dur = len(voice) / SR + .5
mix = np.zeros(int(dur * SR) + SR, np.float32); mix[:len(voice)] += voice
for e in sfx:
    s, g = BANK[e["ty"]]; i = int(e["t"] * SR)
    seg = s[: max(0, len(mix) - i)] * g * e.get("g", 1)
    mix[i:i + len(seg)] += seg
mix = mix[: int(dur * SR)]
pk = np.abs(mix).max()
if pk > .98: mix *= .98 / pk
with wave.open(str(ROOT / "mix.wav"), "w") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
print("mix.wav", round(dur, 2), "s,", len(sfx), "sfx")
