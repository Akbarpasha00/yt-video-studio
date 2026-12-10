"""Word timestamps (faster-whisper) + per-frame mouth/loudness track -> timing.json"""
import json, sys, wave, struct, math, os
from faster_whisper import WhisperModel

audio = sys.argv[1]
out = sys.argv[2]
model = WhisperModel("base.en", device="cpu", compute_type="int8",
                     download_root=r"D:\Tools\whisper-models")
import subprocess, numpy as np
pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", audio, "-ar", "16000", "-ac", "1",
                      "-f", "s16le", "-"], capture_output=True, check=True).stdout
arr = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768
segs, _ = model.transcribe(arr, word_timestamps=True, language="en",
                           initial_prompt="Comment BRAIN for part two.")
words = []
for s in segs:
    for w in s.words:
        words.append({"w": w.word.strip(), "s": round(w.start, 3), "e": round(w.end, 3)})

# loudness per frame at 30 fps
with wave.open(audio) as wf:
    sr, n = wf.getframerate(), wf.getnframes()
    data = struct.unpack("<%dh" % n, wf.readframes(n))
hop = sr // 30
env = []
for i in range(0, n, hop):
    chunk = data[i:i + hop]
    rms = math.sqrt(sum(x * x for x in chunk) / max(1, len(chunk))) / 32768
    env.append(rms)
peak = max(env) or 1
env = [round(min(1, v / peak * 1.4), 3) for v in env]
json.dump({"duration": n / sr, "words": words, "loud": env}, open(out, "w"), indent=0)
print(len(words), "words;", " ".join(w["w"] for w in words))
