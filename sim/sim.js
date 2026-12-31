// 頁面內的模擬核心：木樁、世界王、遠征都用真正的遊戲戰鬥，這裡只負責選卡、走位與記錄
(() => {
const SIM = window.SIM = {}, STEP = .05;
const DEALT = new WeakMap();
// 真實傷害：扣掉打在屍體上的溢出部分
function meter(w) {
  const m = { total: 0, by: {} }; DEALT.set(w, m);
  const log = w.logDamage.bind(w);
  w.logDamage = (src, part, n, hp, shown) => { const real = Math.min(n, Math.max(0, hp ?? n)); if (real > 0) { m.total += real; m.by[src ?? "其他"] = (m.by[src ?? "其他"] ?? 0) + real; } return log(src, part, n, hp, shown); };
  return m;
}
const realRandom = Math.random;
async function seedAll(seed) {
  await G.seed(seed); let r = seed >>> 0 || 1;
  Math.random = () => { r = (r + 0x6D2B79F5) >>> 0; let t = r; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
SIM.hero = b => {
  const inventory = [], equipped = {};
  for (const [slot, id, tier, quality, refine, affixes, cards, jewels] of b.gear) {
    const uid = "sim-" + slot;
    inventory.push({ uid, itemId: +id, tier, quality, refine, cards: cards.map(c => c && Number(c)), jewels: [...jewels], affixes: affixes.map(([stat, value, skill]) => skill ? { stat, value, skill } : { stat, value }) });
    equipped[slot] = uid;
  }
  const rank2 = (G._e(b.job).rank ?? 1) >= 2;
  const h = { ...G.OI(b.job, true), job: b.job, ...rank2 ? { promotion: b.job } : {}, id: "sim", name: "sim", slot: 0, level: 99, jobLevel: 100, stagesCleared: ["prt_castle"],
    talents: { ...b.talents }, look: { gender: b.gender ?? "m", hair: 1, hairColor: 0, cloth: 0 }, record: G.II(), stats: { ...b.stats }, inventory, equipped,
    pet: b.pet?.[0] ?? null, pvpPets: { pets: b.pet ? { [b.pet[0]]: { intimacy: b.pet[1], acc: b.pet[2] } } : {} } };
  if (rank2) { h.spec = b.spec?.[0] ?? 0; const adv = G.glastAdvancement(h); if (adv) { h.advancedJob = adv.id; if (b.spec?.[1] != null) h.secondarySpec = b.spec[1]; } else if (b.spec?.[1] != null && G.specializationLimit(h) > 1) h.secondarySpec = b.spec[1]; }
  return h;
};
let parts = new Map(), scene = null, sharing = false; SIM.share = true;
SIM.scene3d = (map, UE) => {
  if (!sharing || !SIM.share) return null;
  if (scene?.map !== map || ++scene.used > 60) { scene?.drop(); const world = new UE(map, document.getElementById("stage")), drop = world.dispose.bind(world); world.dispose = () => {}; scene = { map, world, drop, used: 0 }; }
  return scene.world;
};
// 官方技能測試場：直接使用遊戲的 SkillTestBattle，不經過選單
SIM.practice = async (b, { skill = b.main, count = 1, picks = [], items = {}, secs = 300, seed = 7, extra = [], traits, starts = false, sturdy = false } = {}) => {
  if (G.world()) G.close(); G.Es.ticker.stop();
  const hero = SIM.hero(b), stage = G.practiceStage(G.pt.prontera, count), look = G.characterSpriteLook(hero), equip = G.Qs(hero), loadout = { ...G.yg(hero), missingWeapon: null };
  if (!starts) loadout.starts = [];
  const key = JSON.stringify([b.job, b.gender, look, equip, loadout.pet]);
  if (!parts.has(key)) { const sheets = G.eW(stage); if (loadout.pet) sheets.add(G.Wo(loadout.petLook ?? G.oo(loadout.pet)));
    if (parts.size > 6) parts.clear();
    parts.set(key, (await Promise.all([G.Ta(G.Cn(hero), look, equip), G.re.loadMap(stage.map), G.re.loadBattle(), G.requireSheets(G.re, [...sheets, "fx_angelwing", "fx_angelfeather"])]))[0]); }
  await seedAll(seed); sharing = true;
  const no = () => {}, w = new G.SkillTestBattle(G.Es, G.Oc(hero), parts.get(key), loadout, { onLevelUp: no, onChest: no, onLoot: no, onDrop: no, onBosses: no, onBanhammer: no, onAnnounce: no, onGameOver: no }, G.SKILL_TEST, stage);
  sharing = false; G.setWorld(w);
  try {
    w.look = { look, equip, promotion: hero.promotion, awakened: G.awakened$(hero) }; w.charExp = new G.Iw(hero, { charExp: 0, jobExp: 0 });
    w.setDifficulty({ ...G.An, pace: 1 }); w.updateReadout = no; w.showResults = no;
    w.prepare({ skill, count, items }, G.Rs);
    const choices = await G.choices(), names = [];
    for (const want of picks) { const c = choices(w).find(c => c.upgrade.aspect === want || c.label === want); if (c) { w.weapons[0].applyUpgrade(c.upgrade); names.push(want); } }
    w.recomputeStats();
    const next = choices(w).map(c => c.upgrade.aspect && c.upgrade.aspect !== "effect" ? c.upgrade.aspect : c.label);
    if (extra.length) w.grantSkills(extra);
    if (sturdy) { const spawn = w.spawn.bind(w); w.spawn = () => { spawn(); for (const e of w.enemies) if (!e.sturdy) { e.sturdy = true; e.maxHp *= 1e4; e.hp *= 1e4; } }; } // 血量放大一萬倍，看不受秒殺限制的輸出
    w.nextReadout = 1e9; w.state = "playing"; const t0 = performance.now(), m = meter(w);
    while (w.time < secs - 1e-6 && w.state === "playing") w.tick(STEP);
    const s = w.stats;
    return { total: Math.round(w.total), dps: w.total / w.time, kills: w.kills, picks: names, next, by: m.by, slots: [...w.slots], pool: G.eligibleSkillCards(b.job, loadout), hp: s.maxHp, armor: s.armor, def: s.def, dr: s.damageReduction, flee: s.flee, revives: s.revives ?? 0, ms: Math.round(performance.now() - t0) };
  } finally { Math.random = realRandom; G.close(); }
};

// ---- 配置搜尋：每個職業的等級、階級、品質、精煉、詞條與寶石等級都相同，只搜尋「怎麼選」 ----
const GEAR = ["weapon", "shield", "head_top", "head_mid", "head_low", "armor", "garment", "shoes", "acc1", "acc2"], STATS = ["str", "agi", "vit", "int", "dex", "luk"];
const RULE = SIM.RULE = { tier: 4, quality: 5, refine: 4, jewel: 2, skillAffix: .15, picks: 15 };
let rnd = Math.random;
const mulberry = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const roll = n => Math.floor(rnd() * n), any = l => l[roll(l.length)];
const isDamage = id => { const k = G.we[id]; return k?.kind === "weapon" && k.create && !k.tags?.some(t => t === "basic" || t === "buff"); };
let affixMax = null;
function affixes() { // 直接向遊戲抽詞條，取得這個階級與品質的組成和數值
  if (affixMax) return affixMax; const v = {}; let shape = 0;
  for (let i = 0; i < 800; i++) { const l = G.Sh(RULE.quality, RULE.tier, 2303, "monk").filter(a => !a.skill && a.stat !== "basic"); shape = Math.max(shape, l.length); for (const a of l) v[a.stat] = Math.max(v[a.stat] ?? 0, a.value); }
  return affixMax = { v, offense: Object.keys(v).filter(k => ["crit", "cd", "area", "pierce"].includes(k)), shape };
}
SIM.affixes = affixes;
const catalogs = new Map();
function catalog(job, gender) {
  const key = job + gender; if (catalogs.has(key)) return catalogs.get(key);
  const hero = SIM.hero({ job, gender, gear: [], talents: {}, stats: Object.fromEntries(STATS.map(s => [s, 1])) }), items = {}, cards = {};
  for (const slot of GEAR) items[slot] = Object.values(G.Ae).filter(d => !d.starter && G.uI(d, job).includes(slot) && G.Ao(hero, d))
    .map(d => ({ id: d.id, type: d.wtype, two: d.slot === "weapon" && G.Vo(d), body: G.LE(d.slot), kind: d.slot, holes: G.ig(d.id, RULE.quality), refine: !!G.R5(d), score: G.Xo({ ...G.Lh(d.id, G.ig(d.id, RULE.quality)), uid: "x", tier: RULE.tier, quality: RULE.quality, refine: 0, affixes: [], cards: [], jewels: [] }, job, hero) })).sort((a, b) => b.score - a.score);
  for (const c of Object.values(G.Zt)) (cards[c.compound] ??= []).push([c.id, G.Wl(c.id, job)]);
  for (const l of Object.values(cards)) l.sort((a, b) => b[1] - a[1]);
  const tree = Object.values(G.It).filter(t => G.ao(job).includes(t.job));
  const jewels = Object.fromEntries(["r", "y"].map(c => [c, G.skillJewels.groupsFor(hero, c).flatMap(g => g.entries)]));
  const out = { items, cards, tree, jewels, holes: G.ub(RULE.tier, RULE.quality), pets: Object.keys(G.$n) }; catalogs.set(key, out); return out;
}
const statCost = n => { let s = 0; for (let i = 1; i < n; i++) s += Math.floor((i - 1) / 10) + 2; return s; };
function fitStats(want) { // 依想要的比例，把 Lv 99 的素質點剛好用完
  const s = Object.fromEntries(STATS.map(k => [k, 1])); let left = G.$o(99);
  for (;;) { let pick = null, best = 0; for (const k of STATS) { const need = (want[k] ?? 0) / s[k], price = Math.floor((s[k] - 1) / 10) + 2; if (s[k] < 99 && price <= left && need > best) { best = need; pick = k; } } if (!pick) return s; left -= Math.floor((s[pick] - 1) / 10) + 2; s[pick]++; }
}
function relevance(t, b) { // 天賦與技能組的關聯，只影響抽樣機率，不影響評分
  if (t.learn && !b.skills.includes(t.learn)) return .5; if (t.mod) return [t.mod.skill, ...t.mod.also ?? []].some(k => k === b.main) ? 8 : b.skills.includes(t.mod.skill) || t.mod.skill === "basic" ? 1.5 : .15; return 3;
}
function fillTalents(b, c, have) {
  const hero = SIM.hero({ ...b, talents: have }), talents = { ...have }, chosen = G.Mv(hero); let dry = 0;
  while (dry < 3) {
    const open = c.tree.filter(t => G.ob(t, b.job, 100, talents, chosen)); if (!open.length) { dry++; break; }
    let sum = 0; const ws = open.map(t => sum += relevance(t, b)), x = rnd() * sum, t = open[ws.findIndex(w => w >= x)];
    const n = rnd() < .75 ? t.maxRank : 1; for (let i = 0; i < n && G.ob(t, b.job, 100, talents, chosen); i++) talents[t.id] = (talents[t.id] ?? 0) + 1;
  }
  return talents;
}
function legalTalents(b, talents) { // 拿掉幾格後，依序重放一次；不再合法的會被遊戲規則擋下
  const c = catalog(b.job, b.gender), hero = SIM.hero({ ...b, talents: {} }), chosen = G.Mv(hero), out = {}, left = { ...talents }; let moved = true;
  while (moved) { moved = false; for (const t of c.tree) while ((left[t.id] ?? 0) > 0 && G.ob(t, b.job, 100, out, chosen)) { out[t.id] = (out[t.id] ?? 0) + 1; left[t.id]--; moved = true; } }
  return out;
}
SIM.isLegal = b => { const got = legalTalents(b, b.talents), want = Object.entries(b.talents).filter(([, n]) => n > 0); return want.every(([k, n]) => got[k] === n); };
const jewelFor = (slot, b, c, kind) => { const colors = ["g", "o", "b", "r", "y"].filter(k => G.tx(k, kind)), color = any(colors);
  if (color === "r" || color === "y") { const e = c.jewels[color].filter(e => e.skill === b.main && (color === "r" ? e.dmg : e.utils.length)); if (!e.length) return color === "r" && colors.includes("g") ? `g.${any(b.attrs)}.${RULE.jewel}` : null; const x = any(e); return color === "r" ? `r.${x.what}.${RULE.jewel}` : `y.${x.what}.${any(x.utils)}.${RULE.jewel}`; }
  return color === "g" ? `g.${any(b.attrs)}.${RULE.jewel}` : `${color}.${any(G.fw[color])}.${RULE.jewel}`; };
function dress(b, c, slot, item = null) {
  const list = c.items[slot]; if (!list?.length) return null; const d = item ?? (rnd() < .8 ? any(list.slice(0, 8)) : any(list)), a = affixes();
  const pool = c.cards[d.body] ?? [], card = () => (rnd() < .7 ? any(pool.slice(0, 10)) : any(pool))?.[0] ?? null, first = card();
  const jewel = jewelFor(slot, b, c, d.kind), attrs = b.attrs.slice(0, 2);
  return [slot, d.id, RULE.tier, RULE.quality, d.refine ? RULE.refine : 0, [...attrs.map(s => [s, a.v[s]]), [any(a.offense), 0], ["hp", a.v.hp], ["skill", RULE.skillAffix, b.main]].map(x => x[1] === 0 ? [x[0], a.v[x[0]]] : x),
    Array.from({ length: d.holes }, () => rnd() < .7 ? first : card()), Array.from({ length: c.holes }, () => jewel ?? jewelFor(slot, b, c, d.kind))];
}
const twoHanded = b => { const w = b.gear.find(g => g[0] === "weapon"); return !!w && G.Vo(G.Ae[w[1]]); };
const tidy = b => { if (twoHanded(b)) b.gear = b.gear.filter(g => g[0] !== "shield"); return b; };
SIM.usable = b => { const l = G.yg(SIM.hero(b)), pool = G.eligibleSkillCards(b.job, l); return { pool, starts: l.starts.map(s => s.skill), missing: l.missingWeapon }; };
SIM.random = (job, gender, main, seed) => {
  rnd = mulberry(seed); const c = catalog(job, gender), k = G.we[main], magic = k.tags?.includes("magic") || k.tags?.includes("magical"), ranged = k.tags?.includes("ranged");
  const lead = magic ? "int" : ranged ? "dex" : "str", b = { job, gender, main, skills: [main], spec: [0, 1, 2].sort(() => rnd() - .5).slice(0, 2), attrs: [lead, any(STATS.filter(s => s !== lead))], talents: {}, pet: [any(c.pets), 1000, true] };
  b.want = { [lead]: 90, agi: 60, dex: 40, vit: 40, luk: 20, ...{ [lead]: 95 } }; b.stats = fitStats(b.want); b.gear = GEAR.map(s => dress(b, c, s)).filter(Boolean); tidy(b); b.talents = fillTalents(b, c, {}); return b;
};
SIM.mutate = (b, seed) => {
  rnd = mulberry(seed); b = structuredClone(b); const c = catalog(b.job, b.gender), n = rnd() < .6 ? 1 : 2;
  for (let i = 0; i < n; i++) { const x = rnd();
    if (x < .34) { const keep = { ...b.talents }, ids = Object.keys(keep), cut = 1 + roll(5); for (let j = 0; j < cut; j++) delete keep[any(ids)]; b.talents = fillTalents(b, c, legalTalents(b, keep)); }
    else if (x < .40 && (G._e(b.job).rank ?? 1) >= 2) { b.spec = [0, 1, 2].sort(() => rnd() - .5).slice(0, 2); b.talents = fillTalents(b, c, legalTalents(b, b.talents)); }
    else if (x < .50) { const s = any(GEAR), row = dress(b, c, s); if (row) b.gear = [...b.gear.filter(g => g[0] !== s), row]; }
    else if (x < .66) { const g = any(b.gear), body = G.LE(G.Ae[g[1]].slot), pool = c.cards[body] ?? []; if (g[6].length && pool.length) { const id = (rnd() < .6 ? any(pool.slice(0, 12)) : any(pool))[0]; if (rnd() < .7) g[6] = g[6].map(() => id); else g[6][roll(g[6].length)] = id; } }
    else if (x < .72) { const g = any(b.gear), j = jewelFor(g[0], b, c, G.Ae[g[1]].slot); if (j) g[7] = g[7].map(() => j); }
    else if (x < .77) { const o = any(affixes().offense), all = rnd() < .5; for (const g of all ? b.gear : [any(b.gear)]) g[5][2] = [o, affixes().v[o]]; }
    else if (x < .82) { b.attrs = [any(STATS), b.attrs[0]].sort(() => rnd() - .5); if (b.attrs[0] === b.attrs[1]) b.attrs[1] = any(STATS.filter(s => s !== b.attrs[0])); for (const g of b.gear) { g[5][0] = [b.attrs[0], affixes().v[b.attrs[0]]]; g[5][1] = [b.attrs[1], affixes().v[b.attrs[1]]]; } }
    else if (x < .90) { b.want = { ...b.want, [any(STATS)]: 1 + roll(99) }; b.stats = fitStats(b.want); }
    else if (x < .93) b.pet = [any(c.pets), 1000, true];
    else { const pool = SIM.usable(b).pool.filter(id => !b.skills.includes(id)); if (pool.length) { if (b.skills.length < SIM.slotsFor(b.job)) b.skills.push(any(pool)); else b.skills[1 + roll(b.skills.length - 1)] = any(pool); } }
  }
  return tidy(b);
};
SIM.slotsFor = () => 5;
// 評分：單體與群體木樁 DPS 的幾何平均，乘上「有效血量」的次方；次方越大越重視生存
SIM.rate = async (b, alpha, { secs = 40, seed = 11 } = {}) => {
  const use = SIM.usable(b); if (use.missing || !use.pool.includes(b.main) && !use.starts.includes(b.main)) return { fit: 0 };
  b.skills = [b.main, ...b.skills.slice(1).filter(id => use.pool.includes(id) || use.starts.includes(id))];
  const keep = G.jr.poring, run = async (count, traits, t) => { G.jr.poring = traits; try { return await SIM.practice(b, { count, picks: b.picks ?? [], secs: t, extra: b.skills.slice(1), seed, starts: true }); } finally { G.jr.poring = keep; } };
  const one = await run(1, G.jr.phreeoni, secs), many = await run(40, G.jr.cave_snowier ?? keep, secs / 2);
  const ehp = one.hp / (1 - Math.min(.75, one.dr)) / (1 - G.Jr(one.def)) / (1 - Math.min(.9, one.flee)) * (1 + one.revives);
  return { fit: Math.sqrt(Math.max(1, one.dps) * Math.max(1, many.dps)) * ehp ** alpha, one: one.dps, many: many.dps, ehp, hp: one.hp };
};
SIM.bestPicks = async b => { // 官方規則：15 張普通升級卡，每 3 張比一次哪一種最划算
  const picks = []; for (let i = 0; i < RULE.picks; i += 3) { const base = await SIM.practice(b, { picks, secs: 1 }); let top = null; for (const a of base.next) { const p = [...picks, a, a, a], x = await SIM.practice(b, { picks: p, secs: 24 }), y = await SIM.practice(b, { count: 40, picks: p, secs: 10 }), v = Math.sqrt(Math.max(1, x.dps) * Math.max(1, y.dps)); if (!top || v > top.v) top = { v, p }; } if (!top) break; picks.splice(0, picks.length, ...top.p); } return picks;
};
SIM.climb = async (b, { alpha, steps, seed, picks = true, from = 0, to = steps }) => {
  let best = b, score = await SIM.rate(best, alpha); const t0 = performance.now();
  if (picks && !best.picks) { best.picks = await SIM.bestPicks(best); score = await SIM.rate(best, alpha); }
  for (let i = from; i < to; i++) { if (picks && i === steps >> 1) { best.picks = await SIM.bestPicks(best); score = await SIM.rate(best, alpha); }
    const next = SIM.mutate(best, seed * 100003 + i), s = await SIM.rate(next, alpha); if (s.fit > score.fit) { best = next; score = s; } if (i % 25 === 0) await new Promise(r => setTimeout(r)); }
  return { build: best, score, ms: Math.round(performance.now() - t0) };
};
SIM.mains = job => { const c = catalog(job, "m"), adv = G.yg(SIM.hero({ job, gear: [], talents: {}, stats: Object.fromEntries(STATS.map(s => [s, 1])) })).advancedCatalog ?? [], learn = [...c.tree.map(t => t.learn).filter(Boolean), ...adv]; return [...new Set([...G.VE(job, learn).map(x => x.id), ...learn])].filter(isDamage); };

// ---- 第一輪：官方技能測試場逐招實測 ----
// 同職業共用防具、卡片與寶石；素質跟著該招吃的攻擊力，武器與天賦由實測挑出對該招最有利的
const SCALE = { melee: ["str", "agi"], ranged: ["dex", "agi"], magic: ["int", "dex"], hybrid: ["int", "str"] };
SIM.scaling = (id, job) => { const k = G.we[id].tags ?? [], w = new Set(k); if (["tornado_kick", "heel_drop", "roundhouse", "counter_kick"].includes(id)) return job === "soul_linker" ? "magic" : "melee"; return w.has("hybrid") ? "hybrid" : w.has("magic") ? "magic" : w.has("melee") ? "melee" : "ranged"; };
SIM.labSkills = (job, gender) => { const c = catalog(job, gender), adv = c.tree.map(t => /^(advanced_\w+)\.mastery$/.exec(t.id)?.[1]).filter(Boolean); return [...new Set([...G.VE(job, []).map(x => x.id), ...c.tree.map(t => t.learn).filter(Boolean), ...adv, ...G.glastAdvancement(SIM.hero({ job, gender, gear: [], talents: {}, stats: fitStats({ str: 1 }) }))?.skills ?? []])].filter(isDamage); };
const LAB = { weapon: 4155, shield: 4066, headgear: 4010, armor: 4008, garment: 4183, shoes: 300297, accessory: 4225 }, WEAR = { head_top: 5038, head_mid: 5090, head_low: 2268, armor: 2367, garment: 2507, shoes: 2418, acc1: 2679, acc2: 2679 };
SIM.labBuild = (job, gender, skill, weapon, spec = [0, 1]) => {
  const c = catalog(job, gender), kind = SIM.scaling(skill, job), attrs = SCALE[kind], a = affixes(), shield = c.items.shield.some(d => d.id === 2107) && !weapon.two ? { shield: 2107 } : {};
  const gear = Object.entries({ weapon: weapon.id, ...shield, ...WEAR }).map(([slot, id]) => { const d = c.items[slot].find(x => x.id === id), color = G.tx("g", d.kind) ? `g.${attrs[0]}.2` : G.tx("o", d.kind) ? "o.critDmg.2" : `b.${G.fw.b[0]}.2`;
    return [slot, id, 4, 5, d.refine ? 4 : 0, [[attrs[0], a.v[attrs[0]]], [attrs[1], a.v[attrs[1]]], ["crit", a.v.crit], ["hp", a.v.hp], ["skill", RULE.skillAffix, skill]], Array(d.holes).fill(LAB[slot === "shield" ? "shield" : slot === "weapon" ? "weapon" : slot.startsWith("head") ? "headgear" : slot.startsWith("acc") ? "accessory" : slot]), Array(c.holes).fill(color)]; });
  return { job, gender, main: skill, skills: [skill], spec, attrs, scaling: kind, talents: {}, stats: fitStats({ [attrs[0]]: 95, [attrs[1]]: 60, luk: 40, vit: 30 }), pet: ["goblin_leader", 1000, true], gear };
};
const pair = async (b, picks, one = 30, many = 12) => { const x = await SIM.practice(b, { picks, secs: one }), y = await SIM.practice(b, { count: 40, picks, secs: many }); return { one: x.dps, many: y.dps, v: Math.sqrt(Math.max(1, x.dps) * Math.max(1, y.dps)) }; };
const DULL = /經驗|金幣|寶箱|肉的|最大 HP|受到傷害|迴避|護甲|移動速度|HP\/秒|拾取/;
SIM.lab = async (job, gender, skill) => {
  const t0 = performance.now(), c = catalog(job, gender), name = G.we[skill].name, hero0 = SIM.hero({ job, gender, gear: [], talents: {}, stats: fitStats({ str: 1 }) }), advList = c.tree.map(t => /^(advanced_\w+)\.mastery$/.exec(t.id)?.[1]).filter(Boolean);
  const at = advList.indexOf(skill), home = at >= 0 ? at >> 1 : c.tree.find(t => t.learn === skill)?.branch ?? -1;
  const text = t => { try { return String(t.desc(t.maxRank)); } catch { return ""; } }, own = t => t.learn === skill || t.mod && [t.mod.skill, ...t.mod.also ?? []].includes(skill) || text(t).includes(name);
  const near = c.tree.filter(t => own(t) || !t.mod && !t.learn && !(DULL.test(text(t)) && !/傷害 \+|\+\d+%? ?(傷害|爆|冷卻|範圍|雙重|詠唱)/.test(text(t).replace(/受到傷害/g, ""))));
  // 武器：每種類型取裝備評分前兩名，帶上該類型的武器天賦比一次
  // 測試場會略過武器限制，所以先用選卡規則確認：學會這招、拿這把武器時，實戰真的抽得到
  const teach = c.tree.find(t => t.learn === skill), taught = teach ? { [teach.id]: 1 } : at >= 0 ? { [skill + ".mastery"]: 5 } : {};
  const fits = w => { const u = SIM.usable({ ...SIM.labBuild(job, gender, skill, w, [Math.max(0, home), home === 0 || home < 0 ? 1 : 0]), talents: taught }); return (!SIM.t4 || SIM.t4.includes(w.id)) && !u.missing && (u.pool.includes(skill) || u.starts.includes(skill)); }, all = c.items.weapon.filter(fits), arms = all.length ? all : c.items.weapon;
  const types = {}; for (const w of arms) { const l = types[w.type] ??= []; if (l.length < 2) l.push(w); }
  const weapons = []; for (const w of Object.values(types).flat()) { const b = SIM.labBuild(job, gender, skill, w); for (const t of c.tree) if (t.weapons?.includes(w.type) && !t.mod && !t.learn) b.talents[t.id] = t.maxRank; const r = await pair(b, []); weapons.push({ id: w.id, type: w.type, two: w.two, ...r }); }
  weapons.sort((a, b) => b.v - a.v); const weapon = c.items.weapon.find(w => w.id === weapons[0].id), b = SIM.labBuild(job, gender, skill, weapon);
  if (weapons[0].v <= 1) return { job, gender, skill, zero: true, weapons, ms: Math.round(performance.now() - t0) };
  // 二轉只能點專精選到的兩條分支：一定包含這招所在的分支，另一條由實測挑
  const rank2 = (G._e(job).rank ?? 1) >= 2;
  const specs = !rank2 ? [b.spec] : home >= 0 ? [0, 1, 2].filter(x => x !== home).map(x => [home, x]) : [[0, 1], [0, 2], [1, 2]]; b.spec = specs[0];
  // 天賦：逐個點滿，量這招的 DPS 變化；單體與群體分開記
  const base = await pair(b, []), gains = {};
  for (const t of near) { if (t.learn) continue; const r = await pair({ ...b, talents: { [t.id]: t.maxRank } }, []); gains[t.id] = [r.one / Math.max(1, base.one) - 1, r.many / Math.max(1, base.many) - 1]; }
  const worth = t => { const g = gains[t.id]; if (!g) return 0; const v = Math.log(Math.max(.2, 1 + g[0])) / 2 + Math.log(Math.max(.2, 1 + g[1])) / 2; return v > .012 ? v : 0; };
  let pickSpec = null; for (const spec of specs) for (const line of c.tree.some(t => t.path?.startsWith(skill + ".")) ? ["a", "b"] : [""]) { const x = { ...b, spec, line }; x.talents = SIM.arrange(x, worth, t => t.learn === skill, t => line && t.path?.startsWith(skill + ".") && t.path !== `${skill}.${line}`); // 同一招的 a、b 兩條線互斥
    const r = await pair(x, []); if (!pickSpec || r.v > pickSpec.v) pickSpec = { v: r.v, x }; } Object.assign(b, pickSpec.x);
  b.picks = await SIM.bestPicks(b); const out = { job, gender, skill, name, scaling: b.scaling, weapon: weapon.id, wtype: weapon.type, weapons: weapons.map(w => [w.id, w.type, Math.round(w.one), Math.round(w.many)]), spec: b.spec, line: b.line, talents: b.talents, gains, picks: b.picks, one: [], many: [], eligible: all.length > 0 };
  for (const seed of [500009, 507726, 515443]) { out.one.push(Math.round((await SIM.official(b, 1, seed)).dps)); out.many.push(Math.round((await SIM.official(b, 40, seed)).dps)); }
  out.open = Math.round((await SIM.official(b, 40, 500009, true)).dps); out.legal = SIM.isLegal(b); out.stats = b.stats;
  out.ms = Math.round(performance.now() - t0); return out;
};
// 依價值排出合法天賦：must 一定要點，其餘以「價值 ÷（自己＋解鎖所需點數）」由高到低；規則由遊戲的 G.ob 把關
SIM.arrange = (b, worth, must = () => false, ban = () => false) => {
  const c0 = catalog(b.job, b.gender), c = { tree: c0.tree.filter(t => !ban(t)) }, chosen = G.Mv(SIM.hero({ ...b, talents: {} })), have = {}, by = Object.fromEntries(c.tree.map(t => [t.id, t])), open = t => G.ob(t, b.job, 100, have, chosen), log = [], up = t => { have[t.id] = (have[t.id] ?? 0) + 1; const last = log.at(-1); if (last?.[0] === t.id) last[1]++; else log.push([t.id, 1]); }, val = t => (must(t) ? 1e6 : 0) + worth(t);
  const mates = t => c.tree.filter(x => x.job === t.job && x.branch === t.branch && x.row < t.row), spent = t => mates(t).reduce((s, x) => s + (have[x.id] ?? 0), 0), dead = new Set();
  const path = t => { const reqs = []; for (let r = by[t.req]; r; r = by[r.req]) reqs.unshift(r); if (t.path) for (const x of mates(t)) if (x.path === t.path && !reqs.includes(x)) reqs.push(x); return reqs.sort((x, y) => x.row - y.row); }, room = t => t.maxRank - (have[t.id] ?? 0);
  const push = (t, n) => { let k = 0; while (k < n && room(t) > 0 && open(t)) { up(t); k++; } return k; };
  for (;;) {
    let best = null;
    for (const t of c.tree) { if (dead.has(t.id) || room(t) <= 0 || val(t) <= 0) continue; const need = Math.max(0, 5 * (t.row ?? 0) - spent(t)), reqs = path(t).reduce((s, r) => s + room(r), 0), cost = room(t) + Math.max(need, reqs), v = (val(t) * room(t) / t.maxRank + path(t).filter(r => room(r)).reduce((s, r) => s + worth(r), 0)) / cost; if (!best || v > best.v) best = { t, v }; }
    if (!best) break; const t = best.t, before = JSON.stringify(have); for (const r of path(t)) push(r, room(r));
    for (let guard = 0; guard < 60 && !open(t); guard++) { const f = mates(t).filter(x => room(x) > 0 && open(x)).sort((x, y) => worth(y) / y.maxRank - worth(x) / x.maxRank)[0]; if (!f) break; up(f); }
    if (!push(t, room(t)) || JSON.stringify(have) === before) dead.add(t.id); }
  // 剩下的點數只為用完，不影響傷害
  for (let t; t = c.tree.find(x => room(x) > 0 && open(x));) up(t); b.order = log; return have;
};

// 搭檔實測：主力固定，逐一加入同職業的其他技能（含增益），看總輸出多多少；搭檔不點天賦、不升級，等於實戰「拿到就好」
SIM.partners = async (job, gender, lab, { cards = 15, one = 300, many = 90 } = {}) => {
  const t0 = performance.now(), c = catalog(job, gender), weapon = c.items.weapon.find(w => w.id === lab.weapon), b = { ...SIM.labBuild(job, gender, lab.skill, weapon, lab.spec), talents: lab.talents, picks: lab.picks };
  const adv = c.tree.map(t => /^(advanced_\w+)\.mastery$/.exec(t.id)?.[1]).filter(Boolean), all = [...new Set([...G.VE(job, []).map(x => x.id), ...c.tree.map(t => t.learn).filter(Boolean), ...adv, ...G.glastAdvancement(SIM.hero({ job, gender, gear: [], talents: {}, stats: fitStats({ str: 1 }) }))?.skills ?? []])].filter(k => k !== lab.skill && G.we[k]);
  // cards：主力升了幾張卡。一場打到 50 多級時主力約 45 張，其他四招都只有 1 級
  const picks = Array.from({ length: cards }, (_, i) => b.picks[i % b.picks.length]);
  const run = async extra => { const a = await SIM.practice(b, { picks, secs: one, extra }), d = await SIM.practice(b, { count: 40, picks, secs: many, extra, sturdy: true }); return [a.total, d.total]; };
  const base = await run([]), rows = []; for (const k of all) { try { const r = await run([k]); rows.push({ skill: k, name: G.we[k].name, buff: !isDamage(k), one: r[0] / base[0] - 1, many: r[1] / base[1] - 1 }); } catch (e) { rows.push({ skill: k, error: String(e).slice(0, 120) }); } }
  return { main: lab.skill, base, rows, ms: Math.round(performance.now() - t0) };
};

// ---- 攻略配置：由手寫的路線規格（sim/routes.mjs）加上第一輪實測數據組成 ----
// 天賦價值＝各技能實測增幅依輸出佔比加權，再加生存；wish 是規格裡手寫的加減分
const KITS = {
  melee: { attrs: ["str", "agi"], offense: "crit", want: { str: 95, agi: 75, vit: 45, luk: 30 }, weapon: [4140, 4140, 4140, 4126], garment: [4303, 4303], shoes: [4221, 4221], armor: [4054, 4054], head: [4112, 4010] },
  ranged: { attrs: ["dex", "agi"], offense: "crit", want: { dex: 95, agi: 75, vit: 45, luk: 30 }, weapon: [4140, 4140, 4140, 4126], garment: [4183, 4183], shoes: [4221, 4221], armor: [4054, 4054], head: [4112, 4148] },
  magic: { attrs: ["int", "dex"], offense: "crit", want: { int: 95, dex: 60, vit: 50, agi: 40, luk: 20 }, weapon: [4625, 4251, 4251, 4251], garment: [4183, 4183], shoes: [4221, 4221], armor: [4419, 4054], head: [4112, 4330] },
  hybrid: { attrs: ["int", "str"], offense: "crit", want: { int: 85, str: 80, vit: 45, agi: 40, luk: 20 }, weapon: [4137, 4137, 4137, 4137], garment: [4183, 4183], shoes: [4221, 4221], armor: [4054, 4054], head: [4112, 4330] },
};
SIM.KITS = KITS;
const pct = (s, re) => { const m = re.exec(s); return m ? +m[1] / 100 : 0; };
const toughness = s => pct(s, /最大 HP \+([\d.]+)%/) + pct(s, /-([\d.]+)% 受到傷害/) + pct(s, /\+([\d.]+)% 迴避/) * .8 + pct(s, /\+([\d.]+) 最大 HP/) * .12 + pct(s, /\+([\d.]+) 護甲/) * .8 + pct(s, /\+([\d.]+) HP\/秒/) * .6 + pct(s, /\+([\d.]+)% 移動速度/) * .15;
SIM.plain = t => { try { return String(t.desc(t.maxRank)).replace(/<[^>]+>/g, ""); } catch { return ""; } };
SIM.compose = (x, labs) => {
  const { job, gender = "m", main, skills } = x, c = catalog(job, gender), kit = { ...KITS[x.kit], ...x.kitOver }, a = affixes(), ownLab = labs[main], wid = x.weapon ?? ownLab.weapon, weapon = c.items.weapon.find(d => d.id === wid); if (!weapon) throw Error("沒有武器 " + wid);
  const share = {}; let sum = 0; for (const k of skills) if (labs[k] && !labs[k].zero) { const v = Math.sqrt(labs[k].one * labs[k].many) * (k === main ? x.focus ?? 3 : 1); share[k] = v; sum += v; } // 主力會吃到所有升級卡，比重放大
  const lines = { ...Object.fromEntries(skills.filter(k => k !== x.open || k === main).map(k => [k, labs[k]?.line]).filter(l => l[1])), ...x.lines }, wish = x.wish ?? {}, value = {};
  for (const t of c.tree) { const s = SIM.plain(t); let v = 0; for (const [k, n] of Object.entries(share)) { const g = labs[k].gains[t.id]; if (g) v += n / sum * Math.max(0, (Math.log(Math.max(.2, 1 + g[0])) + Math.log(Math.max(.2, 1 + g[1]))) / 2); }
    if (v < .008) v = 0; const boss = pct(s, /\+([\d.]+)% ?對頭目/) || pct(s, /對菁英怪與頭目傷害 \+([\d.]+)%/) || pct(s, /對頭目與不死族傷害 \+([\d.]+)%/); v += boss * .8; // 測試場的波利不是頭目，實測看不到，另外補上
    if (!t.mod && !t.learn) v += toughness(s) * (x.tough ?? .5); else if (t.mod && skills.includes(t.mod.skill) && !share[t.mod.skill]) v += .04; // 增益技自己的天賦
    if (/^advanced_/.test(t.id)) v = skills.includes(t.id.split(".")[0]) ? .5 : v; value[t.id] = v + (wish[t.id] ?? 0); if (!Number.isFinite(value[t.id])) throw Error("天賦價值算不出來 " + t.id); }
  const b = { id: "guide-" + x.id, guide: x.id, job, gender, attrs: kit.attrs, spec: x.spec, main, skills, stand: x.stand, talents: {}, stats: fitStats({ ...kit.want, ...x.want }), pet: ["goblin_leader", 1000, true], gear: [] };
  // 開局技能會占一格，不在五招內的就不點
  b.talents = SIM.arrange(b, t => value[t.id], t => skills.includes(t.learn) || !!x.open && t.start?.skill === x.open, t => { if (t.start && !skills.includes(t.start.skill)) return true; const l = t.path?.split("."); return l && lines[l[0]] && l[1] !== lines[l[0]]; });
  const wear = { weapon: wid, ...!weapon.two && c.items.shield.some(d => d.id === 2107) ? { shield: 2107 } : {}, ...WEAR }, haste = c.jewels.y?.find(e => (e.skill ?? e.what) === main && e.utils?.includes("haste"));
  const mine = x.cards ?? {}, cardsFor = slot => mine[slot] ?? mine[slot.replace(/_.*|\d/g, "")] ?? (slot === "weapon" ? kit.weapon : slot === "shield" ? [4066, 4128] : slot.startsWith("head") ? kit.head : slot === "armor" ? kit.armor : slot === "garment" ? kit.garment : slot === "shoes" ? kit.shoes : x.acc ?? [4144, 4144]);
  b.gear = Object.entries(wear).map(([slot, id]) => { const d = c.items[slot].find(y => y.id === id); if (!d) throw Error(slot + " 不能穿 " + id); const gem = G.tx("g", d.kind) ? `g.${kit.attrs[0]}.2` : G.tx("o", d.kind) ? "o.critDmg.2" : haste ? `y.${main}.haste.2` : `b.${G.fw.b[0]}.2`;
    return [slot, id, 4, 5, d.refine ? 4 : 0, [[kit.attrs[0], a.v[kit.attrs[0]]], [kit.attrs[1], a.v[kit.attrs[1]]], [kit.offense, a.v[kit.offense]], ["hp", a.v.hp], ["skill", RULE.skillAffix, main]], cardsFor(slot).slice(0, d.holes), Array(c.holes).fill(gem)]; });
  b.picks = ownLab.picks; const use = SIM.usable(b), bad = skills.filter(k => !use.pool.includes(k) && !use.starts.includes(k)), h = SIM.hero(b);
  const spent = {}; for (const [id, n] of Object.entries(b.talents)) { const j = id.split(".")[0]; spent[j] = (spent[j] ?? 0) + n; }
  if (x.open && !use.starts.includes(x.open)) bad.push("開局 " + x.open); return { build: b, value, check: { starts: use.starts, legal: SIM.isLegal(b), missing: use.missing, bad, points: Object.values(b.talents).reduce((m, n) => m + n, 0), spent, wtype: weapon.type, holes: weapon.holes, slotCards: b.gear.map(g => [g[0], g[6].length]) } };
};

// ---- 真實戰鬥 ----
// 升級卡的偏好取自這招在技能測試裡選出的 15 張；所有職業用同一套規則
const aspectScore = b => { const n = {}; for (const a of b.picks ?? []) n[a] = (n[a] ?? 0) + 1; const order = Object.keys(n).sort((x, y) => n[y] - n[x]); return a => { const i = order.indexOf(a); return i >= 0 ? 7 - i : a === "dmg" ? 4 : a === "effect" ? 4 : 2; }; };
const isTraced = (b, id) => id === b.main || id === b.duo?.skill;
function pilot(b) {
  const FIVE = b.skills, SKILL = b.main, aspect = aspectScore(b);
  // 雙主力（b.duo）、指定放逐的加成（b.ban）與湊滿後交給自動選卡（b.auto）；三者都沒設定時和單招完全相同
  const pair = b.duo ? { [b.main]: aspect, [b.duo.skill]: aspectScore(b.duo) } : { [b.main]: aspect }, isMain = id => id in pair, kindOf = u => u?.aspect === "effect" ? "effect:" + u.effect : u?.aspect;
  const cardScore = (w, c) => {
    if (c.isNew) { const i = FIVE.indexOf(c.id); return i < 0 ? -1 : 1000 - i; }
    if (!isMain(c.id)) return FIVE.includes(c.id) ? 1 + (c.rarity ?? 0) * .1 : 0; const aspect = pair[c.id];
    const u = c.upgrade, list = u?.parts ?? [u]; return 20 + list.reduce((s, p) => s + aspect(p?.aspect) * (1 + (p?.rarity ?? c.rarity ?? 0) * .6), 0);
  };
  const best = (list, score) => list.reduce((a, b) => score(b) > score(a) ? b : a);
  const pickLevel = (w, cards) => {
    if (!cards.length) return;
    for (const c of cards) if (isMain(c.id) && !w.focused.has(c.id)) w.focusCard(c);
    if (b.ban) for (let i = 0; i < cards.length; i++) { const c = cards[i], k = kindOf(c.upgrade); if (!c.isNew && !c.upgrade?.parts && b.ban[c.id]?.includes(k) && !w.upBanned.get(c.id)?.has(k) && w.perksLeft.banish_up > 0) { const next = w.banishUpgrade(c); if (next) cards[i] = next; } }
    const full = FIVE.every(id => w.skillLevel(id)) || w.slots.length >= w.maxSkills, good = c => cardScore(w, c) >= (full ? 20 : 900);
    if (full) for (let i = 0; i < cards.length && w.perksLeft.banish > 0; i++) if (!isMain(cards[i].id) && cards[i].id !== "potion") { const next = w.banishCard(cards[i], cards); if (next) cards[i] = next; }
    // 自動選卡：和遊戲的「自動技能」相同，選第一張有專注的，沒有才隨機；重抽都不會用到
    if (b.auto && full) return w.choose(cards.find(c => w.focused.has(c.id)) ?? cards[Math.floor(Math.random() * cards.length)]);
    while (!cards.some(good) && w.perksLeft.reroll > 0) { const next = w.rerollDeck(cards); if (!next) break; cards = next; }
    while (!full && !cards.some(c => cardScore(w, c) >= 0) && w.perksLeft.banish > 0) { const next = w.banishCard(cards[0], cards); if (!next) break; cards[0] = next; }
    for (let i = 0; i < cards.length; i++) for (let k = 0; k < 4 && isMain(cards[i].id) && !cards[i].isNew && !cards[i].upgrade?.parts && pair[cards[i].id](cards[i].upgrade?.aspect) <= 3; k++) {
      const next = (!b.ban && w.perksLeft.banish_up > 0 ? w.banishUpgrade(cards[i]) : null) ?? (w.perksLeft.reroll_card > 0 ? w.rerollCard(cards[i]) : null); if (!next) break; cards[i] = next; }
    // even：兩招都出現時先升等級低的那招
    const mine = b.duo?.even ? cards.filter(c => isMain(c.id) && !c.isNew) : [], low = Math.min(...mine.map(c => w.skillLevel(c.id)));
    w.choose(best(mine.length > 1 && full ? mine.filter(c => w.skillLevel(c.id) === low) : cards, c => cardScore(w, c)));
  };
  const want = { p_dmg: 9, e_critdmg: b.crit ? 9 : 5, b_dmg: 9, g_war: 8, g_executioner: 7, g_torment: 7, e_dmg: b.crit ? 6 : 9, p_cd: 6, b_cd: 6, b_double: 7, e_crit: b.crit ? 5 : 3, ["d_" + b.attrs[0]]: 8, ["d_" + b.attrs[1]]: 5 };
  const chestScore = (w, c) => { const id = String(c.item); if (id === SKILL) return 200; const v = want[id] ?? 0, owned = w.runItems.slots.get(c.slot); if (owned) return v * 10 - 4 * owned.vals.length + 5; return v ? v * 10 + 40 : 0; };
  const pickChest = (w, cards) => { if (!cards.length) return w.chooseChest(null); for (const c of cards) if ((want[c.item] ?? 0) >= 9) w.focusChestCard(c); const c = best(cards, c => chestScore(w, c)); w.chooseChest(chestScore(w, c) > 0 ? c : null); };
  return { pickLevel, pickChest };
}
// 走位：取樣 16 個方向，扣掉怪物、敵方預警圈的危險，加上寶物與站位的吸引
function steer(w, st) {
  const p = w.player, near = [], R = 330;
  for (const e of w.enemies) if (!e.dead && !(e.hiddenUntil > w.time)) { const d = Math.hypot(e.x - p.x, e.y - p.y); if (d < R + 60) near.push(e); }
  st.zones = st.zones.filter(z => !z.gone);
  const zones = st.zones.filter(z => w.time - z.seenAt >= st.react && !(st.careless && Math.abs(z.w - 400) < 2)); // careless：看不到石化圈
  let boss = null; for (const e of w.enemies) if (!e.dead && e.def.boss && !(e.hiddenUntil > w.time)) boss = e;
  let shaman = null; for (const e of w.enemies) if (!e.dead && e.def.t3 && !(e.hiddenUntil > w.time)) shaman = e;
  let goal = null, gd = 1e9;
  const low = w.hp < w.stats.maxHp * .6;
  for (const k of w.pickups) { if (k.dead) continue; const chest = k.kind === "chest"; if (chest && w.zeny < w.chestCost()) continue;
    const d = Math.hypot(k.x - p.x, k.y - p.y) * (chest ? .35 : k.kind === "meat" ? (low ? .2 : 3) : 1); if (d < gd) { gd = d; goal = k; } }
  if (st.worldBoss && gd > 260) goal = null;
  const target = shaman ?? boss, stand = shaman ? 130 : st.stand;
  // 還沒有任何技能時只能靠普攻：靠近最近的怪，停在普攻剛好打得到的距離，不然永遠升不了級
  const fist = !w.slots.length && st.punch !== false ? w.weapons.find(k => k.id === w.basicAttack) : null; let prey = null, arm = 0;
  if (fist) { let pd = 1e9; for (const e of near) { const d = Math.hypot(e.x - p.x, e.y - p.y); if (d < pd && !e.def.boss) { pd = d; prey = e; } } arm = st.arm = (fist.reach?.(w) ?? (st.shot ?? 150)) * .85; }
  let bx = 0, by = 0, bs = -1e18;
  for (let i = 0; i <= 16; i++) {
    const a = i / 16 * Math.PI * 2, go = i < 16, ux = go ? Math.cos(a) : 0, uy = go ? Math.sin(a) : 0; let s = go ? 0 : .5;
    for (const L of [40, 110]) {
      const x = p.x + ux * L, y = p.y + uy * L;
      if (go && w.walk && !w.walk.lineClear(p.x, p.y, x, y)) s -= 400 / (L / 40);
      if (x < w.bounds.x0 + 60 || x > w.bounds.x1 - 60 || y < w.bounds.y0 + 60 || y > w.bounds.y1 - 60) s -= 60;
      for (const e of near) { const d = Math.hypot(e.x - x, e.y - y) - (e.def.radius ?? 16), safe = e.def.boss ? st.close ?? 70 : prey ? Math.min(45, arm - 60) : 45; if (d < safe + 60) s -= (e.def.boss ? 26 : 9) * Math.max(0, (safe + 60 - d) / 60) ** 2; }
      for (const z of zones) { const d = Math.hypot(z.x - x, z.y - y), r = z.w / 2 + 22; if (z.w > 0 && d < r) s -= 160 * (1.2 - d / r); }
      if (prey) s -= Math.max(0, Math.hypot(prey.x - x, prey.y - y) - (prey.def.radius ?? 16) - arm) * .3;
      if (target) { const d = Math.hypot(target.x - x, target.y - y); s -= Math.abs(d - stand) * (shaman || st.worldBoss ? .12 : .03); }
      if (goal) s -= Math.hypot(goal.x - x, goal.y - y) * .07 * (goal.kind === "chest" ? 1.6 : 1);
    }
    s += (ux * st.ux + uy * st.uy) * 1.5;
    if (s > bs) { bs = s; bx = ux; by = uy; }
  }
  st.ux = bx; st.uy = by;
  w.keys.clear(); w.movePath = null; w.touchMove.x = bx; w.touchMove.y = by;
}


const T3 = { bossUp: 1, revenge: 1, totem: 1, caster: 1 };
// 四種場景；數字都是遊戲設定的上限或官方難度，不另外加減
SIM.SCENES = {
  world: { hunt: true }, dungeon: { hunt: true },
  top: { stage: "ice_dun03", diff: { count: 5, damage: 1.75, hp: 2.5, speed: 1.75, events: 2.5, ...T3 } },
  raid0: { stage: "abyss_03", diff: { raid: 0 } }, raid1: { stage: "abyss_03", diff: { raid: 1 } }, raid2: { stage: "abyss_03", diff: { raid: 2 } }, raid3: { stage: "abyss_03", diff: { raid: 3 } },
};
// 每秒計分上限：開場 220，線性升到 300 秒後的 300（standalone-world-boss-protocol.js）
const cap = (a, z) => { const at = s => s < 300 ? 220 * s + 80 * s * s / 600 : 78000 + 300 * (s - 300); return at(z) - at(a); };
SIM.battle = async (b, { punch: o_punch = true, shot = 150, mode, seed, secs = 600, offset = 0, max = 2400 }) => {
  const scene = SIM.SCENES[mode], hunt = !!scene.hunt, { pickLevel, pickChest } = pilot(b), chars = SIM.hero(b);
  let run = null; const windows = [], event = { id: "sim", share: 1, left: 1, max: 1, startsAt: 0, endsAt: Date.now() + 9e6, prizes: false };
  await seedAll(seed);
  if (hunt) {
    const view = { active: true, now: Date.now(), event, me: { points: 0 } };
    run = G.createWorldBossRun({ endpoint: "sim", pid: "sim-player", name: "sim", job: b.job, view, mode, fetchImpl: async () => Response.json({ ...view, report: { accepted: 0, reason: "ok" } }) });
    run.flush = () => Promise.resolve(); G.armWorldBossRun(run);
  } else G.disarmWorldBossRun();
  try {
    const w = await G.start(chars, { ...G.An, ...hunt ? { pace: 2 } : { pace: 1, ...scene.diff } }, hunt ? G.bossOf(mode).stage : scene.stage);
    await seedAll(seed);
    w.perksLeft = { reroll: 7, reroll_card: 10, banish: 4, banish_up: 2, focus: 3, revive: 0 }; w.perksMax = { ...w.perksLeft };
    const st = { react: 0, zones: [], ux: 0, uy: 0, stand: b.stand ?? 170, worldBoss: hunt, punch: o_punch, shot }, m = meter(w), queue = []; let over = null, boss = 0;
    const sub = w.damageEnemy.bind(w); w.damageEnemy = (e, ...a) => { const hp = e.hp, r = sub(e, ...a); if (e.def.boss) boss += Math.max(0, Math.min(hp, hp - e.hp)); return r; };
    const addZone = w.zoneDecal.bind(w);
    w.zoneDecal = (kind, t) => { const z = addZone(kind, t); if (kind !== "clock") { const drop = z.dispose.bind(z); z.seenAt = w.time; st.zones.push(z); z.dispose = () => { z.gone = true; drop(); }; } return z; };
    Object.assign(w.events, { onLevelUp: c => queue.push(() => pickLevel(w, c)), onChest: c => queue.push(() => pickChest(w, c)), onSkillDeity: ids => queue.push(() => w.chooseSkillDeity(ids.includes(b.deity ?? b.main) ? b.deity ?? b.main : ids[0])),
      onDrop: () => { if (w.state === "reveal") w.state = "playing"; }, onGameOver: v => { over ??= v; w.state = "over"; }, onLoot() {}, onAnnounce() {}, onBosses() {}, onBanhammer() {} });
    const out = {}, start = w.time, began = performance.now(), limit = hunt ? secs : max; let points = 0, bucket = 0, n = 0, last = -1, stuck = 0;
    while (w.state !== "over" && over === null && w.time - start < limit) {
      const t = w.time - start; if (run) event.share = Math.max(.001, 1 - (t + offset) / 600);
      if (n % 2 === 0 && w.state === "playing") steer(w, st);
      w.tick(STEP); let guard = 0; while (queue.length && guard++ < 200) queue.shift()(); n++;
      if (w.time === last) { if (++stuck > 400) { out.stuck = w.state; break; } } else stuck = 0; last = w.time;
      if (run && Math.floor((w.time - start) / 4) > bucket) { const a = bucket * 2 + offset / 2; bucket++; const got = run.earned - points; points = run.earned; windows.push(Math.min(got, cap(a, a + 2))); }
      if (n % 400 === 0) await new Promise(r => setTimeout(r));
    }
    const time = w.time - start;
    return Object.assign(out, { win: over === true, time: +time.toFixed(1), level: w.level, kills: w.kills, score: Math.round(windows.reduce((a, c) => a + c, 0)), raw: Math.round(run?.earned ?? 0), dead: !!w.player.dead, revives: w.revivesUsed, bosses: w.nextBoss, bossKills: w.bossKills, floor: w.raid?.state.floor,
      damage: Math.round(m.total), boss: Math.round(boss), main: +((m.by[b.main] ?? 0) / Math.max(1, m.total)).toFixed(3), slots: [...w.slots], ...b.trace ? { by: Object.fromEntries(Object.entries(m.by).map(([k, v]) => [k, Math.round(v)])), ranks: Object.fromEntries(w.weapons.map(k => [k.id, k.rank])), banned: Object.fromEntries([...w.upBanned].map(([k, v]) => [k, [...v]])), focused: [...w.focused], deity: w.runItems.skillDeity?.()?.item ?? null, cards: Object.fromEntries(w.weapons.filter(k => isTraced(b, k.id)).map(k => [k.id, k.history.reduce((n, h) => { const a = h.effect ? "effect:" + h.effect : h.aspect; n[a] = (n[a] ?? 0) + 1; return n; }, {})])) } : {}, ms: Math.round(performance.now() - began) });
  } finally { Math.random = realRandom; }
};
// 世界王倒下後從 1 級重新進場，扣掉 10 秒真實時間
SIM.play = async (b, o) => {
  if (!SIM.SCENES[o.mode].hunt) { const r = await SIM.battle(b, o); return { ...r, deaths: r.revives + (r.win ? 0 : r.dead ? 1 : 0), dps: r.damage / Math.max(1, r.time) }; }
  let offset = 0, first = null; const sum = { score: 0, raw: 0, damage: 0, boss: 0, deaths: 0, fallen: 0, ms: 0 };
  while (offset < 596) {
    const r = await SIM.battle(b, { ...o, offset, secs: 600 - offset, seed: o.seed + sum.deaths * 7919 }); first ??= r;
    for (const k of ["score", "raw", "damage", "boss", "ms"]) sum[k] += r[k]; sum.deaths += r.revives; if (r.stuck) first.stuck = r.stuck; if (!r.dead) break; sum.deaths++; sum.fallen++; offset += r.time + 20;
  }
  return { ...first, ...sum, win: sum.deaths === 0, dps: sum.damage / 600 };
};

// ---- 單招打世界王：配置、15 張卡、寶箱道具都和技能測試場相同，同樣關掉普攻、不撿經驗；只把木樁換成會動、會攻擊的世界王 ----
// 玩家不會倒下，才能和木樁一樣量滿 300 秒；受到的傷害換算成「幾條命」另外記
SIM.duel = async (b, { mode = "world", seed = 7, secs = 300, stand = 170, sturdy = false, careless = false } = {}) => {
  const event = { id: "sim", share: 1, left: 1, max: 1, startsAt: 0, endsAt: Date.now() + 9e6, prizes: false }, view = { active: true, now: Date.now(), event, me: { points: 0 } }, no = () => {};
  await seedAll(seed);
  const run = G.createWorldBossRun({ endpoint: "sim", pid: "sim-player", name: "sim", job: b.job, view, mode, fetchImpl: async () => Response.json({ ...view, report: { accepted: 0, reason: "ok" } }) }); run.flush = () => Promise.resolve(); G.armWorldBossRun(run);
  try {
    const w = await G.start(SIM.hero(b), { ...G.An, pace: 2 }, G.bossOf(mode).stage); await seedAll(seed);
    const items = { potion: "p_dmg", elixir: "e_dmg", blessing: "b_dmg", dish: "d_" + b.attrs[0], deity: "g_war" };
    for (const k of ["gainExp", "collect", "dropGem", "dropPickup", "dropMeat", "spawnJewelPickup", "tryOpenChest", "zenyPayout"]) w[k] = no;
    w.basicAttack = null; w.weapons = []; w.slots = []; w.addWeapon(b.main);
    for (const [slot, item] of Object.entries(items)) { const r = G.Rs[item].range[0]; w.runItems.grant({ slot, item, vals: Array(11).fill(G.Rs[item].unit ? Math.round(r) : r), quality: 0 }); }
    if (w.skillDeitySkills().includes(b.main)) w.runItems.grant({ slot: "skill", item: b.main, vals: [1, 1, 1], quality: 0 }); w.syncSkillDeity = no;
    const choices = await G.choices(); let cards = 0; for (const want of b.picks) { const c = choices(w).find(c => c.upgrade.aspect === want || c.label === want); if (c) { w.weapons[0].applyUpgrade(c.upgrade); cards++; } }
    w.recomputeStats(); w.hp = w.stats.maxHp;
    let boss = 0, all = 0, loss = 0, hits = 0, over = false; const st = { react: 0, zones: [], ux: 0, uy: 0, stand, worldBoss: true, careless, close: stand < 130 ? -20 : 70 }; // 站近戰距離時才允許貼近頭目
    SIM.onHit = (e, dealt) => { all += dealt; if (e.def.boss) boss += dealt; };
    const hurt = w.hurtPlayer.bind(w); w.hurtPlayer = (...a) => { w.hp = 1e9; const r = hurt(...a); if (w.hp < 1e9) { loss += 1e9 - w.hp; hits++; } w.hp = w.stats.maxHp; return r; };
    const addZone = w.zoneDecal.bind(w); w.zoneDecal = (kind, t) => { const z = addZone(kind, t); if (kind !== "clock") { const drop = z.dispose.bind(z); z.seenAt = w.time; st.zones.push(z); z.dispose = () => { z.gone = true; drop(); }; } return z; };
    Object.assign(w.events, { onLevelUp: no, onChest: no, onSkillDeity: no, onDrop: () => { if (w.state === "reveal") w.state = "playing"; }, onGameOver: () => { over = true; w.state = "over"; }, onLoot: no, onAnnounce: no, onBosses: no, onBanhammer: no });
    const start = w.time, t0 = performance.now(); let n = 0, last = -1, stuck = 0, dist = 0, seen = 0, stone = 0, under = 0, stones = 0, wasStone = false;
    while (!over && w.time - start < secs) { event.share = Math.max(.001, 1 - (w.time - start) / secs); // 三個階段都會打到
      if (n % 2 === 0 && w.state === "playing") steer(w, st); const before = w.time; w.tick(STEP); n++; w.hp = w.stats.maxHp; const span = w.time - before, stoned = w.timeStopUntil > w.time, foe = w.enemies.find(e => !e.dead && e.def.boss);
      if (stoned) { stone += span; if (!wasStone) stones++; } wasStone = stoned; if (!stoned && foe?.hiddenUntil > w.time) under += span; // 石化與鑽地各佔多少時間
      if (sturdy) for (const e of w.enemies) if (e.def.boss && !e.sturdy) { e.sturdy = true; e.maxHp *= 1e4; e.hp *= 1e4; } // 血條打不空，就不會鑽地
      if (n % 20 === 0) { const e = w.enemies.find(e => !e.dead && e.def.boss && !(e.hiddenUntil > w.time)); if (e) { dist += Math.hypot(e.x - w.player.x, e.y - w.player.y); seen++; } }
      if (w.time === last) { if (++stuck > 400) return { error: "卡在 " + w.state }; } else stuck = 0; last = w.time; if (n % 400 === 0) await new Promise(r => setTimeout(r)); }
    const time = w.time - start; return { boss: boss / time, all: all / time, lives: loss / w.stats.maxHp, hits, stone, stones, under, time, cards, dist: Math.round(dist / Math.max(1, seen)), over, ms: Math.round(performance.now() - t0) };
  } finally { SIM.onHit = null; Math.random = realRandom; }
};

// careless：不躲石化圈（半徑 200），代表最差狀況
// 站距先各試 60 秒，取對王傷害最高的；再用三個種子各打 300 秒，分「血條打不空」與「會鑽地」兩種
SIM.duelLab = async (job, gender, lab, mode) => {
  const t0 = performance.now(), weapon = catalog(job, gender).items.weapon.find(w => w.id === lab.weapon), b = { ...SIM.labBuild(job, gender, lab.skill, weapon, lab.spec), talents: lab.talents, picks: lab.picks }, probe = [];
  for (const stand of [70, 120, 180, 260, 350]) { const r = await SIM.duel(b, { mode, stand, seed: 31, secs: 60, sturdy: true }); if (r.error) return r; probe.push([stand, Math.round(r.boss), r.dist]); }
  const stand = probe.reduce((a, c) => c[1] > a[1] ? c : a)[0], pure = [], real = [], stoned = []; for (const seed of [500009, 507726, 515443]) for (const [list, sturdy, careless] of [[pure, true, false], [real, false, false], [stoned, false, true]]) { const r = await SIM.duel(b, { mode, stand, seed, sturdy, careless }); if (r.error) return r; list.push(r); }
  return { stand, probe, pure, real, stoned, ms: Math.round(performance.now() - t0) };
};

// 真實戰鬥的綜合分：世界王的計分＋冰之洞窟全滿＋深淵湖噩夢的進度
const progress = r => r.win ? 1.2 - Math.min(.2, r.time / 6000) - .01 * r.deaths : Math.min(.9, (r.bosses ?? 0) / 3 * .8 + r.time / 9000);
SIM.trial = async (b, seed) => { let sum = 0; const by = {}; for (const mode of ["world", "top", "raid3"]) { const r = await SIM.play(b, { mode, seed }), v = SIM.SCENES[mode].hunt ? r.score / 90000 + Math.min(.2, Math.log10(1 + r.raw / 90000) / 5) : progress(r); sum += v; by[mode] = +v.toFixed(3); } return { sum, by }; };

// 官方技能測試：300 秒、15 張普通升級卡、五格普通品質 +10 道具，頭目換成波利，屬性不改
SIM.official = async (b, count, seed, sturdy = false) => { const r = await SIM.practice(b, { sturdy, count, picks: b.picks, secs: 300, seed, items: { potion: "p_dmg", elixir: "e_dmg", blessing: "b_dmg", dish: "d_" + b.attrs[0], deity: "g_war" } }); return { win: true, deaths: 0, dps: r.dps, damage: r.total, kills: r.kills, time: 300, picks: r.picks.length, ms: r.ms }; };

// ---- 先全輸出，再補生存 ----
// 一律在「主力 45 張卡、其他四招 1 級」的條件下量輸出；回傳 [單體每秒, 群體每秒]，配置不合法時回傳 null
SIM.kitAttrs = k => KITS[k].attrs;
SIM.lateValue = async (x, labs, one = 300, many = 45) => {
  let r; try { r = SIM.compose(x, labs); } catch { return null; } const { build: b, check } = r; if (!check.legal || check.missing || check.bad.length) return null;
  const picks = Array.from({ length: 45 }, (_, i) => b.picks[i % b.picks.length]), extra = b.skills.slice(1), y = await SIM.practice(b, { picks, secs: one, extra }), z = await SIM.practice(b, { count: 40, picks, secs: many, extra, sturdy: true });
  return [y.total / one, z.total / many];
};
})();
