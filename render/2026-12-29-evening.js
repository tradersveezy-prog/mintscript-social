// MintScript renderer. Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const F = path.join(__dirname, 'node_modules/@fontsource');
const ff = (fam, dir, w) => `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`${F}/${dir}/files/${dir}-latin-${w}-normal.woff2`).toString('base64')}) format('woff2');}`;
const FONTS = ff('Archivo','archivo',900)+ff('Inter','inter',400)+ff('Inter','inter',600)+ff('JetBrains Mono','jetbrains-mono',500)+ff('JetBrains Mono','jetbrains-mono',700);
const out = process.argv[2], logoPath = process.argv[3] || path.join(__dirname, '../assets/mintscript-logo-keyed.png');
const LOGO = logoPath && fs.existsSync(logoPath) ? `data:image/png;base64,${fs.readFileSync(logoPath).toString('base64')}` : null;
const logo = (h) => LOGO ? `<img src="${LOGO}" style="height:${h}px;display:block">` : '';

const C = { bg:'#0B0C12', card:'#14151D', card2:'#191A23', line:'#282A33', text:'#F3F2F7', muted:'#8E93A4', mint:'#2FD98A', amber:'#F4A823', purple:'#A98EFA', blue:'#5C98F9', red:'#E85A6B' };
const base = (w, h, css) => `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${w}px;height:${h}px;background:${C.bg};overflow:hidden;color:${C.text};font-family:'Inter',sans-serif;position:relative}
.lines{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.028) 1px,transparent 1px);background-size:100% 80px}
.gm,.gp{position:absolute;border-radius:50%;filter:blur(90px)}
.gm{background:rgba(92,152,249,.17)}.gp{background:rgba(169,142,250,.13)}
.eyebrow{font-family:'JetBrains Mono';font-weight:700;text-transform:uppercase;letter-spacing:.16em;color:${C.blue}}
.h{font-family:'Archivo';font-weight:900;text-transform:uppercase;line-height:.92;letter-spacing:-.01em}
.h .m{color:${C.blue}}
.sec{font-family:'Inter';font-weight:400;color:${C.muted}}
.fr{display:flex;align-items:center}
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


// X 1200x675 — CHART layout (schematic example alert, no prices, no coin)
const chart = (w, h, k=1) => {
  // illustrative path only; y in 0..1 (0 = top)
  const pts=[[0,.62],[.08,.55],[.16,.66],[.24,.6],[.32,.7],[.40,.64],[.48,.66],[.56,.52],[.64,.47],[.72,.38],[.80,.33],[.88,.22],[.96,.18],[1,.16]];
  const n=Math.max(2,Math.round(pts.length*k)); const P=pts.slice(0,n).map(([x,y])=>`${(x*w).toFixed(1)},${(y*h).toFixed(1)}`).join(' ');
  const L=(y,c,lab,dash)=>`<line x1="0" x2="${w}" y1="${y*h}" y2="${y*h}" stroke="${c}" stroke-width="2" ${dash?'stroke-dasharray="8 8"':''}/><text x="${w-6}" y="${y*h-10}" text-anchor="end" fill="${c}" font-family="JetBrains Mono" font-weight="700" font-size="${Math.round(h*0.05)}" letter-spacing="1.5">${lab}</text>`;
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;overflow:visible">
<rect x="0" y="${.60*h}" width="${w}" height="${.08*h}" fill="rgba(92,152,249,.16)" stroke="${C.blue}" stroke-width="1.5"/>
<text x="${w-6}" y="${.60*h-10}" text-anchor="end" fill="${C.blue}" font-family="JetBrains Mono" font-weight="700" font-size="${Math.round(h*0.05)}" letter-spacing="1.5">ENTRY ZONE</text>
${L(.84,C.red,"STOP · WHERE YOU'RE WRONG")}${L(.36,C.mint,'TP1',true)}${L(.16,C.mint,'TP2',true)}
<polyline points="${P}" fill="none" stroke="${C.text}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity=".9"/></svg>`;
};
const X = base(1200, 675, `
.gm{width:520px;height:520px;right:-120px;top:-160px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.l{position:absolute;left:64px;top:62px;width:520px}
.eyebrow{font-size:16px}.h{font-size:60px;margin-top:20px;white-space:nowrap}
.body{font-size:20px;margin-top:22px}
.card{position:absolute;right:64px;top:62px;width:500px;height:448px;padding:28px 32px}
.pill{font-size:13px;padding:6px 13px;color:${C.blue}}
.lab{font-size:14px}
.row{display:flex;gap:10px;margin-top:22px;flex-wrap:nowrap}
.row .pill{color:${C.muted}}
.foot{height:104px;padding:0 64px}.sec{font-size:16px;margin-right:22px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="l"><div class="eyebrow">— Crypto alerts · MintScript</div>
<div class="h">Every alert is<br><span class="m">a full plan</span></div>
<p class="body">Not just a coin and a direction. <b>Entry zone, stop, TP1 and TP2</b>, plus a grade, the reason and what cancels the idea.</p>
<p class="body" style="font-size:18px;margin-top:16px">Sent to Telegram, Discord and the website. <b>You decide.</b></p></div>
<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:26px"><span class="pill">Example</span><span class="lab">Plan, not a price call</span></div>
${chart(436, 270)}
<div class="row"><span class="pill">Grade</span><span class="pill">Reason</span><span class="pill">What cancels it</span></div></div>
<div class="foot"><div class="fl">${logo(40)}</div><div class="fr"><span class="sec">Starter $29/mo · Pro $99/mo · mintscript.io</span><span class="cta">Join the free Discord</span></div></div></body></html>`;

// IG 1080x1080 — QUOTE CARD layout
const IG = base(1080, 1080, `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.card{position:absolute;left:84px;right:84px;top:84px;height:770px;padding:60px 60px;border-color:rgba(92,152,249,.55)}
.eyebrow{font-size:22px}.h{font-size:112px;margin-top:36px}
.q{position:absolute;right:56px;top:20px;font-family:'Archivo';font-weight:900;font-size:240px;color:${C.blue};opacity:.22;line-height:1}
.body{font-size:29px;margin-top:40px;width:780px}
.foot{height:132px;padding:0 84px}.sec{font-size:20px;margin-right:26px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="card"><div class="q">”</div><div class="eyebrow">— Crypto alerts · MintScript</div>
<div class="h">No good setup,<br><span class="m">no message.</span></div>
<p class="body">MintScript watches the charts and messages you only when a setup lines up. <b>Every alert is a full plan, and you decide.</b></p></div>
<div class="foot"><div class="fl">${logo(46)}</div><div class="fr"><span class="sec">Starter $29/mo · Pro $99/mo<br>mintscript.io</span><span class="cta">Join the free Discord</span></div></div></body></html>`;

// TikTok 1080x1920 — EXPLAINER STEPS. Hook static from frame 1. Safe zone x130-950, y250-1480; lower half left of x850.
const TT = (t) => {
  const a = (s, d=0.4) => Math.max(0, Math.min(1, (t - s) / d));
  const sl = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateX(${(1-e)*-60}px)`; };
  const st = (s) => { const p = a(s,0.5), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*30}px)`; };
  const steps = [['01','Entry zone'],['02',"Stop: where you're wrong"],['03','TP1 and TP2'],['04','Grade, reason, what cancels it']];
  const words = 'Telegram, Discord and the website. At once. You decide.'.split(' ');
  const wb = words.map((w,i)=>`<span style="opacity:${a(3.4+i*0.14,0.25)}">${w}</span>`).join(' ');
  return base(1080, 1920, `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:268px;width:720px}
.eyebrow{font-size:26px}.h{font-size:100px;margin-top:20px}
.row{display:flex;align-items:center;gap:22px;margin-top:14px;padding:16px 26px;width:720px}
.n1{font-family:'Archivo';font-weight:900;font-size:48px;color:${C.blue};letter-spacing:-.04em;width:74px}
.t{font-family:'Inter';font-weight:600;font-size:33px;color:${C.text}}
.body{font-size:31px;margin-top:26px}
.cta{display:inline-block;font-size:28px;padding:18px 28px;margin-top:22px}
.sec{font-size:23px;margin-left:24px}
.fl{margin-top:18px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow">— Example · MintScript</div>
<div class="h">What's inside<br>one <span class="m">crypto alert?</span></div>
<div style="margin-top:26px">${steps.map(([n,l],i)=>`<div class="card row" style="${sl(0.15+i*0.55)}"><span class="n1">${n}</span><span class="t">${l}</span></div>`).join('')}</div>
<p class="body"><b>${wb}</b></p>
<div style="${st(5.3)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(40)}<span class="sec" style="margin-left:0">Starter $29/mo · Pro $99/mo<br>mintscript.io</span></div></div></div></body></html>`;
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
