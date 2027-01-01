// PnL post template (approved in chat, 1 Jan 2027): one headline, the setup card over the result card, one CTA, one line of fine print.
// Usage: node pnl-template.js TRADE_CARD_FOLDER "Line one|Line two|Punch." OUTDIR
//   e.g. node pnl-template.js ../trade-cards/2027-01-01_ZEC_long_c9395186 "The trade idea came in.|We took it.|Profit." /tmp/out
// Writes x_2400x1350.png and instagram_1080x1080.png. The last headline segment is the big gradient punchline.
// Cards are used whole from trade-cards/ (see its README); only the empty lower part of call.png is trimmed.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const [T, HEAD, OUT] = process.argv.slice(2);
const F = path.join(__dirname, 'node_modules/@fontsource');
const ff = (fam, dir, w) => `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`${F}/${dir}/files/${dir}-latin-${w}-normal.woff2`).toString('base64')}) format('woff2');}`;
const FONTS = ff('Archivo','archivo',900)+ff('Inter','inter',400)+ff('Inter','inter',600);
fs.mkdirSync(OUT, { recursive: true });
// trim call.png at the start of its largest empty band (the gap above the card footer)
const trimmed = path.join(OUT, '_call_trim.png');
execFileSync('python3', ['-c', `
import sys
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGB'); w,h=im.size; g=im.convert('L')
rows=[max(g.crop((int(w*.03),y,int(w*.97),y+1)).getextrema())-min(g.crop((int(w*.03),y,int(w*.97),y+1)).getextrema())<18 for y in range(h)]
best=None;s=None
for y,e in enumerate(rows+[False]):
    if e and s is None: s=y
    if not e and s is not None:
        if y-s>h*.08 and (best is None or y-s>best[1]-best[0]): best=(s,y)
        s=None
cut=best[0]+int(h*.02) if best else h
im.crop((0,0,w,min(h,cut))).save(sys.argv[2])`, path.join(T, 'call.png'), trimmed]);
const b64 = (f) => `data:image/png;base64,${fs.readFileSync(f).toString('base64')}`;
const LOGO = b64(path.join(__dirname, '../assets/mintscript-logo-keyed.png')), CALL = b64(trimmed), RES = b64(path.join(T, 'outcome.png'));
const parts = HEAD.split('|'), punch = parts.pop();
const mint='#2FD98A', purple='#A98EFA';
const css = `${FONTS}*{margin:0;padding:0;box-sizing:border-box}html,body{background:#0B0C12;color:#F3F2F7;font-family:'Inter';overflow:hidden;position:relative}
.g{position:absolute;border-radius:50%;filter:blur(120px);background:rgba(47,217,138,.10)}
.h{position:absolute;font-family:'Archivo';font-weight:900;line-height:.98;letter-spacing:-.035em}
.grad{display:inline-block;background:linear-gradient(90deg,${mint},${purple});-webkit-background-clip:text;background-clip:text;color:transparent;line-height:1.15}
.cta{position:absolute;font-weight:600;background:${mint};color:#0B0C12;border-radius:12px}
.fine{position:absolute;color:#5d6273}
.card{position:absolute;border-radius:22px;overflow:hidden;box-shadow:0 40px 100px rgba(0,0,0,.7),0 0 0 1.5px rgba(255,255,255,.07)}.card img{display:block;width:100%}`;
const FINE = "Desk result. Past results don't guarantee future ones.", CTA = 'Join the Discord to find out more';
const X = `<!doctype html><html><head><meta charset="utf-8"><style>${css}html,body{width:1600px;height:900px}</style></head><body>
<div class="g" style="width:700px;height:700px;right:-200px;top:-260px"></div>
<img src="${LOGO}" style="position:absolute;left:80px;top:66px;height:40px">
<div class="h" style="left:78px;top:290px;font-size:80px;max-width:760px">${parts.join('<br>')}<br><span class="grad" style="font-size:118px">${punch}</span></div>
<span class="cta" style="left:80px;top:720px;font-size:22px;padding:15px 26px">${CTA}</span>
<p class="fine" style="left:80px;top:836px;font-size:13px">${FINE}</p>
<div class="card" style="left:930px;top:70px;width:600px"><img src="${RES}"></div>
<div class="card" style="left:690px;top:520px;width:420px;z-index:2"><img src="${CALL}"></div></body></html>`;
const IG = `<!doctype html><html><head><meta charset="utf-8"><style>${css}html,body{width:1080px;height:1080px}</style></head><body>
<div class="g" style="width:600px;height:600px;right:-180px;top:-220px"></div>
<img src="${LOGO}" style="position:absolute;left:60px;top:58px;height:34px">
<div class="h" style="left:58px;top:140px;font-size:56px;max-width:500px">${parts.join('<br>')}<br><span class="grad" style="font-size:92px">${punch}</span></div>
<span class="cta" style="left:60px;top:486px;font-size:18px;padding:13px 20px">${CTA}</span>
<p class="fine" style="left:60px;top:1036px;font-size:12px">${FINE}</p>
<div class="card" style="left:570px;top:56px;width:450px"><img src="${RES}"></div>
<div class="card" style="left:100px;top:600px;width:600px;z-index:2"><img src="${CALL}"></div></body></html>`;
(async () => {
  const b = await chromium.launch();
  for (const [h, w, hh, sc, f] of [[X,1600,900,1.5,'x_2400x1350.png'],[IG,1080,1080,2,'ig_2160.png']]) {
    const p = await b.newPage({ viewport: { width: w, height: hh }, deviceScaleFactor: sc }); await p.setContent(h); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(OUT, f) }); await p.close(); }
  await b.close();
  execFileSync('ffmpeg', ['-loglevel','error','-y','-i',path.join(OUT,'ig_2160.png'),'-vf','scale=1080:1080:flags=lanczos',path.join(OUT,'instagram_1080x1080.png')]);
  fs.unlinkSync(trimmed); fs.unlinkSync(path.join(OUT,'ig_2160.png'));
  console.log('wrote x_2400x1350.png, instagram_1080x1080.png');
})();
