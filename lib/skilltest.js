// 技能實測排行的規則（測試與報告共用）
const SELF_GROUND = new Set(["volcano", "deluge", "sanctuary", "lokis_veil", "summon_flora", "caltrops", "heal"]);
// 進階技能的射程與作用位置寫在遊戲的 standalone-advanced-skills.js，沒有放進標籤
export const ADVANCED_SELF = new Set("fog shatter frost_joke scream close_confine hammer_fall moonlit basilica meteor_assault slim_pitcher".split(" ").map(id => "advanced_" + id));
const ADVANCED_NEAR = new Set("spiral martyr glacier_fist investigate chain_crush palm_strike cart_termination".split(" ").map(id => "advanced_" + id));
// 攻擊方式：決定要站多遠、會不會落空
export function attackMode(id, { tags = [], range } = {}) {
  const has = t => tags.includes(t);
  if (has("orbit")) return "環繞";
  if (has("ground")) return SELF_GROUND.has(id) || ADVANCED_SELF.has(id) ? "腳下地面" : "指定地面";
  if (has("projectile")) return has("pierce") || id === "advanced_sharpshot" ? "貫穿投射" : "投射";
  if (has("aura") || ADVANCED_SELF.has(id)) return "自身周圍";
  if (has("ranged_strike")) return "遠程鎖定";
  if (ADVANCED_NEAR.has(id)) return "貼身";
  if (id.startsWith("advanced_")) return "遠程鎖定";
  return range > 200 ? "中距離" : "貼身";
}
export const mean = list => list.reduce((a, b) => a + b, 0) / (list.length || 1);
// eligible 為 false 是實戰抽不到的技能（例如異性專屬），不列入
// 綜合＝單體與群體的幾何平均，兩邊都強才會排前面
export function rankSkills(rows) {
  const list = rows.filter(r => !r.error && r.eligible !== false).map(r => { const one = r.zero ? 0 : mean(r.one), many = r.zero ? 0 : mean(r.many); return { ...r, one, many, both: Math.sqrt(one * many), capped: !r.zero && r.open > many * 1.5 }; });
  for (const key of ["one", "many", "open", "both"]) [...list].sort((a, b) => (b[key] ?? 0) - (a[key] ?? 0)).forEach((r, i) => { (r.rank ??= {})[key] = i + 1; });
  return list.sort((a, b) => b.both - a.both);
}
// 實測有效的天賦，由單體與群體的平均增幅排序；只列二轉與一轉的一般天賦
export const bestTalents = (gains, n = 3) => Object.entries(gains ?? {}).map(([id, [a, b]]) => ({ id, a, b, v: (a + b) / 2 })).filter(t => t.v >= .03).sort((x, y) => y.v - x.v).slice(0, n);
// 對世界王與木樁單體的差距；實戰值含石化與鑽地，pure 是血條打不空時的輸出；gap 為 0.5 表示比木樁多 50%。名次都是職業內名次
export function compareBoss(labs, duels, rate = {}) {
  const by = new Map(duels.filter(d => !d.error).map(d => [d.skill, d])), avg = (list, key) => mean(list.map(r => r[key]));
  const list = labs.filter(l => !l.error && !l.zero && l.eligible !== false && by.has(l.skill)).map(l => { const d = by.get(l.skill), dummy = mean(l.one), boss = avg(d.real, "boss"); return { ...l, dummy, boss, pure: avg(d.pure, "boss"), under: avg(d.real, "under"), underPure: avg(d.pure, "under"), stone: d.stoned ? avg(d.stoned, "stone") : 0, stoned: d.stoned ? avg(d.stoned, "boss") : null, lives: avg(d.real, "lives"), stand: d.stand, gap: boss / dummy - 1, rate: rate[l.skill] ?? 1 }; });
  [...list].sort((a, b) => b.dummy - a.dummy).forEach((r, i) => { r.dummyRank = i + 1; });
  return list.sort((a, b) => b.boss - a.boss).map((r, i) => Object.assign(r, { rank: i + 1 }));
}
