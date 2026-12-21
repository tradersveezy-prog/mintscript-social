// MintScript renderer (2026-12-21 morning). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// Layouts: X = split comparison (last week's candle vs this week's calendar), IG = classic (headline, range card, sticker),
// TikTok = colour block (full-bleed purple panel, word-by-word headline + count-up + staggered reveal).
// Lead accent: purple. Topic: BTC weekly outlook, Christmas week.
const P = C.purple;
const acc = `.eyebrow{color:${P}}.h .m{color:${P}}.num{color:${P}}`;

const X = base(1200, 675, acc + `
.gm{width:560px;height:560px;right:-140px;top:-180px}.gp{width:520px;height:520px;left:-160px;bottom:-200px;background:rgba(169,142,250,.18)}
.eyebrow{font-size:17px;position:absolute;left:64px;top:50px}
.h{font-size:58px;position:absolute;left:64px;top:84px}
.split{position:absolute;left:64px;right:64px;top:166px;height:372px;display:flex;gap:22px}
.card{flex:1;padding:26px 30px}
.card.p{background:${P};border-color:${P}}
.lab{font-size:15px}
.rowx{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1.5px solid ${C.line};padding:12px 0}
.rowx:last-child{border-bottom:0}
.v{font-family:'Archivo';font-weight:900;font-size:44px;letter-spacing:-.03em}
.card.p .lab{color:${C.bg};opacity:.75}.card.p .ttl{color:${C.bg}}
.ttl{font-family:'JetBrains Mono';font-weight:700;font-size:17px;letter-spacing:.14em;text-transform:uppercase;margin-bottom:6px}
.ev{display:flex;gap:18px;padding:12px 0;border-bottom:1.5px solid rgba(11,12,18,.18);color:${C.bg}}
.ev:last-child{border-bottom:0}
.d{font-family:'JetBrains Mono';font-weight:700;font-size:17px;letter-spacing:.12em;width:56px;flex:none;padding-top:3px}
.e{font-family:'Inter';font-weight:600;font-size:21px;line-height:1.3}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="eyebrow">— $BTC weekly outlook · 21 Dec</div>
<div class="h">Thin calendar. <span class="m">Thin books.</span></div>
<div class="split">
<div class="card"><div class="ttl" style="color:${C.muted}">Last week's candle</div>
<div class="rowx"><span class="lab">High</span><span class="v">$48.0K</span></div>
<div class="rowx"><span class="lab">Low</span><span class="v">$42.5K</span></div>
<div class="rowx"><span class="lab">Weekly close</span><span class="v" style="color:${P}">$46.4K</span></div>
<div class="rowx"><span class="lab">This morning</span><span class="v" style="color:${C.muted}">~$45.5K</span></div></div>
<div class="card p"><div class="ttl">This week</div>
<div class="ev"><span class="d">WED</span><span class="e">US PCE inflation, durable goods and final Q3 GDP, all on one day</span></div>
<div class="ev"><span class="d">THU</span><span class="e">US markets close early for Christmas Eve</span></div>
<div class="ev"><span class="d">FRI</span><span class="e">US markets closed. Crypto keeps trading</span></div></div>
</div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

const IG = base(1080, 1080, acc + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:620px;height:620px;left:-200px;bottom:-220px;background:rgba(169,142,250,.2)}
.w{position:absolute;left:84px;right:84px;top:80px}
.eyebrow{font-size:22px}.h{font-size:92px;margin-top:24px}
.card{margin-top:40px;padding:30px 36px}
.lab{font-size:19px}
.track{position:relative;height:14px;border-radius:999px;background:${C.card2};border:1.5px solid ${C.line};margin:26px 0 18px}
.fill{position:absolute;left:0;right:0;top:0;bottom:0;border-radius:999px;background:linear-gradient(90deg,rgba(169,142,250,.25),rgba(169,142,250,.6))}
.mk{position:absolute;top:-12px;width:6px;height:38px;border-radius:3px;background:${P}}
.ends{display:flex;justify-content:space-between;align-items:flex-end}
.v{font-family:'Archivo';font-weight:900;font-size:58px;letter-spacing:-.04em;line-height:1;margin-top:8px}
.body{font-size:27px;margin-top:34px;width:660px}
.sticker{position:absolute;right:84px;top:800px;font-size:19px;padding:13px 18px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<span class="sticker">No good setup = no message</span>
<div class="w"><div class="eyebrow">— Bitcoin · Christmas week</div>
<div class="h">Holiday weeks<br>aren't calm.<br><span class="m">They're thin.</span></div>
<div class="card"><div class="lab">Last week's range · weekly close $46.4K</div>
<div class="track"><div class="fill"></div><div class="mk" style="left:${((46.4-42.5)/(48.0-42.5)*100).toFixed(1)}%"></div></div>
<div class="ends"><div><div class="lab">Low</div><div class="v">$42.5K</div></div><div style="text-align:right"><div class="lab">High</div><div class="v" style="color:${P}">$48.0K</div></div></div></div>
<p class="body">Fewer traders means thinner order books, so <b>the same order moves price further.</b> Judge levels on the close.</p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const ez = (p) => 1 - Math.pow(1 - p, 3);
  const wd = (w, i, s0) => { const p = a(s0 + i * 0.2, 0.3); return `<span style="display:inline-block;opacity:${p};transform:translateY(${(1-ez(p))*30}px)">${w}</span>`; };
  const up = (s) => { const p = a(s, 0.45); return `opacity:${p};transform:translateY(${(1-ez(p))*36}px)`; };
  const cnt = (v, s) => (v * ez(a(s, 1.0))).toFixed(1);
  const panel = ez(a(0, 0.6));
  return base(1080, 1920, acc + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px;background:rgba(169,142,250,.18)}
.blk{position:absolute;left:0;right:0;top:0;height:${Math.round(800*panel)}px;background:${P}}
.s{position:absolute;left:130px;top:290px;width:820px}
.eyebrow{font-size:26px;color:${C.bg}}
.h{font-size:110px;margin-top:22px;color:${C.bg}}
.rows{margin-top:150px;width:720px;display:flex;gap:16px}
.cell{flex:1;background:${C.card};border:1.5px solid ${C.line};border-radius:22px;padding:18px 20px}
.cell .lab{font-size:20px}.n{font-family:'Archivo';font-weight:900;font-size:50px;letter-spacing:-.03em;margin-top:6px}
.lower{width:700px;margin-top:30px}
.body{font-size:31px}
.cta{display:inline-block;font-size:28px;padding:18px 28px;margin-top:26px}
.fl{margin-top:22px}.url{font-size:22px}
`) + `<div class="gm"></div><div class="gp"></div><div class="blk"></div>
<div class="s"><div class="eyebrow" style="opacity:${a(0.3)}">— Bitcoin weekly outlook</div>
<div class="h">${['Crypto\'s'].map((w,i)=>wd(w,i,0.5)).join(' ')}<br>${['Christmas','week'].map((w,i)=>wd(w,i,0.7)).join(' ')}</div>
<div class="rows">${[['Low',42.5,''],['High',48.0,''],['Close',46.4,P]].map(([l,v,c],i)=>`<div class="cell" style="${up(2.0+i*0.25)}"><div class="lab">${l}</div><div class="n" style="${c?`color:${c}`:''}">$${cnt(v,2.2+i*0.25)}K</div></div>`).join('')}</div>
<div class="lower"><p class="body" style="${up(4.2)}"><b>Wed:</b> US PCE, durable goods and Q3 GDP. <b>Thu–Fri:</b> US markets close, crypto doesn't.</p>
<p class="body" style="${up(5.6)};margin-top:18px">Thin books mean bigger wicks. <b>Judge the close.</b></p>
<div style="${up(6.6)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></div></body></html>`;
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
