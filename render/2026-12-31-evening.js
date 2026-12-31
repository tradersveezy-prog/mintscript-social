// MintScript renderer. Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const F = path.join(__dirname, 'node_modules/@fontsource');
const ff = (fam, dir, w) => `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`${F}/${dir}/files/${dir}-latin-${w}-normal.woff2`).toString('base64')}) format('woff2');}`;
const FONTS = ff('Archivo','archivo',900)+ff('Inter','inter',400)+ff('Inter','inter',600)+ff('JetBrains Mono','jetbrains-mono',500)+ff('JetBrains Mono','jetbrains-mono',700);
const out = process.argv[2], logoPath = process.argv[3] || path.join(__dirname, '../assets/mintscript-logo-keyed.png');
const LOGO = logoPath && fs.existsSync(logoPath) ? `data:image/png;base64,${fs.readFileSync(logoPath).toString('base64')}` : null;
const logo = (h) => LOGO ? `<img src="${LOGO}" style="height:${h}px;display:block">` : '';

const C = { bg:'#0B0C12', card:'#14151D', card2:'#191A23', line:'#282A33', text:'#F3F2F7', muted:'#8E93A4', mint:'#2FD98A', amber:'#F4A823', purple:'#A98EFA' };
const base = (w, h, css) => `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${w}px;height:${h}px;background:${C.bg};overflow:hidden;color:${C.text};font-family:'Inter',sans-serif;position:relative}
.lines{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.028) 1px,transparent 1px);background-size:100% 80px}
.gm,.gp{position:absolute;border-radius:50%;filter:blur(90px)}
.gm{background:rgba(47,217,138,.16)}.gp{background:rgba(169,142,250,.13)}
.eyebrow{font-family:'JetBrains Mono';font-weight:700;text-transform:uppercase;letter-spacing:.16em;color:${C.mint}}
.h{font-family:'Archivo';font-weight:900;text-transform:uppercase;line-height:.92;letter-spacing:-.01em}
.h .m{color:${C.mint}}
.num{font-family:'Archivo';font-weight:900;letter-spacing:-.04em;line-height:.9;color:${C.mint}}
.body{color:${C.muted};line-height:1.5;font-weight:400}.body b{color:${C.text};font-weight:600}
.lab{font-family:'JetBrains Mono';font-weight:500;text-transform:uppercase;letter-spacing:.12em;color:${C.muted}}
.card{background:${C.card};border:1.5px solid ${C.line};border-radius:26px;box-shadow:0 30px 80px rgba(0,0,0,.55)}
.pill{display:inline-block;font-family:'JetBrains Mono';font-weight:700;text-transform:uppercase;letter-spacing:.12em;border-radius:999px;border:1.5px solid currentColor}
.cta{font-family:'Inter';font-weight:600;background:${C.mint};color:${C.bg};border-radius:14px;white-space:nowrap}
.url{font-family:'JetBrains Mono';font-weight:500;color:${C.muted};letter-spacing:.1em}
.foot{position:absolute;left:0;right:0;bottom:0;border-top:1.5px solid ${C.line};display:flex;align-items:center;justify-content:space-between}
.fl{display:flex;align-items:center;gap:22px}
.sticker{display:inline-block;background:${C.amber};color:${C.bg};font-family:'JetBrains Mono';font-weight:700;text-transform:uppercase;letter-spacing:.1em;transform:rotate(-2deg);border-radius:8px}
${css}</style></head><body><div class="lines"></div>`;

// 2026-12-31 evening — product (f): four checks before trusting any crypto alert (short guide). Lead accent AMBER.
// Layouts: X = classic (headline, body, checklist card, sticker), IG = day sheet (checklist fact-sheet rows),
// TikTok = colour block (amber panel with static hook from frame 1; counter 0/4 counts up from t=0.1; checks tick in staggered; word-by-word payoff; CTA ~5.6s).
const AM = C.amber;
const glow = `.gm{background:rgba(244,168,35,.14)}.gp{background:rgba(244,168,35,.06)}.eyebrow{color:${AM}}.h .m{color:${AM}}.num{color:${AM}}`;
const tick = (s, on = 1) => `<span style="display:inline-flex;align-items:center;justify-content:center;width:${s}px;height:${s}px;border-radius:50%;border:2px solid ${AM};background:${on ? AM : 'transparent'};color:${C.bg};font-family:'Inter';font-weight:600;font-size:${Math.round(s*0.6)}px;flex:none;opacity:${on ? 1 : .5}">${on ? '✓' : ''}</span>`;
const CHECKS = [
  ['A stop', 'where the idea is wrong'],
  ['Targets', 'not just an entry'],
  ['A reason', 'you can actually read'],
  ['An exit rule', 'what cancels the idea'],
];

// X 1200x675 — CLASSIC
const X = base(1200, 675, glow + `
.gm{width:560px;height:560px;right:-160px;top:-200px}.gp{width:480px;height:480px;left:-180px;bottom:-240px}
.l{position:absolute;left:64px;top:56px;width:520px}
.eyebrow{font-size:17px}.h{font-size:60px;margin-top:16px}
.body{font-size:20px;margin-top:22px}
.sticker{font-size:15px;padding:10px 14px;margin-top:26px}
.card{position:absolute;right:64px;top:62px;width:476px;padding:26px 30px}
.lab{font-size:15px;color:${AM}}
.row{display:flex;gap:18px;align-items:center;padding:15px 0;border-bottom:1.5px solid ${C.line}}
.row:last-child{border-bottom:none;padding-bottom:4px}
.t{font-size:23px;font-weight:600}.t span{display:block;font-size:17px;color:${C.muted};font-weight:400;margin-top:2px}
.foot{height:100px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="l"><div class="eyebrow">— New year checklist</div>
<div class="h">Check the alert<br><span class="m">before the trade</span></div>
<p class="body">A call that only says what to buy leaves out the hard part. <b>If an alert can't tell you where it's wrong, it isn't a plan.</b></p>
<span class="sticker">No good setup = no message</span></div>
<div class="card"><div class="lab">4 checks for any crypto alert</div>
${CHECKS.map(([a, b]) => `<div class="row">${tick(34)}<div class="t">${a}<span>${b}</span></div></div>`).join('')}</div>
<div class="foot"><div class="fl">${logo(38)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — DAY SHEET
const IG = base(1080, 1080, glow + `
.gm{width:600px;height:600px;right:-220px;top:-240px}
.hd{position:absolute;left:84px;right:84px;top:70px;display:flex;justify-content:space-between;align-items:flex-start}
.eyebrow{font-size:21px}.h{font-size:82px;margin-top:16px}
.pill{color:${AM};font-size:18px;padding:10px 18px;margin-top:6px}
.sheet{position:absolute;left:84px;right:84px;top:356px;border-top:2px solid ${AM}}
.row{display:grid;grid-template-columns:70px 250px 1fr;align-items:center;padding:24px 0;border-bottom:1.5px solid ${C.line}}
.n{font-family:'JetBrains Mono';font-weight:700;font-size:24px;color:${AM}}
.k{font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:34px;color:${C.text}}
.v{font-size:27px;color:${C.muted};line-height:1.35}
.note{position:absolute;left:84px;right:84px;top:760px;font-size:25px;color:${C.text};font-weight:600}
.note span{color:${C.muted};font-weight:400}
.foot{height:124px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div>
<div class="hd"><div><div class="eyebrow">Crypto alert checklist</div><div class="h">Is it a plan<br>or <span class="m">just a call?</span></div></div><span class="pill">2027</span></div>
<div class="sheet">
<div class="row"><span class="n">01</span><span class="k">Stop</span><span class="v">Where the idea is wrong, before you enter</span></div>
<div class="row"><span class="n">02</span><span class="k">Targets</span><span class="v">Where to take profit, not just where to buy</span></div>
<div class="row"><span class="n">03</span><span class="k">Reason</span><span class="v">Why the setup exists, in plain words</span></div>
<div class="row"><span class="n">04</span><span class="k">Exit rule</span><span class="v">What would cancel the idea</span></div>
</div>
<p class="note">Missing one? <span>Then you're filling the gap with guesswork.</span></p>
<div class="foot"><div class="fl">${logo(46)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — COLOUR BLOCK. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const ease = (p) => 1 - Math.pow(1 - p, 3);
  const up = (s) => { const p = a(s, 0.35); return `opacity:${p};transform:translateY(${(1-ease(p))*30}px)`; };
  const starts = [0.1, 1.0, 1.9, 2.8];
  const done = starts.filter(s => t >= s + 0.25).length;
  const words = 'No stop, no trade.'.split(' ');
  const payoff = words.map((w, i) => `<span style="opacity:${a(4.0 + i*0.18, 0.25)}">${w}</span>`).join(' ');
  return base(1080, 1920, `
.blk{position:absolute;left:0;right:0;top:0;height:760px;background:${AM}}
.s{position:absolute;left:130px;top:280px;width:820px}
.eb{font-family:'JetBrains Mono';font-weight:700;text-transform:uppercase;letter-spacing:.16em;font-size:25px;color:${C.bg};opacity:.75}
.h{font-size:88px;color:${C.bg};margin-top:18px}
.cnt{position:absolute;left:130px;top:800px;font-family:'Archivo';font-weight:900;font-size:120px;color:${AM};letter-spacing:-.03em}
.cnt span{font-size:44px;color:${C.muted};font-family:'Inter';font-weight:600;letter-spacing:0;margin-left:18px}
.list{position:absolute;left:130px;top:960px;width:700px}
.row{display:flex;gap:22px;align-items:center;margin-bottom:22px}
.t{font-size:38px;font-weight:600;color:${C.text}}.t span{color:${C.muted};font-weight:400;font-size:30px;margin-left:10px}
.pay{position:absolute;left:130px;top:1300px;width:700px;font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:56px;color:${C.text}}
.bot{position:absolute;left:130px;top:1386px;width:700px;display:flex;align-items:center;gap:26px}
.cta{display:inline-block;font-size:27px;padding:17px 24px}
`) + `<div class="blk"></div>
<div class="s"><div class="eb">Crypto alerts · New year</div>
<div class="h">4 checks before trusting any crypto alert</div></div>
<div class="cnt">${done}/4<span>checks passed</span></div>
<div class="list">${CHECKS.map(([x, y], i) => `<div class="row" style="${up(starts[i])}">${tick(46, t >= starts[i] + 0.25)}<div class="t">${x}<span>${y}</span></div></div>`).join('')}</div>
<p class="pay">${payoff}</p>
<div class="bot" style="${up(5.6)}"><span class="cta">Join the free Discord</span>${logo(42)}</div></body></html>`;
};
const overlay = `<div style="position:absolute;inset:0;pointer-events:none">
<div style="position:absolute;left:0;right:0;top:0;height:250px;background:rgba(255,0,0,.35)"></div>
<div style="position:absolute;left:0;right:0;top:1480px;bottom:0;background:rgba(255,0,0,.35)"></div>
<div style="position:absolute;left:0;top:250px;width:130px;height:1230px;background:rgba(255,0,0,.35)"></div>
<div style="position:absolute;left:950px;top:250px;right:0;height:710px;background:rgba(255,0,0,.35)"></div>
<div style="position:absolute;left:850px;top:960px;right:0;height:520px;background:rgba(255,0,0,.35)"></div></div>`;

// OUTPUT QUALITY (Sumant, 2 Dec: X images looked grainy). Everything renders at 2x:
// X is uploaded at 2400x1350 so X's JPEG re-encode and retina phones keep text sharp;
// Instagram is rendered at 2160 and downscaled to 1080 with Lanczos; TikTok frames render
// at 2160x3840, are downscaled with Lanczos and encoded at CRF 16.
const { execFileSync } = require('child_process');
(async () => {
  fs.mkdirSync(out + '/frames', { recursive: true });
  const b = await chromium.launch();
  const page = async (html, w, h, sc = 1) => { const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: sc }); await p.setContent(html); await p.evaluate(() => document.fonts.ready); return p; };
  const check = async (html, w, h, name, zone) => {
    const p = await page(html, w, h);
    const r = await p.evaluate(([w,h,zone]) => [...document.querySelectorAll('.eyebrow,.h,.body,.num,.card,.pill,.cta,.url,.sticker,.v,.lab,img,.cap,.row,.t,.n1,.n2')].map(e => { const b = e.getBoundingClientRect(); const bad = b.right > w || b.bottom > h || b.left < 0 || e.scrollWidth > e.clientWidth + 1 || (zone && (b.left < 130 || b.right > 950 || b.top < 250 || b.bottom > 1480 || (b.bottom > 960 && b.right > 850))); return bad ? `${e.className||e.tagName} [${[b.left,b.top,b.right,b.bottom].map(Math.round)}]` : null; }).filter(Boolean), [w,h,zone]);
    console.log(name, r.length ? 'PROBLEMS: ' + r.join('; ') : 'ok'); await p.close();
  };
  await check(X, 1200, 675, 'X'); await check(IG, 1080, 1080, 'IG'); await check(TT(9), 1080, 1920, 'TT', true);
  for (const [html, w, h, f] of [[X,1200,675,'x_2400x1350.png'],[IG,1080,1080,'ig_2160.png'],[TT(9).replace('</body>', overlay+'</body>'),1080,1920,'tt_safezone_check.png']]) { const p = await page(html, w, h, 2); await p.screenshot({ path: `${out}/${f}` }); await p.close(); }
  const ff = (...a) => execFileSync('ffmpeg', ['-loglevel','error','-y',...a], { stdio: 'inherit' });
  ff('-i', `${out}/ig_2160.png`, '-vf', 'scale=1080:1080:flags=lanczos', `${out}/instagram_1080x1080.png`);
  const p = await page(TT(0), 1080, 1920, 2);
  for (let i = 0; i < 270; i++) { await p.setContent(TT(i / 30)); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: `${out}/frames/f${String(i).padStart(4,'0')}.jpg`, type: 'jpeg', quality: 95 }); }
  await b.close();
  ff('-framerate','30','-i',`${out}/frames/f%04d.jpg`,'-vf','scale=1080:1920:flags=lanczos,format=yuv420p','-c:v','libx264','-preset','medium','-crf','16','-movflags','+faststart',`${out}/tiktok_1080x1920.mp4`);
  ff('-sseof','-0.5','-i',`${out}/tiktok_1080x1920.mp4`,'-frames:v','1',`${out}/tt_late.png`);
  console.log('files: x_2400x1350.png, instagram_1080x1080.png, tiktok_1080x1920.mp4, tt_late.png, tt_safezone_check.png');
})();
