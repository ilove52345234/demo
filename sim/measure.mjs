// 整套測試：node sim/measure.mjs [--quick] [--ids guide-monk-finger-offensive,…] [--workers 2]
// --modes world,dungeon 只跑指定項目（raid 代表遠征四個難度），方便分批
// --quick 是初測，場次少；用的是正式測試的前幾個種子，所以初測的場次會直接算進正式測試
// 結果逐場寫入 sim/results/<版本>.jsonl，中斷後再跑會接續；同一配置改過內容後會重測
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync } from "node:fs"; import { createHash } from "node:crypto"; import { fileURLToPath } from "node:url";
import { boot } from "./boot.mjs";
const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i < 0 ? d : process.argv[i + 1]; }, here = fileURLToPath(new URL("./", import.meta.url));
const repo = process.env.GAME_REPO ?? fileURLToPath(new URL("../../ro-survivors-github-page", import.meta.url)), version = JSON.parse(readFileSync(repo.replace(/\/?$/, "/") + "ro-survivors-frontend-2026-12-02/release.json", "utf8")).version;
mkdirSync(here + "results", { recursive: true }); const out = here + `results/${version}.jsonl`;
const ids = arg("ids", readdirSync(here + "builds").filter(f => /^guide-.*\.json$/.test(f)).map(f => f.slice(0, -5)).join()).split(",");
// 單人、遠征各有補過生存的版本，放在 builds/solo、builds/raid；沒有就沿用 BOSS 版
const stage = m => m === "top" ? "solo/" : m.startsWith("raid") ? "raid/" : "", builds = Object.fromEntries(ids.map(id => [id, Object.fromEntries(["", "solo/", "raid/"].map(d => { const f = here + `builds/${d}${id}.json`, text = readFileSync(existsSync(f) ? f : here + `builds/${id}.json`, "utf8"); return [d, { ...JSON.parse(text), hash: createHash("sha1").update(text).digest("hex").slice(0, 8) }]; }))]));
const old = existsSync(out) ? readFileSync(out, "utf8").split("\n").filter(Boolean).map(JSON.parse).filter(r => !r.error) : [], key = r => [r.id, r.hash, r.mode, r.seed].join(), done = new Map(old.map(r => [key(r), r]));
// 種子與找配置時用的 1009、2018 完全不同
const quick = process.argv.includes("--quick"), N = quick ? { skill1: 1, skill40: 1, world: 2, dungeon: 2, top: 4, raid: 6 } : { skill1: 3, skill40: 3, world: 10, dungeon: 10, top: 20, raid: 20 }, seeds = n => Array.from({ length: n }, (_, i) => 500009 + i * 7717);
const modes = arg("modes", "skill1,skill40,world,dungeon,top,raid").split(",");
const app = await boot(), began = Date.now(), queue = ids.slice();
await Promise.all(Array.from({ length: +arg("workers", 2) }, async () => {
  let s = await app.newPage(), used = 0;
  const go = async (id, mode, n) => { const b = builds[id][stage(mode)], rows = [];
    for (const seed of seeds(n)) { if (/^raid[1-3]$/.test(mode) && rows.filter(r => !r.win).length > n / 2) break; // 已經不可能達到 50%，剩下的場次不影響結論
      const k = [id, b.hash, mode, seed].join(); if (done.has(k)) { rows.push(done.get(k)); continue; }
      if (++used > 15) { await s.close(); s = await app.newPage(); used = 1; }
      let r; try { r = await s.page.evaluate(([b, mode, seed]) => mode.startsWith("skill") ? SIM.official(b, mode === "skill1" ? 1 : 40, seed) : SIM.play(b, { mode, seed }), [b, mode, seed]); } catch (e) { r = { error: String(e).slice(0, 300) }; await s.close(); s = await app.newPage(); used = 0; }
      const row = { id, hash: b.hash, mode, seed, ...r }; appendFileSync(out, JSON.stringify(row) + "\n"); rows.push(row); }
    return rows.filter(r => r.win).length / rows.length; };
  while (queue.length) { const id = queue.shift();
    const say = []; if (modes.includes("raid")) for (let lv = 3; lv >= 0; lv--) { const p = await go(id, "raid" + lv, N.raid); say.push(`遠征${lv} ${(p * 100).toFixed(0)}%`); if (p >= .5) break; } // 從噩夢往下找第一個通過率達 50% 的難度
    for (const mode of ["skill1", "skill40", "world", "dungeon", "top"].filter(m => modes.includes(m))) { const p = await go(id, mode, N[mode]); if (!mode.startsWith("skill")) say.push(`${mode} ${(p * 100).toFixed(0)}%`); }
    console.log(((Date.now() - began) / 60000).toFixed(1), "分", id, say.join(" ")); }
  await s.close();
})); await app.close();
