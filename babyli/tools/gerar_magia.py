# Gera babyli/som/magia.mp3: uma nota de caixinha de música por letra do nome (a cada 0,13 s) e um brilho no final.
import numpy as np, os, subprocess, wave
R, DUR = 44100, 2.4; x = np.zeros(int(R * DUR)); sorte = np.random.default_rng(7)
def nota(t, f, vol, cauda):
    n = int(R * min(DUR - t, cauda * 5)); s = np.arange(n) / R
    y = sum(a * np.sin(2 * np.pi * f * h * s) * np.exp(-s / (cauda * d)) for h, a, d in ((1, 1, 1), (2, .28, .6), (3.01, .16, .35), (5.4, .07, .15)))
    y *= np.minimum(1, s / .003); i = int(R * t); x[i:i + n] += vol * y
for k, f in enumerate((783.99, 1046.5, 1174.66, 1318.51, 1567.98, 2093.0)): nota(.02 + k * .13, f, .5, .28)   # sol dó ré mi sol dó
for f in (1046.5, 1318.51, 1567.98): nota(.82, f, .26, .45)                                                     # acorde final
for k in range(14): nota(.8 + k * .055, 2093 * 2 ** (sorte.choice([0, 2, 4, 7, 9, 12]) / 12), .07 * (1 - k / 18), .12)  # brilho
for atraso, g in ((.031, .16), (.067, .11), (.113, .07)): d = int(R * atraso); x[d:] += g * x[:-d]
x[-R // 3:] *= np.linspace(1, 0, R // 3); x *= .6 / np.abs(x).max()
raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); w = "/tmp/magia.wav"
with wave.open(w, "wb") as a: a.setnchannels(1); a.setsampwidth(2); a.setframerate(R); a.writeframes((x * 32767).astype("<i2").tobytes())
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", w, "-b:a", "96k", os.path.join(raiz, "som", "magia.mp3")], check=True)
