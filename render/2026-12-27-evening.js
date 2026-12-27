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

C.red='#E85A6B'; C.blue='#5C98F9';
const P = C.purple;
const accentCss = `.eyebrow{color:${P}}.h .m{color:${P}}.num{color:${P}}`;
const bars = [['Mon 21',-216.6],['Tue 22',-77.3],['Wed 23',19.8],['Thu 24',281.7]];
const fmt = v => (v<0?'−':'+')+'$'+Math.abs(v).toFixed(1)+'M';

// X 1200x675 — CHART layout (daily spot BTC ETF flows, bar chart)
const xBar = (sc, grow=1) => bars.map(([d,v]) => { const hgt = Math.abs(v)*sc*grow; const col = v<0?C.red:P;
  return `<div class="bc"><div class="bv" style="color:${col};${v<0?`top:${ZY+hgt+10}px`:`top:${ZY-hgt-34}px`}">${fmt(v)}</div><div class="bar" style="background:${col};height:${hgt}px;${v<0?`top:${ZY}px`:`top:${ZY-hgt}px`}"></div><div class="bd">${d}</div></div>`; }).join('');
const ZY = 190;
const X = base(1200, 675, accentCss + `
.gm{width:520px;height:520px;right:-120px;top:-160px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.l{position:absolute;left:64px;top:64px;width:470px}
.eyebrow{font-size:17px}.h{font-size:66px;margin-top:22px}
.body{font-size:21px;margin-top:24px}
.card{position:absolute;right:64px;top:56px;width:540px;height:470px;padding:26px 30px}
.lab{font-size:15px}
.chart{position:absolute;left:30px;right:30px;top:80px;height:380px}
.zero{position:absolute;left:0;right:0;top:${ZY}px;height:1.5px;background:${C.line}}
.bc{position:absolute;width:90px}.bc:nth-child(2){left:10px}.bc:nth-child(3){left:130px}.bc:nth-child(4){left:250px}.bc:nth-child(5){left:370px}
.bar{position:absolute;left:14px;width:62px;border-radius:6px}
.bv{position:absolute;left:-20px;width:130px;text-align:center;font-family:'JetBrains Mono';font-weight:700;font-size:16px}
.bd{position:absolute;top:350px;left:0;width:90px;text-align:center;font-family:'JetBrains Mono';font-size:14px;color:${C.muted};letter-spacing:.1em}
.net{margin-top:8px;font-family:'JetBrains Mono';font-weight:700;font-size:15px;color:${P};letter-spacing:.1em}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="l"><div class="eyebrow">— Crypto week recap</div>
<div class="h">One day isn't<br><span class="m">the week</span></div>
<p class="body">Spot $BTC ETFs lost <b>$293.9M</b> on Monday and Tuesday, then took in <b>$281.7M</b> on Christmas Eve. The four-day week closed at <b>+$7.6M</b>.</p></div>
<div class="card"><div class="lab">Spot BTC ETF net flows · Dec 21–24</div><div class="net">Week net: +$7.6M</div>
<div class="chart"><div class="zero"></div>${xBar(0.55)}</div></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — COLOUR BLOCK layout (full-bleed purple panel, dark text)
const IG = base(1080, 1080, `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{display:none}
.blk{position:absolute;left:0;right:0;top:0;height:560px;background:${P};padding:84px 84px 0}
.blk .lab2{font-family:'JetBrains Mono';font-weight:700;font-size:22px;letter-spacing:.16em;text-transform:uppercase;color:${C.bg}}
.blk .num{color:${C.bg};font-size:250px;margin-top:26px}
.blk .cap{font-family:'Inter';font-weight:600;font-size:30px;color:${C.bg};margin-top:18px;opacity:.85}
.w{position:absolute;left:84px;right:84px;top:612px}
.h{font-size:72px}.h .m{color:${P}}
.body{font-size:27px;margin-top:22px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div>
<div class="blk"><div class="lab2">— Crypto week recap · spot BTC ETFs</div><div class="num">+$7.6M</div><div class="cap">Net flow for the whole Christmas week</div></div>
<div class="w"><div class="h">Loud days,<br><span class="m">quiet week</span></div>
<p class="body"><b>−$293.9M</b> Monday and Tuesday. <b>+$281.7M</b> on Christmas Eve. Judge flows by the week.</p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — SPLIT COMPARISON with count-up + word-by-word headline. Safe zone x130-950, y250-1480; lower half left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*40}px)`; };
  const sx = (s, dir) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateX(${dir*(1-e)*60}px)`; };
  const words = ["One","day","isn't","the","week"];
  const hw = words.map((w,i)=>`<span style="opacity:${a(0.3+i*0.22,0.3)}${i>=3?`;color:${P}`:''}">${w}</span>`);
  const cu = (v, s) => { const e = 1 - Math.pow(1 - a(s, 1.1), 3); return (v*e).toFixed(1); };
  return base(1080, 1920, accentCss + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:140px;top:270px;width:790px}
.eyebrow{font-size:26px}.h{font-size:110px;margin-top:24px}
.split{display:flex;gap:24px;margin-top:50px}
.card{flex:1;min-width:0;padding:26px 24px}
.lab{font-size:21px}.v{font-family:'Archivo';font-weight:900;font-size:62px;letter-spacing:-.04em;line-height:1;margin-top:14px}
.lower{width:700px;margin-top:44px}
.n2{font-family:'Archivo';font-weight:900;font-size:150px;letter-spacing:-.04em;line-height:.9;color:${P};margin-top:8px}
.body{font-size:32px;margin-top:22px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:34px}
.fl{margin-top:30px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Crypto week recap</div>
<div class="h">${hw[0]} ${hw[1]} ${hw[2]}<br>${hw[3]} ${hw[4]}</div>
<div class="split"><div class="card" style="${sx(1.7,-1)}"><div class="lab">BTC ETFs · Mon–Tue</div><div class="v" style="color:${C.red}">−$${cu(293.9,1.9)}M</div></div>
<div class="card" style="${sx(2.6,1)}"><div class="lab">Christmas Eve</div><div class="v" style="color:${P}">+$${cu(281.7,2.8)}M</div></div></div>
<div class="lower"><div style="${st(4.3)}"><div class="lab">Net for the week</div><div class="n2">+$${cu(7.6,4.5)}M</div></div>
<p class="body" style="${st(5.6)}">Judge crypto flows by the week, <b>not the headline.</b></p>
<div style="${st(6.6)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></div></body></html>`;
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
