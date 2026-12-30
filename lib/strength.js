// 強度排名的規則（測試與報告共用）
export const LEVELS = ["簡單", "標準", "困難", "噩夢"], PASS = .5;
export const avg = list => list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0;
export function summarize(rows) {
  const ok = rows.filter(r => !r.error && !r.stuck), of = mode => ok.filter(r => r.mode === mode);
  const pack = mode => { const l = of(mode); return l.length ? { n: l.length, wins: l.filter(r => r.win).length, deaths: avg(l.map(r => r.deaths)), dps: avg(l.map(r => r.dps)), score: avg(l.map(r => r.score ?? 0)), time: avg(l.filter(r => r.win).map(r => r.time)) } : null; };
  const raids = LEVELS.map((_, i) => pack("raid" + i)); let level = -1;
  raids.forEach((r, i) => { if (r && r.wins / r.n >= PASS) level = i; });
  return { skill1: pack("skill1"), skill40: pack("skill40"), world: pack("world"), dungeon: pack("dungeon"), top: pack("top"), raids, level, raid: level < 0 ? raids[0] : raids[level], failed: rows.length - ok.length };
}
const by = (...keys) => (a, b) => { for (const k of keys) { const d = k(b) - k(a); if (d) return d; } return 0; };
const clear = r => r ? r.wins / r.n : -1;
// 四項各自的排序：先看主要結果，同分才比下一項
export const ORDERS = {
  skill1: by(s => s.skill1?.dps ?? -1), skill40: by(s => s.skill40?.dps ?? -1),
  world: by(s => Math.round(s.world?.score ?? -1), s => s.world?.dps ?? 0), dungeon: by(s => Math.round(s.dungeon?.score ?? -1), s => s.dungeon?.dps ?? 0),
  top: by(s => clear(s.top), s => -(s.top?.deaths ?? 99), s => s.top?.dps ?? 0),
  raid: by(s => s.level, s => clear(s.raid), s => -(s.raid?.deaths ?? 99), s => s.raid?.dps ?? 0),
};
export function rank(list) { // list：[{ id, ...summary }] → { 項目: { id: 名次 } }；完全相同才並列
  return Object.fromEntries(Object.entries(ORDERS).map(([key, order]) => { const sorted = [...list].sort(order), out = {}; sorted.forEach((s, i) => { out[s.id] = i && order(sorted[i - 1], s) === 0 ? out[sorted[i - 1].id] : i + 1; }); return [key, out]; }));
}
// 每一項各取該職業最強的一篇，再由強到弱排；list 的每一筆要有 job
export const bestPerItem = list => Object.fromEntries(Object.entries(ORDERS).map(([key, order]) => { const seen = new Set(); return [key, [...list].sort(order).filter(e => !seen.has(e.job) && seen.add(e.job))]; }));
// 某一篇在每一項的名次：拿它代表自己的職業，和其他職業該項的最強比
export const standing = (list, g) => { const best = bestPerItem(list); return Object.fromEntries(Object.entries(ORDERS).map(([key, order]) => [key, 1 + best[key].filter(e => e.job !== g.job && order(e, g) < 0).length])); };
// 同職業兩篇攻略比較：兩場世界王、單人最高難度、單人遠征，贏的項目多就較強；平手看遠征。木樁成績不算
export const better = (a, b) => { const wins = ["world", "dungeon", "top", "raid"].reduce((n, k) => n + Math.sign(ORDERS[k](a, b)), 0); return wins || ORDERS.raid(a, b); };

// 攻略判定。want：預測的遠征難度；tried：已修改次數；contrast：對照組是否明顯更好（遠征通關率高 20 個百分點，或世界王積分高 1,500 分）
export function verdict({ want, now, rival, tried, contrast = false }) {
  const reached = now.level >= want;
  if (reached && !contrast) return "維持";
  if (tried < 2) return "修改";
  const lost = rival && ["world", "dungeon", "top", "raid"].every(k => ORDERS[k](now, rival) > 0);
  return lost || now.level < 1 ? "棄用" : "維持";
}
