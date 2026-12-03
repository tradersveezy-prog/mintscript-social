// MintScript renderer. Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const F = path.join(__dirname, 'node_modules/@fontsource');
const ff = (fam, dir, w) => `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`${F}/${dir}/files/${dir}-latin-${w}-normal.woff2`).toString('base64')}) format('woff2');}`;
const FONTS = ff('Archivo','archivo',900)+ff('Inter','inter',400)+ff('Inter','inter',600)+ff('JetBrains Mono','jetbrains-mono',500)+ff('JetBrains Mono','jetbrains-mono',700);
const out = process.argv[2], logoPath = process.argv[3] || path.join(__dirname, '../assets/mintscript-logo-keyed.png');
const LOGO = logoPath && fs.existsSync(logoPath) ? `data:image/png;base64,${fs.readFileSync(logoPath).toString('base64')}` : null;
const logo = (h) => LOGO ? `<img src="${LOGO}" style="height:${h}px;display:block">` : '';

const C = { blue:"#5C98F9", bg:'#0B0C12', card:'#14151D', card2:'#191A23', line:'#282A33', text:'#F3F2F7', muted:'#8E93A4', mint:'#2FD98A', amber:'#F4A823', purple:'#A98EFA' };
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

// 2026-12-03 MORNING — ETH spotlight: Glamsterdam's next testnet step (Hoodi, 15 Dec 2026).
// Lead accent BLUE (#5C98F9); CTA stays mint. Layouts: X = split comparison, IG = colour block, TikTok = chart (timeline line draw-in).
// Sources: The Block (27 Nov 2026), Decrypt (27 Nov 2026), Crypto Briefing (27 Nov 2026), ethereum.org/roadmap/glamsterdam.
const B = '#5C98F9';
const ACC = `
.gm{background:rgba(92,152,249,.18)}.gp{background:rgba(92,152,249,.09)}
.eyebrow{color:${B}}.h .m{color:${B}}.num{color:${B}}
`;

// X 1200x675 — SPLIT COMPARISON layout: done (Sepolia) vs next (Hoodi)
const X = base(1200, 675, ACC + `
.gm{width:560px;height:560px;right:-140px;top:-200px}.gp{width:460px;height:460px;left:-180px;bottom:-220px}
.top{position:absolute;left:64px;top:52px;right:64px;display:flex;justify-content:space-between;align-items:flex-end}
.eyebrow{font-size:17px}.h{font-size:62px;margin-top:18px}
.body{font-size:20px;width:360px;text-align:right}
.split{position:absolute;left:64px;right:64px;top:246px;height:236px;display:flex;gap:0}
.card{flex:1;padding:28px 34px;position:relative;box-shadow:none}
.card.a{border-radius:26px 0 0 26px;border-right:none}
.card.b{border-radius:0 26px 26px 0;background:rgba(92,152,249,.10);border-color:${B}}
.pill{font-size:13px;padding:6px 13px;position:absolute;right:28px;top:26px}
.lab{font-size:15px}
.v{font-family:'Archivo';font-weight:900;font-size:92px;letter-spacing:-.04em;line-height:.9;margin-top:22px;text-transform:uppercase}
.cap{font-size:20px;color:${C.muted};margin-top:14px}
.arrow{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:52px;height:52px;border-radius:50%;background:${C.bg};border:1.5px solid ${B};color:${B};display:flex;align-items:center;justify-content:center;font-family:'JetBrains Mono';font-weight:700;font-size:24px;z-index:2}
.src{position:absolute;left:64px;top:510px;font-family:'JetBrains Mono';font-weight:500;font-size:13px;letter-spacing:.12em;color:${C.muted};text-transform:uppercase}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="top"><div><div class="eyebrow">— Crypto · ETH spotlight</div>
<div class="h">Glamsterdam's<br><span class="m">next test step</span></div></div>
<p class="body">The next ETH network upgrade moves to a second testnet. <b>No mainnet date yet.</b></p></div>
<div class="split">
<div class="card a"><span class="pill" style="color:${C.muted}">Done</span><div class="lab">Sepolia testnet</div><div class="v">Live</div><div class="cap">since October 2026</div></div>
<div class="arrow">→</div>
<div class="card b"><span class="pill" style="color:${B}">Next</span><div class="lab">Hoodi testnet</div><div class="v" style="color:${B}">Dec 15</div><div class="cap">19:12 UTC, set by core developers</div></div>
</div>
<div class="src">Source: The Block, Decrypt, ethereum.org</div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — COLOUR BLOCK layout: full-bleed blue panel, dark text
const IG = base(1080, 1080, ACC + `
.gm{width:560px;height:560px;right:-200px;bottom:-260px}.gp{display:none}
.blk{position:absolute;left:0;right:0;top:0;height:730px;background:${B}}
.w{position:absolute;left:84px;right:84px;top:80px}
.blk .eyebrow{color:${C.bg};font-size:22px}
.blk .h{color:${C.bg};font-size:96px;margin-top:24px}
.row{display:flex;gap:26px;margin-top:34px;align-items:flex-start}
.row:first-of-type{margin-top:44px}
.n1{font-family:'JetBrains Mono';font-weight:700;font-size:22px;color:${C.bg};border:2px solid ${C.bg};border-radius:999px;padding:6px 12px;letter-spacing:.08em;flex:none;margin-top:4px}
.t{color:${C.bg};font-size:26px;line-height:1.4}.t b{font-weight:600;display:block;font-size:30px}
.info{position:absolute;left:84px;right:84px;top:808px;display:flex;justify-content:space-between}
.lab{font-size:19px}.n2{white-space:nowrap;font-family:'Archivo';font-weight:900;font-size:46px;letter-spacing:-.02em;line-height:1;margin-top:10px;text-transform:uppercase}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div>
<div class="blk"><div class="w"><div class="eyebrow">— Crypto explainer · ETH</div>
<div class="h">What Glamsterdam<br>changes</div>
<div class="row"><span class="n1">01</span><div class="t"><b>Built-in block building (ePBS)</b>Splitting block building from block proposing moves into the protocol, without outside relays.</div></div>
<div class="row"><span class="n1">02</span><div class="t"><b>Block-level access lists</b>Each block lists the state it touches, so nodes can process transactions in parallel.</div></div>
</div></div>
<div class="info"><div><div class="lab">Hoodi testnet</div><div class="n2" style="color:${B}">Dec 15 · 19:12 UTC</div></div><div style="text-align:right"><div class="lab">Mainnet</div><div class="n2">Not set yet</div></div></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — CHART layout: vertical timeline, line draw-in with nodes lighting up.
// Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const ease = (p) => 1 - Math.pow(1 - p, 3);
  const st = (s) => { const p = a(s), e = ease(p); return `opacity:${p};transform:translateY(${(1-e)*30}px)`; };
  const lineP = ease(a(1.6, 3.6));               // line draws 1.6s → 5.2s
  const TOP = 0, LEN = 530;                       // line inside .tl, 0 → 530px
  const nodes = [[0, 'Dec 2025', 'Fusaka live on mainnet', 0], [170, 'Oct 2026', 'Glamsterdam live on Sepolia testnet', 0], [340, 'Dec 15, 2026', 'Hoodi testnet · 19:12 UTC', 1], [510, 'Mainnet', 'Date not set yet', 2]];
  const nodeHtml = nodes.map(([y, d, txt, kind]) => {
    const p = Math.max(0, Math.min(1, (lineP * LEN - y + 70) / 70));
    const dot = kind === 1 ? `background:${B};box-shadow:0 0 0 8px rgba(92,152,249,.22)` : kind === 2 ? `background:${C.bg};border:3px dashed ${C.muted}` : `background:${C.bg};border:3px solid ${B}`;
    return `<div style="position:absolute;left:0;top:${y}px;opacity:${p};transform:translateX(${(1-ease(p))*-30}px)">
<div style="position:absolute;left:-13px;top:4px;width:30px;height:30px;border-radius:50%;${dot}"></div>
<div class="row" style="position:absolute;left:52px;top:0;width:600px"><div class="lab" style="color:${kind === 1 ? B : C.muted}">${d}</div><div class="t">${txt}</div></div></div>`;
  }).join('');
  return base(1080, 1920, ACC + `
.gm{width:820px;height:820px;right:-260px;top:-220px}.gp{width:700px;height:700px;left:-260px;bottom:-140px}
.s{position:absolute;left:130px;top:270px;width:800px}
.eyebrow{font-size:26px}.h{font-size:86px;margin-top:24px}
.tl{position:absolute;left:150px;top:680px;width:680px;height:600px}
.lab{font-size:24px;letter-spacing:.14em}
.t{font-family:'Inter';font-weight:600;font-size:34px;line-height:1.25;margin-top:8px;color:${C.text}}
.end{position:absolute;left:130px;top:1318px;width:700px}
.cta{display:inline-block;font-size:30px;padding:20px 30px}
.fl{margin-top:26px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow" style="${st(0)}">— Crypto · ETH upgrade path</div>
<div class="h"><span style="display:block;${st(0.3)}">Where</span><span style="display:block;${st(0.55)}">Glamsterdam</span><span class="m" style="display:block;${st(0.8)}">stands now</span></div></div>
<div class="tl"><div style="position:absolute;left:0;top:${TOP + 19}px;width:4px;height:${Math.round(lineP * (LEN - 19))}px;background:${B};border-radius:2px"></div>${nodeHtml}</div>
<div class="end" style="${st(6.0)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></body></html>`;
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
