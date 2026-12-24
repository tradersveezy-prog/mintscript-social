"""MintScript original music beds (composed in code, owned by MintScript, no licence needed).
Usage: python3 compose.py OUTDIR  -> writes one 44.1 kHz stereo WAV per mood, ~12 s each."""
import sys, numpy as np
from scipy.signal import butter, sosfilt
SR = 44100
rng = np.random.default_rng(7)
f = lambda m: 440 * 2 ** ((m - 69) / 12)
def t(d): return np.arange(int(d * SR)) / SR
def env(n, a, r, sus=1.0):
    e = np.ones(n) * sus; ai = min(n, int(a * SR)); ri = min(n, int(r * SR))
    e[:ai] = np.linspace(0, sus, ai); e[n - ri:] *= np.linspace(1, 0, ri); return e
def lp(x, fc, o=2): return sosfilt(butter(o, fc, 'low', fs=SR, output='sos'), x)
def hp(x, fc, o=2): return sosfilt(butter(o, fc, 'high', fs=SR, output='sos'), x)
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)
def epiano(m, d, v=.3):
    x = t(d); fr = f(m)
    s = sum(a * np.sin(2*np.pi*fr*k*x) for k, a in [(1,1),(2,.35),(3,.12),(4,.05)])
    return v * s * np.exp(-x * 2.2) * (1 + .06*np.sin(2*np.pi*5*x)) * env(len(x), .005, .08)
def bell(m, d, v=.18):
    x = t(d); fr = f(m)
    s = np.sin(2*np.pi*fr*x) + .4*np.sin(2*np.pi*fr*2.76*x)*np.exp(-x*6) + .2*np.sin(2*np.pi*fr*5.4*x)*np.exp(-x*10)
    return v * s * np.exp(-x * 3) * env(len(x), .002, .05)
def pluck(m, d, v=.16):
    x = t(d); fr = f(m); s = sum(np.sin(2*np.pi*fr*k*x)/k for k in range(1, 7))
    return v * lp(s * np.exp(-x * 9), 3500) * env(len(x), .002, .03)
def pad(ms, d, v=.07, fc=1400):
    x = t(d); s = np.zeros(len(x))
    for m in ms:
        for det in (-.07, 0, .07):
            fr = f(m + det); s += sum(np.sin(2*np.pi*fr*k*x)/k for k in range(1, 6))
    return v * lp(s / len(ms), fc) * env(len(x), d*.3, d*.3)
def bass(m, d, v=.32):
    x = t(d); return v * (np.sin(2*np.pi*f(m)*x) + .2*np.sin(4*np.pi*f(m)*x)) * env(len(x), .01, .1) * np.exp(-x*.8)
def kick(v=.55):
    x = t(.35); ph = 2*np.pi*np.cumsum(45 + 90*np.exp(-x*30)) / SR; return v * np.sin(ph) * np.exp(-x*9)
def hat(v=.05): x = t(.06); return v * hp(rng.standard_normal(len(x)), 7000) * np.exp(-x*70)
def snare(v=.12): x = t(.2); return v * bp(rng.standard_normal(len(x)), 900, 5000) * np.exp(-x*22)
def shaker(v=.03): x = t(.09); return v * hp(rng.standard_normal(len(x)), 5000) * np.exp(-x*40) * env(len(x), .02, .02)
class Track:
    def __init__(s, dur): s.L = np.zeros(int(dur*SR) + SR*3); s.R = s.L.copy(); s.dur = dur
    def add(s, sig, at, pan=0.0):
        i = int(at*SR); j = min(len(s.L), i + len(sig)); sig = sig[:j-i]
        s.L[i:j] += sig * np.sqrt((1-pan)/2) * 1.41; s.R[i:j] += sig * np.sqrt((1+pan)/2) * 1.41
    def render(s, verb=.25, path=None):
        ir_t = t(2.2); ir = rng.standard_normal(len(ir_t)) * np.exp(-ir_t*2.6); ir = lp(ir, 5000) / np.sqrt(np.sum(ir**2))
        out = []
        for ch in (s.L, s.R):
            wet = np.convolve(ch, ir)[:len(ch)]; out.append(ch + verb*wet)
        y = np.stack(out, 1)[:int(s.dur*SR)]
        y = hp(y.T, 30).T; y *= 10**(-3/20) / np.max(np.abs(y))
        n = len(y); fi, fo = int(.3*SR), int(1.5*SR)
        y[:fi] *= np.linspace(0,1,fi)[:,None]; y[n-fo:] *= np.linspace(1,0,fo)[:,None]
        import wave
        with wave.open(path, 'wb') as w:
            w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype(np.int16).tobytes())
def holiday_warm(path):  # warm, gentle, festive: epiano + bells + soft shaker, 72 bpm, C major I-vi-IV-V
    b = 60/72; tr = Track(13.3)
    prog = [([48,55,64,67],[72,76,79,84]), ([45,52,60,64],[69,72,76,81]), ([41,53,57,60],[69,72,77,81]), ([43,50,59,62],[67,71,74,79])]
    for i,(ch,arp) in enumerate(prog):
        t0 = i*4*b
        for k,m in enumerate(ch): tr.add(epiano(m, 4*b, .22), t0 + k*.02, -.2)
        tr.add(pad([m+12 for m in ch[1:]], 4*b, .05, 1800), t0)
        for e in range(8): tr.add(bell(arp[[0,1,2,3,2,1,2,3][e]], 1.2, .11), t0 + e*b/2, .35)
        for e in range(8): tr.add(shaker(.012 if e%2 else .018), t0 + e*b/2, .5)
    tr.render(.35, path)
def focus_lofi(path):  # calm, focused: education / explainers. 80 bpm Fmaj7-Em7-Dm7-Cmaj7 with soft drums
    b = 60/80; tr = Track(12.0)
    prog = [[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]]
    for i,ch in enumerate(prog):
        t0 = i*4*b
        for k,m in enumerate(ch): tr.add(epiano(m+12, 2*b, .16), t0 + k*.015, -.25); tr.add(epiano(m+12, 2*b, .12), t0 + 2.5*b + k*.015, -.25)
        tr.add(bass(ch[0]-12, 3*b), t0); tr.add(bass(ch[0]-12, b, .22), t0 + 3*b)
        for q in (0, 2.5): tr.add(kick(.45), t0 + q*b)
        for q in (1, 3): tr.add(snare(.08), t0 + q*b, .1)
        for e in range(8): tr.add(hat(.035 if e%2 else .05), t0 + e*b/2 + (.03 if e%2 else 0), .3)
    crackle = np.zeros(int(12*SR)); idx = rng.integers(0, len(crackle), 400); crackle[idx] = rng.uniform(-.05, .05, 400)
    tr.add(lp(crackle, 4000) + .004*lp(rng.standard_normal(len(crackle)), 2000), 0)
    tr.render(.2, path)
def drive_promo(path):  # confident, forward: promo / product. 108 bpm Dm-Bb-F-C, plucked arps, four-on-floor
    b = 60/108; tr = Track(12.0)
    prog = [[50,57,62,65],[46,53,58,62],[53,57,60,65],[48,55,60,64]]
    for rep in range(2):
        for i,ch in enumerate(prog):
            t0 = (rep*4 + i)*4*b
            if t0 > 12: break
            tr.add(pad([m+12 for m in ch], 4*b, .045, 2200), t0)
            arp = [ch[1]+12, ch[2]+12, ch[3]+12, ch[2]+12]
            for e in range(16): tr.add(pluck(arp[e%4], .35, .12 if e%4 else .15), t0 + e*b/4, .3 if e%2 else -.3)
            for q in range(4): tr.add(kick(.5 if rep else .35), t0 + q*b); tr.add(hat(.04), t0 + q*b + b/2, .2)
            if rep: [tr.add(snare(.1), t0 + q*b, -.1) for q in (1,3)]
            for q in range(4): tr.add(bass(ch[0]-12, b*.9, .26), t0 + q*b)
    tr.render(.22, path)
def reflective_pad(path):  # steady, thoughtful: market data / news / outlook. 90 bpm Em-C-G-D pad + sparse piano + pulse
    b = 60/90; tr = Track(12.0)
    prog = [[52,59,64,67],[48,55,64,67],[43,55,59,62],[50,57,62,66]]
    mel = [76, 74, 71, 74]
    for i,ch in enumerate(prog):
        t0 = i*4*b*1.125
        tr.add(pad(ch, 4.5*b, .07, 1200), t0)
        tr.add(epiano(mel[i], 2*b, .18), t0 + b, .2); tr.add(epiano(mel[i]-5, 2*b, .12), t0 + 2.5*b, .2)
        for q in range(4): tr.add(kick(.22), t0 + q*b*1.125)
        tr.add(bass(ch[0]-12, 4*b, .2), t0)
    tr.render(.4, path)
if __name__ == '__main__':
    import os; out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    for fn in (holiday_warm, focus_lofi, drive_promo, reflective_pad): fn(os.path.join(out, fn.__name__ + '.wav')); print('wrote', fn.__name__)
