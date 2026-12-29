// 開局技能比較：1 級只有普攻時最容易倒下，一轉天賦可以讓角色開局就帶一招。每條路線逐一試能用的開局技能
// 加 --bare 時只重測「開局沒有技能」那一列
// 加 --swap 時改做對照組：開局技能不變，把最弱的一招換成另外幾招（取搭檔實測增幅前兩名），同時測遠征和世界王
// node sim/openers.mjs [--swap] [--ids a,b] [--workers 3]；結果寫入 sim/results/openers-<版本>.jsonl，可接續。種子與正式測試不同
import { appendFileSync, existsSync, readFileSync } from "node:fs"; import { fileURLToPath } from "node:url";
import { boot } from "./boot.mjs"; import { ROUTES } from "./routes.mjs"; import { labsOf } from "./write-guides.mjs";
const here = fileURLToPath(new URL("./", import.meta.url)), arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i < 0 ? d : process.argv[i + 1]; };
const load = f => existsSync(here + "results/" + f) ? readFileSync(here + "results/" + f, "utf8").split("\n").filter(Boolean).map(JSON.parse) : [];
const swap = process.argv.includes("--swap"), bare = process.argv.includes("--bare"), out = swap ? "contrast-2.14.1.jsonl" : "openers-2.14.1.jsonl", partners = load("partners-2.14.1.jsonl").filter(r => !r.error), duels = load("duel-2.14.1.jsonl");
const done = new Set(load(out).filter(r => !r.error).map(r => [r.id, r.open, r.skills].join())), pick = arg("ids", "").split(",").filter(Boolean), app = await boot(), began = Date.now(), queue = [], SEEDS = [1009, 2018, 3027, 4036];
const base = Object.fromEntries((existsSync(here + "opener-base.json") ? JSON.parse(readFileSync(here + "opener-base.json", "utf8")) : []).map(x => [x.id, x.skills])); // 加入開局技能之前的五招
const probe = await app.newPage();
for (const r of ROUTES.filter(r => !pick.length || pick.includes(r.id))) {
  const labs = labsOf(r.job), help = Object.fromEntries((partners.find(p => p.id === r.job && p.main === r.main)?.rows ?? []).filter(x => !x.error).map(x => [x.skill, x.one + x.many]));
  const starts = await probe.page.evaluate(job => [...new Set(Object.values(G.It).filter(t => t.start && G.ao(job).includes(t.job)).map(t => t.start.skill))], r.game ?? r.job), usable = starts.filter(k => labs[k] && !labs[k].zero && labs[k].eligible !== false); if (!swap && !usable.length) continue;
  // 要讓出一格時，換掉對主力輸出幫助最小的一招；生存技保留
  const use = { ...r.use }, weak = r.skills.slice(1).filter(k => use[k] !== "生").sort((a, b) => (help[a] ?? 0) - (help[b] ?? 0))[0];
  const others = Object.keys(help).filter(k => k !== r.main && !r.skills.includes(k) && labs[k]?.eligible !== false).sort((a, b) => help[b] - help[a]).slice(0, 2);
  // 為了開局技能換過招的路線：比「原本五招」和「把被換掉的招放回來、改換別的」
  const before = base[r.id], gone = before?.find(k => !r.skills.includes(k)), free = r.skills.slice(1).filter(k => use[k] !== "生" && k !== r.open);
  const list = swap && gone && r.open ? [[r.open, r.skills], [null, before], ...free.map(k => [r.open, r.skills.map(x => x === k ? gone : x)])] : swap ? [[r.open ?? null, r.skills], ...others.map(k => [r.open ?? null, r.skills.map(x => x === (weak === r.open ? r.skills.slice(1).filter(y => use[y] !== "生" && y !== r.open).sort((a, b) => (help[a] ?? 0) - (help[b] ?? 0))[0] : weak) ? k : x)])] : [[null, base[r.id] ?? r.skills], ...usable.map(k => [k, (base[r.id] ?? r.skills).includes(k) ? base[r.id] ?? r.skills : (base[r.id] ?? r.skills).map(x => x === weak ? k : x)])];
  for (const [open, skills] of list) if ((!bare || !open) && !done.has([r.id, open, skills].join())) queue.push({ r, labs, open, skills, drop: skills === r.skills ? null : r.skills.find(k => !skills.includes(k)) ?? null, add: skills.find(k => !r.skills.includes(k)) ?? null, gain: skills === r.skills ? 0 : (help[skills.find(k => !r.skills.includes(k))] ?? 0) - (help[r.skills.find(k => !skills.includes(k))] ?? 0) });
}
await probe.close(); const total = queue.length; console.log("待測", total);
await Promise.all(Array.from({ length: +arg("workers", 3) }, async () => { let s = await app.newPage(), used = 0;
  while (queue.length) { const { r, labs, open, skills, drop, add, gain } = queue.shift(), row = { id: r.id, open, skills, drop, add, gain }; if (++used > 4) { await s.close(); s = await app.newPage(); used = 1; }
    try { Object.assign(row, await s.page.evaluate(async ([x, labs, seeds, swap]) => { const { build, check } = SIM.compose(x, labs); if (!check.legal || check.missing || check.bad.length) return { invalid: check.bad.join() || "不合法" }; const o = {}; for (const mode of ["raid3", "raid2"]) { const l = []; for (const seed of seeds) { const r = await SIM.play(build, { mode, seed }); l.push([r.win ? 1 : 0, Math.round(r.time), r.level]); } o[mode] = l; if (l.filter(z => z[0]).length >= 3) break; } if (swap) o.world = [Math.round((await SIM.play(build, { mode: "world", seed: seeds[0] })).score), Math.round((await SIM.play(build, { mode: "world", seed: seeds[1] })).score)]; return o; }, [{ ...r, open, skills, stand: duels.find(d => d.id === r.job && d.skill === r.main)?.stand ?? 170, job: r.game ?? r.job }, labs, SEEDS, swap])); } catch (e) { row.error = String(e).slice(0, 200); await s.close(); s = await app.newPage(); used = 0; }
    appendFileSync(here + "results/" + out, JSON.stringify(row) + "\n"); const w = m => row[m] ? row[m].filter(z => z[0]).length + "/4" : "—"; console.log(((Date.now() - began) / 60000).toFixed(1), "分", total - queue.length, "/", total, r.id, "開局", open ?? "無", drop ? "換掉 " + drop + " 改 " + add : "", row.error ?? row.invalid ?? `噩夢 ${w("raid3")} 困難 ${w("raid2")} ${row.world ?? ""}`); }
  await s.close(); }));
await app.close();
