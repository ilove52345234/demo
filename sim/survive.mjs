// 以世界王配置為底，只換卡片或裝備，找出換最少件就能過 95% 的配置：node sim/survive.mjs <攻略> <boss|solo|raid> <輸出檔> [--n 50] [--first 20] [--workers 4] [--limit 270]
// 1. 目前線上配置、不換、復活卡 1～4 張各打滿 n 場  2. 換一件的全部試；沒有合格才試換兩件，再不行才換三件
// 3. 其他組合先打 first 場，輸太多而不可能到 95% 就停，其餘打滿 n 場  4. 合格者選實戰輸出最高的，換另一批種子再打 n 場確認
// 遠征噩夢找不到合格的，就往下一個難度用同樣方法找
// --opener <技能>：和 --points 一起用，天賦改成開局就有這招，再選配點和換卡；輸出損失仍和原本的世界王配置比
// --points：只針對只換卡片過不了的難度，先選配點，再用同樣方法找最少的換卡；讀 results/swaps-2.14.1.jsonl
import { appendFileSync, readFileSync, writeFileSync } from "node:fs"; import { boot } from "./boot.mjs"; import { ROUTES } from "./routes.mjs"; import { labsOf } from "./write-guides.mjs"; import { lifeCards } from "./options.mjs"; import { apply, bestPoint, choose, count, extend, fromKey, life, none, pairs, passed, points, singles } from "./swaps.mjs";
const [id, stage, out] = process.argv.slice(2), arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i < 0 ? d : +process.argv[i + 1]; }, N = arg("n", 50), FIRST = Math.min(N, arg("first", 20)), LIMIT = arg("limit", 270), t0 = Date.now(), mins = () => (Date.now() - t0) / 6e4;
const lines = f => readFileSync(new URL("results/" + f, import.meta.url), "utf8").split("\n").filter(Boolean).map(l => JSON.parse(l)), r = ROUTES.find(q => q.id === id), labs = labsOf(r.job), rec = w => lines(`patch-${w}-2.14.1.jsonl`).find(q => q.id === id);
const at = process.argv.indexOf("--opener"), OPEN = at < 0 ? null : process.argv[at + 1], world = rec("boss").x, x0 = OPEN ? { ...world, open: OPEN } : world, now = rec(stage).x, MODES = { boss: ["world", "dungeon"], solo: ["top"], raid: ["raid3"] }[stage], pick = Array.from({ length: N }, (_, i) => 1009 * (i + 1)), exam = Array.from({ length: N }, (_, i) => 500009 + i * 7717);
writeFileSync(out, ""); const app = await boot(), lanes = await Promise.all(Array.from({ length: arg("workers", 4) }, () => app.lane())), save = o => appendFileSync(out, JSON.stringify(o) + "\n"), say = (...a) => console.log(mins().toFixed(1), "分", id, stage, ...a);
const ask = async (lane, f, a) => { for (let k = 0; ; k++) { let p; try { p = await lane.page(); return await p.evaluate(f, a); } catch (e) { if (k >= 2) throw e; } finally { await p?.close().catch(() => {}); } } };
const built = new Map(), build = async x => { const k = JSON.stringify(x); if (!built.has(k)) built.set(k, await ask(lanes[0], ([x, l]) => { try { const { build: b, check: c } = SIM.compose(x, l); if (!c.legal || c.missing || c.bad.length) return null; const { order, ...rest } = b; return rest; } catch { return null; } }, [x, labs])); return built.get(k); };
const benched = new Map(), bench = async x => { const k = JSON.stringify(x); if (!benched.has(k)) { const v = await ask(lanes[0], ([x, l]) => SIM.lateValue(x, l), [x, labs]); benched.set(k, v ? Math.sqrt(Math.max(1, v[0]) * Math.max(1, v[1])) : 0); } return benched.get(k); };
const played = new Map();
async function one(lane, b, mode, seed) { try { return await ask(lane, async ([b, mode, seed]) => {
  if (mode.startsWith("skill")) { const q = await SIM.official(b, mode === "skill1" ? 1 : 40, seed); return { win: true, deaths: 0, dps: q.dps, time: q.time }; }
  const start = G.start, falls = []; // 記下每次倒下的致命一擊；不用亂數，所以不影響結果
  G.start = async (...a) => { const w = await start(...a), z = w.time, hurt = w.hurtPlayer.bind(w); w.hurtPlayer = (e, from, pure, magic, fire) => { const hp = w.hp, used = w.revivesUsed, was = w.player.dead, q = hurt(e, from, pure, magic, fire); if (w.revivesUsed > used || w.player.dead && !was) falls.push([+(w.time - z).toFixed(1), from?.def?.id ?? "場地", from?.def?.boss ? 1 : 0, Math.round(e), Math.round(hp), Math.round(w.stats.maxHp)]); return q; }; return w; };
  try { const q = await SIM.play(b, { mode, seed }); return { win: "fallen" in q ? !q.fallen : q.win, deaths: q.deaths, dps: q.dps, score: q.score, time: q.time, level: q.level, bossKills: q.bossKills, falls }; } finally { G.start = start; } }, [b, mode, seed]); } catch (e) { return { error: String(e).slice(0, 200), win: false, deaths: 0, dps: 0, time: 0 }; } }
const LINE = .95, spare = Math.floor(N * (1 - LINE) + 1e-9), mean = (l, f) => l.reduce((a, q) => a + f(q), 0) / Math.max(1, l.length), pct = v => (v * 100).toFixed(1) + "%";
const sum = (rows, modes) => { const win = rows.filter(q => q.win); return { n: rows.length, wins: win.length, modes: Object.fromEntries(modes.map(m => { const l = rows.filter(q => q.mode === m); return [m, { n: l.length, wins: l.filter(q => q.win).length, dps: Math.round(mean(l, q => q.dps)) }]; })), progress: +mean(rows, q => q.win ? 1 : .9 * Math.min(1, q.time / 600)).toFixed(4), deaths: +mean(rows, q => q.deaths).toFixed(2), dps: Math.round(mean(rows, q => q.dps)), winDps: Math.round(mean(win, q => q.dps)), errors: rows.filter(q => q.error).length }; };
const show = s => `過 ${s.wins}/${s.n} 倒下 ${s.deaths} DPS ${Math.round(s.dps / 1e4)} 萬${s.errors ? " 錯誤 " + s.errors : ""}`;
// 同一配置、同一種子只打一次；early 為真時，打完前 FIRST 場後只要確定到不了 95% 就停
async function fight(x, seeds, modes, tag, early = false) { const b = await build(x); if (!b) return null; const key = JSON.stringify(b), rows = [], lost = m => rows.filter(q => q.mode === m && !q.win).length;
  const batch = async todo => { const left = []; for (const [m, s] of todo) { const q = played.get(key + m + s); if (q) rows.push(q); else left.push([m, s]); }
    await Promise.all(lanes.map(async lane => { while (left.length) { const [mode, seed] = left.shift(), q = { mode, seed, ...await one(lane, b, mode, seed) }; if (!q.error) played.set(key + mode + seed, q); rows.push(q); save({ kind: "game", id, stage, tag, cards: lifeCards(x), ...q }); } })); };
  const cut = early ? [FIRST, ...Array.from({ length: Math.ceil((seeds.length - FIRST) / 12) }, (_, i) => Math.min(seeds.length, FIRST + 12 * (i + 1)))] : [seeds.length]; let from = 0;
  for (const to of cut) { await batch(modes.flatMap(m => seeds.slice(from, to).map(s => [m, s]))); from = to; if (early && modes.some(m => lost(m) > spare)) break; }
  return { ...sum(rows, modes), full: from === seeds.length }; }
const report = { kind: "report", id, stage, line: LINE, levels: [] };
if (stage === "boss") for (const m of ["skill1", "skill40"]) { report[m] = await fight(x0, exam, [m], "正式"); say(m, show(report[m])); }
// 換卡前後除了卡片以外都必須相同，否則停止
let base = x0, b0 = await build(x0); if (!b0) throw Error("世界王配置不合法"); const holes = Object.fromEntries(b0.gear.map(g => [g[0], g[6].length])), rest = b => JSON.stringify({ ...b, gear: b.gear.map(g => [...g.slice(0, 6), g[7]]) });
const wear = async c => { const x = apply(base, c, holes), b = await build(x); if (!b) throw Error("換卡後不合法：" + c.name); if (rest(b) !== rest(b0)) throw Error("動到卡片以外的東西：" + c.name); const moved = b.gear.filter((g, i) => JSON.stringify(g[6]) !== JSON.stringify(b0.gear[i][6])).length; if (moved !== count(c).pieces) throw Error(`${c.name} 應換 ${count(c).pieces} 件，實際 ${moved} 件`); return x; };
const full = await bench(world), loss = async x => +(1 - await bench(x) / full).toFixed(4); if (!full) throw Error("木樁算不出來");
const POINTS = process.argv.includes("--points"); if (!POINTS) { report.now = { cards: lifeCards(now), loss: await loss(now), ...await fight(now, exam, MODES, "目前") }; say("目前線上配置", show(report.now)); save(report); }
const tidy = ({ c, x, ...s }) => ({ name: c.name, key: c.key, ...count(c), ...s });
async function search(modes, curve) { const tried = new Map(), out = { modes, tried: [] };
  const test = async (c, early = true) => { const x = await wear(c), s = { c, x, loss: await loss(x), ...await fight(x, pick, modes, c.name, early) }; tried.set(c.key, s); say(modes.join(), c.name, `損失 ${pct(s.loss)}`, show(s)); return s; };
  const plain = await test(none, false); if (curve && plain.wins < plain.n) { out.curve = []; for (let k = 0; k <= 4; k++) { const s = k ? await test(life(k, holes), false) : plain; out.curve.push({ k, ...tidy(s) }); } report.curve = out.curve; save(report); }
  const confirm = async list => { for (const s of choose(list).slice(0, 3)) { const e = await fight(s.x, exam, modes, "正式：" + s.c.name), both = { modes: Object.fromEntries(modes.map(m => [m, { n: s.modes[m].n + e.modes[m].n, wins: s.modes[m].wins + e.modes[m].wins }])) }; (out.exams ??= []).push({ name: s.c.name, ...e }); say("確認", s.c.name, show(e)); if (passed(both, LINE)) return { ...tidy(s), x: s.x, exam: e, sure: passed(e, LINE) }; } return null; };
  let layer = [none]; for (let size = 0; size <= 3 && !out.pick; size++) { if (size === 1) layer = singles(holes); if (size === 2) layer = pairs(holes);
    if (size === 3) layer = extend([...tried.values()].filter(s => s.c.parts.length === 2).sort((a, b) => b.progress - a.progress).slice(0, 4).map(s => s.c), holes);
    for (const c of layer) { if (mins() > LIMIT) { out.cut = report.cut = true; break; } if (!tried.has(c.key)) await test(c); }
    const good = layer.map(c => tried.get(c.key)).filter(s => s?.full && passed(s, LINE)); if (good.length) out.pick = await confirm(good); if (out.cut) break; }
  // 三件內都不合格：列出最接近的一套，打滿兩批種子
  if (!out.pick) { const top = [...tried.values()].sort((a, b) => b.progress - a.progress)[0], s = await test(top.c, false), e = await fight(s.x, exam, modes, "正式：" + s.c.name); out.closest = { ...tidy(s), x: s.x, exam: e }; say("最接近", s.c.name, show(e)); }
  out.tried = [...tried.values()].map(tidy); return out; }
if (POINTS) { report.points = true; if (OPEN) { const b = await build(world); report.opener = { skill: OPEN, before: b.talents, after: b0.talents }; if (JSON.stringify({ ...b, talents: 0 }) !== JSON.stringify({ ...b0, talents: 0 })) throw Error("開局天賦動到天賦以外的東西"); } const old = lines("swaps-2.14.1.jsonl").find(q => q.id === id && q.stage === stage), b1 = b0, bare = b => JSON.stringify({ ...b, stats: 0 });
  const only = process.argv.includes("--only") ? process.argv[process.argv.indexOf("--only") + 1] : null; if (only) report.only = only; // 只補測一個難度
  for (const level of old.levels.filter(l => !l.pick && (!only || l.modes[0] === only))) { const scan = [], hint = fromKey(level.closest.key, holes);
    for (const p of points(b1.stats, !!OPEN)) { base = { ...x0, want: { ...x0.want, ...p.want } }; b0 = await build(base); if (!b0 || bare(b0) !== bare(b1)) throw Error("動到配點以外的東西：" + p.name);
      for (const c of [none, hint]) { const x = await wear(c), s = { point: p, base, b0, c, x, loss: await loss(x), ...await fight(x, pick, level.modes, p.name + "＋" + c.name, true) }; scan.push(s); say(level.modes.join(), p.name, c.name, `損失 ${pct(s.loss)}`, show(s)); } }
    const best = bestPoint(scan); ({ base, b0 } = best); say("採用配點", best.point.name, JSON.stringify(b0.stats)); const s = await search(level.modes, false);
    report.levels.push({ ...s, point: best.point.name, stats: b0.stats, scan: scan.map(({ point, base, b0, ...q }) => ({ point: point.name, stats: b0.stats, ...tidy(q) })) }); save(report); say(level.modes.join(), s.pick ? "選定 " + s.pick.name : "沒有合格"); if (s.pick || mins() > LIMIT) break; }
} else for (const modes of stage === "raid" ? [["raid3"], ["raid2"], ["raid1"], ["raid0"]] : [MODES]) { const s = await search(modes, !report.levels.length); report.levels.push(s); save(report); say(modes.join(), s.pick ? "選定 " + s.pick.name : "沒有合格"); if (s.pick || mins() > LIMIT) break; }
report.done = true; report.minutes = +mins().toFixed(1); save(report); await app.close(); console.log("完成", id, stage, report.minutes, "分");
