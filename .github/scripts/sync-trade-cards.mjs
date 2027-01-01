// Copies closed-trade cards (call card, result card, trade.json) from MintScript's public
// card storage into trade-cards/. Only closed trades are ever published there.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const BASE = process.env.CARDS_BASE || "https://gfqujmshwdupevgeofly.supabase.co/storage/v1/object/public/share-cards/social";
const OUT = "trade-cards";

async function get(path, asText) {
  const res = await fetch(`${BASE}/${path}?t=${Date.now()}`);
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  return asText ? await res.text() : Buffer.from(await res.arrayBuffer());
}

let manifest;
try {
  manifest = JSON.parse(await get("index.json", true));
} catch (e) {
  // Nothing published yet (the app side writes index.json on its first run).
  console.log(`no card index yet: ${e.message}`);
  process.exit(0);
}
const trades = [...manifest.trades].sort((a, b) => Date.parse(b.closed_at) - Date.parse(a.closed_at));
let added = 0;
for (const t of trades) {
  if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}_[A-Z0-9]+_(long|short)_[a-f0-9]{8}$/.test(t.folder)) continue;
  const dir = `${OUT}/${t.folder}`;
  if (existsSync(`${dir}/trade.json`)) continue;
  mkdirSync(dir, { recursive: true });
  for (const f of ["call.png", "outcome.png"]) writeFileSync(`${dir}/${f}`, await get(`${t.folder}/${f}`));
  writeFileSync(`${dir}/trade.json`, await get(`${t.folder}/trade.json`, true));
  added++;
}

const fmtR = (r) => (r == null ? "" : `${r > 0 ? "+" : ""}${Number(r).toFixed(2)}R`);
const rows = trades
  .filter((t) => existsSync(`${OUT}/${t.folder}/trade.json`))
  .map((t) => `| ${t.closed_at.slice(0, 10)} | ${t.coin} | ${t.side} | ${fmtR(t.net_r)} | [${t.folder}](${t.folder}/) |`);
writeFileSync(`${OUT}/INDEX.md`, [
  "# Closed trade cards (newest first)",
  "",
  "Written by the sync job. Each folder has call.png (the setup card members got), outcome.png (the result card) and trade.json (the numbers on both). See README.md for the rules.",
  "",
  "| Closed (UTC) | Coin | Side | Result | Folder |",
  "|---|---|---|---|---|",
  ...rows,
  "",
].join("\n"));
console.log(`added ${added}, total ${rows.length}`);
