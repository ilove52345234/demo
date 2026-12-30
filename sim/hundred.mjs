// 每項加測到 100 場，有倒下的再比較 0～4 張復活卡：node sim/hundred.mjs <攻略> <輸出檔> [--n 100] [--workers 4]
// 每場都開全新分頁，場次之間不會互相影響；各種張數用同一批種子，差異只來自復活卡
// 復活卡從 0 張往上加，100 場全過就停，最多 4 張；拿掉的格子放回該職業原本的飾品卡
import { appendFileSync, readFileSync, writeFileSync } from "node:fs"; import { boot } from "./boot.mjs";
const [guide, out] = process.argv.slice(2), arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i < 0 ? d : +process.argv[i + 1]; }, N = arg("n", 100), LIFE = 4144, t0 = Date.now();
const load = d => JSON.parse(readFileSync(new URL(`builds/${d}guide-${guide}.json`, import.meta.url), "utf8")), builds = { boss: load(""), solo: load("solo/"), raid: load("raid/") };
const acc = b => b.gear.filter(g => /^acc/.test(g[0])), count = b => acc(b).flatMap(g => g[6]).filter(c => c === LIFE).length, plain = acc(builds.boss)[0][6][0]; if (plain === LIFE) throw Error("世界王配置不該有復活卡");
const withCards = (b, n) => { const c = structuredClone(b); let k = n; for (const g of acc(c)) g[6] = g[6].map(() => k-- > 0 ? LIFE : plain); return c; };
const seeds = Array.from({ length: N }, (_, i) => 500009 + i * 7717), app = await boot(), cache = new Map(); writeFileSync(out, "");
async function one(b, mode, seed) { for (let tries = 0; ; tries++) { const s = await app.newPage(); try { return await s.page.evaluate(async ([b, mode, seed]) => {
  if (mode.startsWith("skill")) { const r = await SIM.official(b, mode === "skill1" ? 1 : 40, seed); return { dps: r.dps, win: true, deaths: 0 }; }
  const start = G.start, falls = [];
  // 記下每次倒下的致命一擊；不使用亂數，所以不影響結果
  G.start = async (...a) => { const w = await start(...a), t0 = w.time, hurt = w.hurtPlayer.bind(w); w.hurtPlayer = (e, from, pure, magic, fire) => { const hp = w.hp, used = w.revivesUsed, was = w.player.dead, r = hurt(e, from, pure, magic, fire);
    if (w.revivesUsed > used || w.player.dead && !was) falls.push([+(w.time - t0).toFixed(1), from?.def?.id ?? "場地", from?.def?.boss ? 1 : 0, Math.round(e), Math.round(hp), Math.round(w.stats.maxHp)]); return r; }; return w; };
  try { const r = await SIM.play(b, { mode, seed }); return { win: r.win, deaths: r.deaths, fallen: r.fallen, dps: r.dps, score: r.score, time: r.time, level: r.level, bossKills: r.bossKills, stuck: r.stuck, falls }; } finally { G.start = start; } }, [b, mode, seed]); } catch (e) { if (tries >= 2) return { error: String(e).slice(0, 200) }; } finally { await s.close().catch(() => {}); } } }
async function run(kind, mode, n) { const b = withCards(builds[kind], n), key = mode + n; if (cache.has(key)) return cache.get(key); const todo = [...seeds], rows = [];
  await Promise.all(Array.from({ length: arg("workers", 4) }, async () => { while (todo.length) { const seed = todo.shift(), row = { id: guide, mode, cards: n, now: n === count(builds[kind]), seed, ...await one(b, mode, seed) }; rows.push(row); appendFileSync(out, JSON.stringify(row) + "\n"); } }));
  const ok = rows.filter(r => !r.error), sum = { mode, n, wins: ok.filter(r => r.win).length, deaths: ok.reduce((a, r) => a + (r.deaths ?? 0), 0), dps: ok.reduce((a, r) => a + r.dps, 0) / Math.max(1, ok.length), bad: rows.length - ok.length };
  cache.set(key, sum); console.log(((Date.now() - t0) / 6e4).toFixed(1), "分", guide, mode, `復活卡${n}張${n === count(builds[kind]) ? "（目前）" : ""}`, `過 ${sum.wins}/${ok.length}`, `倒下 ${sum.deaths} 次`, Math.round(sum.dps / 1e4) + " 萬", sum.bad ? `錯誤 ${sum.bad}` : ""); return sum; }
const sweep = async (kind, mode) => { const now = await run(kind, mode, count(builds[kind])); if (!now.deaths) return [now]; const l = []; for (let n = 0; n <= 4; n++) { const s = await run(kind, mode, n); l.push(s); if (s.wins + s.bad >= N) break; } return l; };
for (const m of ["skill1", "skill40"]) await run("boss", m, 0);
for (const m of ["world", "dungeon"]) await sweep("boss", m);
await sweep("solo", "top");
// 噩夢過不了一半，再往下找能過的難度；目前的張數和過最多場的張數都找
const night = await sweep("raid", "raid3"), pick = [...night].sort((a, b) => b.wins - a.wins || a.n - b.n)[0];
for (const n of new Set([count(builds.raid), pick.n])) for (let lv = 3; lv >= 0; lv--) { const s = await run("raid", "raid" + lv, n); if (s.wins >= N / 2) break; }
await app.close(); console.log("完成", guide, ((Date.now() - t0) / 6e4).toFixed(1), "分");
