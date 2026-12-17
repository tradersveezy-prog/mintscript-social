// MintScript renderer (2026-12-17 evening). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// 2026-12-17 evening — ETH SPOTLIGHT (category c): ETH/BTC is up ~17% since the 29 Nov weekly close (0.0276 -> ~0.0322)
// while ETH in dollars is down ~12% (~$1,656 -> ~$1,456). A ratio shows relative strength, not direction. Format: short guide.
// Lead accent PURPLE (#A98EFA); CTA stays mint; red only as the semantic colour for the negative dollar move. No sources on graphics.
// Layouts: X = colour block, IG = chart (indexed weekly closes), TikTok = split comparison (word-by-word headline + count-up / count-down).
const A = C.purple, R = '#E85A6B';
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(169,142,250,.16)}.gp{background:rgba(169,142,250,.10)}`;

// X 1200x675 — COLOUR BLOCK (full-bleed purple panel with dark text on the left)
const X = base(1200, 675, ACSS + `
.gm{width:520px;height:520px;right:-160px;top:-220px}.gp{display:none}
.blk{position:absolute;left:0;top:0;bottom:100px;width:520px;background:${A};padding:54px 52px;color:${C.bg}}
.blk .lab{color:rgba(11,12,18,.72);font-size:15px;font-weight:700}
.blk .n1{font-family:'Archivo';font-weight:900;font-size:120px;letter-spacing:-.04em;line-height:.9;margin-top:10px}
.blk .t{font-family:'Inter';font-weight:600;font-size:21px;margin-top:8px}
.blk .div{height:2px;background:rgba(11,12,18,.25);margin:32px 0 28px}
.r{position:absolute;left:584px;right:60px;top:54px}
.eyebrow{font-size:16px}.h{font-size:62px;margin-top:18px}
.body{font-size:21px;margin-top:26px}
.foot{height:100px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div>
<div class="blk"><div class="lab">ETH vs BTC · since 29 Nov close</div><div class="n1">+17%</div><div class="t">ETH/BTC ratio</div>
<div class="div"></div><div class="lab">ETH in dollars · same stretch</div><div class="n1">−12%</div><div class="t">ETH/USD</div></div>
<div class="r"><div class="eyebrow">— Crypto · ETH spotlight</div>
<div class="h">Up against BTC.<br><span class="m">Down in dollars.</span></div>
<p class="body">Both are true. <b>A ratio shows which coin is leading, not where price is going.</b> BTC simply fell harder.</p></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — CHART: weekly closes indexed to 100 at the 29 Nov close
const eb = [100, 111.8, 112.0, 116.9], eu = [100, 86.5, 88.7, 87.9];
const cw = 820, ch = 330, lo = 80, hi = 125;
const px = (i) => 40 + i * (cw - 200) / 3, py = (v) => ch - 20 - (v - lo) / (hi - lo) * (ch - 40);
const lpath = (arr) => arr.map((v, i) => `${i ? 'L' : 'M'}${px(i).toFixed(1)},${py(v).toFixed(1)}`).join(' ');
const IG = base(1080, 1080, ACSS + `
.gm{width:640px;height:640px;right:-180px;top:-220px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:76px}
.eyebrow{font-size:22px}.h{font-size:84px;margin-top:20px}
.card{position:absolute;left:84px;right:84px;top:340px;height:470px;padding:28px 38px}
.lab{font-size:18px}
svg{display:block;margin-top:14px}
.tag{font-family:'JetBrains Mono';font-weight:700;font-size:20px}
.body{position:absolute;left:84px;right:84px;top:836px;font-size:26px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto · ETH spotlight</div>
<div class="h">Ratio up.<br><span class="m">Price down.</span></div></div>
<div class="card"><div class="lab">Weekly closes, indexed to 100 at the 29 Nov close</div>
<svg width="${cw}" height="${ch}" viewBox="0 0 ${cw} ${ch}">
<line x1="40" x2="${cw - 160}" y1="${py(100)}" y2="${py(100)}" stroke="${C.line}" stroke-width="2" stroke-dasharray="6 8"/>
<text x="0" y="${py(100) + 7}" fill="${C.muted}" font-family="JetBrains Mono" font-size="18">100</text>
<path d="${lpath(eb)}" fill="none" stroke="${A}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${lpath(eu)}" fill="none" stroke="${R}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
${eb.map((v, i) => `<circle cx="${px(i)}" cy="${py(v)}" r="8" fill="${A}"/>`).join('')}${eu.map((v, i) => `<circle cx="${px(i)}" cy="${py(v)}" r="8" fill="${R}"/>`).join('')}
<text class="tag" x="${px(3) + 22}" y="${py(116.9) - 4}" fill="${A}">ETH/BTC</text><text class="tag" x="${px(3) + 22}" y="${py(116.9) + 24}" fill="${A}">+17%</text>
<text class="tag" x="${px(3) + 22}" y="${py(87.9) - 4}" fill="${R}">ETH/USD</text><text class="tag" x="${px(3) + 22}" y="${py(87.9) + 24}" fill="${R}">−12%</text>
</svg>
<div style="display:flex;justify-content:space-between;width:${cw - 160}px;padding-left:10px" class="lab"><span>29 Nov</span><span>6 Dec</span><span>13 Dec</span><span>Now</span></div></div>
<p class="body">Rising against BTC <b>isn't the same as rising.</b> Check the dollar chart too.</p>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — SPLIT COMPARISON (stacked halves), animated. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*40}px)`; };
  const w = (txt, i) => `<span style="display:inline-block;opacity:${a(0.3 + i * 0.2, 0.3)};transform:translateY(${(1 - a(0.3 + i * 0.2, 0.3)) * 24}px)">${txt}</span>`;
  const e1 = 1 - Math.pow(1 - a(2.0, 1.3), 3), e2 = 1 - Math.pow(1 - a(3.4, 1.3), 3);
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-240px;top:-160px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:800px}
.eyebrow{font-size:26px}.h{font-size:100px;margin-top:22px}
.card{padding:26px 34px;margin-top:30px}
.c1{border:2px solid ${A}}
.lab{font-size:22px;font-weight:700}.c1 .lab{color:${A}}
.n1,.n2{font-family:'Archivo';font-weight:900;font-size:150px;letter-spacing:-.04em;line-height:.95;margin-top:6px;display:block;width:max-content}
.n1{color:${A}}.n2{color:${R}}
.lower{width:700px}
.body{font-size:32px;margin-top:30px}
.cta{display:inline-block;font-size:28px;padding:18px 28px;margin-top:22px}
.fl{margin-top:22px}.url{font-size:22px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Crypto · ETH spotlight</div>
<div class="h">${w('ETH/BTC', 0)} ${w('up.', 1)}<br><span class="m">${w('ETH', 2)} ${w('down.', 3)}</span></div>
<div class="lower">
<div class="card c1" style="${st(1.8)}"><div class="lab">ETH vs BTC · since 29 Nov</div><div class="n1">+${Math.round(17 * e1)}%</div></div>
<div class="card" style="${st(3.2)}"><div class="lab">ETH in dollars · same stretch</div><div class="n2">−${Math.round(12 * e2)}%</div></div>
<p class="body" style="${st(5.0)}">A ratio shows <b>who's leading, not where price goes.</b></p>
<div style="${st(6.3)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div></div></div></div></body></html>`;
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
