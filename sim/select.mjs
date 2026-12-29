// 依「主力一直升、其他四招只有 1 級」重選四招：node sim/select.mjs [--ids a,b] [--workers 3]
// 候選用後期搭檔實測（主力 45 張卡）排序，再用整套實戰決定；種子和正式測試不同。結果寫入 sim/results/select-<版本>.jsonl，可接續
import { appendFileSync, existsSync, readFileSync } from "node:fs"; import { fileURLToPath } from "node:url";
import { boot } from "./boot.mjs"; import { ROUTES } from "./routes.mjs"; import { labsOf } from "./write-guides.mjs";
const here = fileURLToPath(new URL("./", import.meta.url)), arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i < 0 ? d : process.argv[i + 1]; };
const load = f => existsSync(here + "results/" + f) ? readFileSync(here + "results/" + f, "utf8").split("\n").filter(Boolean).map(JSON.parse) : [];
const out = "select-2.14.1.jsonl", late = load("partners-45-2.14.1.jsonl").filter(r => r.rows), duels = load("duel-2.14.1.jsonl"), keyOf = r => [r.id, r.open, r.spec, [...r.skills].sort()].join(), done = new Set(load(out).filter(r => !r.error).map(keyOf));
const ids = arg("ids", "").split(",").filter(Boolean), app = await boot(), began = Date.now(), queue = [], SEEDS = [1009, 2018, 3027, 4036], SPECS = [[0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1]];
const todo = ROUTES.filter(r => !ids.length || ids.includes(r.id));
await Promise.all([1, 2, 3, 4].map(async () => { const probe = await app.newPage(); while (todo.length) { const r = todo.shift();
  const labs = labsOf(r.job), rows = late.find(p => p.id === r.job && p.main === r.main)?.rows.filter(x => !x.error) ?? [], worth = Object.fromEntries(rows.map(x => [x.skill, Math.log(Math.max(.3, 1 + x.one)) + Math.log(Math.max(.3, 1 + x.many))]));
  const aid = Object.fromEntries(rows.filter(x => x.buff && worth[x.skill] > .03).map(x => [x.skill, 1]));
  const stand = duels.find(d => d.id === r.job && d.skill === r.main)?.stand ?? 170, live = r.skills.slice(1).filter(k => r.use[k] === "生"), keep = [...new Set([r.open && r.open !== r.main ? r.open : null, ...live].filter(Boolean))];
  const list = [{ tag: "現在", open: r.open ?? null, spec: r.spec, skills: r.skills }], seen = new Set([keyOf({ id: r.id, open: r.open ?? null, ...r })]);
  const add = (tag, spec, open, base) => { list.push({ tag, spec, open, base }); };
  // 輔助優先：先拿有效的增益技，不夠再用輸出技補滿
  if (Object.keys(aid).length) { add("輔助優先", r.spec, r.open ?? null, keep); list.at(-1).aid = true; if (r.open && r.open !== r.main) { add("輔助優先不帶開局", r.spec, null, live); list.at(-1).aid = true; } }
  add("同分支重選", r.spec, r.open ?? null, keep);
  if (live.length) add("少一招生存", r.spec, r.open ?? null, keep.filter(k => k !== live.at(-1)));
  if (r.open && r.open !== r.main) add("不帶開局技能", r.spec, null, live);
  for (const spec of SPECS.filter(s => s[0] !== r.spec[0] || s[1] !== r.spec[1])) if ([...spec].sort().join() !== [...r.spec].sort().join() && spec[0] < spec[1]) add("換分支", spec, r.open ?? null, keep);
  // 每個版本由增幅高到低補滿五招；不合法的招式（分支或武器不能用）跳過
  const made = await probe.page.evaluate(([x, labs, list, worth, aid]) => list.map(c => {
    const ok = skills => { try { const { check } = SIM.compose({ ...x, spec: c.spec, open: c.open ?? undefined, skills }, labs); return check.legal && !check.missing && !check.bad.length; } catch { return false; } };
    if (c.skills) return c; let skills = [...new Set([x.main, c.open].filter(Boolean))]; if (!ok(skills)) return null; for (const k of c.base) if (!skills.includes(k) && ok([...skills, k])) skills.push(k); if (c.open && c.open !== x.main && !skills.includes(c.open)) return null;
    for (const k of Object.keys(worth).filter(k => worth[k] > 0).sort((a, b) => c.aid ? (aid[b] ?? 0) - (aid[a] ?? 0) || worth[b] - worth[a] : worth[b] - worth[a])) { if (skills.length >= 5) break; if (!skills.includes(k) && ok([...skills, k])) skills.push(k); }
    return skills.length === 5 ? { ...c, skills } : null; }), [{ ...r, stand, job: r.game ?? r.job }, labs, list, worth, aid]);
  for (const c of made.filter(Boolean)) { const k = keyOf({ id: r.id, ...c }); if (c.tag !== "現在" && seen.has(k)) continue; seen.add(k); if (!done.has(k)) queue.push({ r, labs, stand, c, gain: c.skills.slice(1).reduce((s, k) => s + (worth[k] ?? 0), 0) }); }
} await probe.close(); }));
const total = queue.length; console.log("待測", total); for (const q of queue) console.log("候選", q.r.id, q.c.tag, q.c.spec.join(""), q.c.open ?? "無", q.c.skills.slice(1).join(" "), q.gain.toFixed(2)); if (process.argv.includes("--list")) { await app.close(); process.exit(); }
await Promise.all(Array.from({ length: +arg("workers", 3) }, async () => { let s = await app.newPage(), used = 0;
  while (queue.length) { const { r, labs, stand, c, gain } = queue.shift(), row = { id: r.id, tag: c.tag, open: c.open, spec: c.spec, skills: c.skills, gain: +gain.toFixed(3) }; if (++used > 4) { await s.close(); s = await app.newPage(); used = 1; }
    try { Object.assign(row, await s.page.evaluate(async ([x, labs, seeds]) => { const { build } = SIM.compose(x, labs), o = {}, play = async (mode, seed) => { const z = await SIM.play(build, { mode, seed }); return mode === "world" ? [Math.round(z.score), Math.round(z.dps), z.deaths] : [z.win ? 1 : 0, Math.round(z.time), z.level, z.deaths]; };
      for (const mode of ["world", "raid3"]) { o[mode] = []; for (const seed of mode === "world" ? seeds.slice(0, 2) : seeds) o[mode].push(await play(mode, seed)); }
      if (o.raid3.filter(z => z[0]).length < 3) { o.raid2 = []; for (const seed of seeds) o.raid2.push(await play("raid2", seed)); } return o; }, [{ ...r, spec: c.spec, open: c.open ?? undefined, skills: c.skills, stand, job: r.game ?? r.job }, labs, SEEDS])); } catch (e) { row.error = String(e).slice(0, 200); await s.close(); s = await app.newPage(); used = 0; }
    appendFileSync(here + "results/" + out, JSON.stringify(row) + "\n"); const w = m => row[m] ? row[m].filter(z => z[0]).length + "/4" : "—";
    console.log(((Date.now() - began) / 60000).toFixed(1), "分", total - queue.length, "/", total, r.id, c.tag, c.spec.join(""), c.open ?? "無", c.skills.slice(1).join(" "), row.error ?? `噩夢${w("raid3")} 困難${w("raid2")} 世界王${Math.round((row.world[0][0] + row.world[1][0]) / 2)}`); }
  await s.close(); }));
await app.close();
