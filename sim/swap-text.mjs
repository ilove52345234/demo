// 把換卡重測的報告寫成攻略文字
const LEVEL = { top: "單人冰之洞窟", raid3: "遠征噩夢", raid2: "遠征困難", raid1: "遠征標準", raid0: "遠征簡單" }, PART = { armor: "盔甲", garment: "披風", shoes: "鞋子", head_top: "頭上", head_mid: "頭中", head_low: "頭下" };
const pct = v => Math.round(v * 100) + "%", olds = (ids, card) => { const kinds = [...new Set(ids)]; return kinds.length === 1 ? `張${card(kinds[0])}` : `張卡（${kinds.map(card).join("、")}）`; };
export function phrase(key, worn, card) {
  if (!key) return "不用換";
  const parts = key.split("|").map(p => { const [, slot, id, n] = /^(.+):(\d+)x(\d+)$/.exec(p); return { slot, id: +id, n: +n, old: worn[slot].slice(0, +n) }; }), acc = parts.filter(p => p.slot.startsWith("acc")).sort((a, b) => b.n - a.n), out = [];
  if (acc.length) { const n = acc.reduce((a, p) => a + p.n, 0), what = olds(acc.flatMap(p => p.old), card), to = card(acc[0].id);
    out.push(acc.length === 1 ? `一個飾品的 ${n} ${what}換成${to}` : acc.every(p => p.n === worn[p.slot].length) ? `兩個飾品的 ${n} ${what}全換成${to}` : `兩個飾品共 ${n} ${what}換成${to}（${acc.map(p => `一個 ${p.n} 張`).join("、")}）`); }
  for (const p of parts.filter(p => !p.slot.startsWith("acc"))) out.push(`${PART[p.slot]}的 ${p.n} ${olds(p.old, card)}換成${card(p.id)}`);
  return "把" + out.join("，");
}
const total = s => ({ wins: s.wins + s.exam.wins, n: s.n + s.exam.n }), rate = s => pct(s.wins / s.n);
// 兩批合計達 95% 就算過關。程式挑選時首批沒到 48 場就先排除，確認批補上來的在這裡認回來
const accept = l => { const c = l?.closest; if (!c || l.pick || c.n < 50 || c.exam.n < 50) return l; const s = total(c); return s.wins / s.n >= .95 ? { ...l, pick: { ...c, sure: false } } : l; };
// 只換卡片過不了的難度，依序看「調整配點」和「開局天賦」的加測；開局天賦要配點測完仍過不了才採用
export const OPENERS = ["priest-holy-light", "priest-magnus-exorcismus", "monk-holy-light"];
export function settle({ swap, points, opener }) {
  if (!swap) return null; const levels = [], at = (r, l) => accept(r?.levels.find(q => q.modes[0] === l.modes[0])), won = l => l.closest ? total(l.closest).wins : -1, done = !!points && (!OPENERS.includes(swap.id) || !!opener);
  for (const raw of swap.levels) { const l = accept(raw); let q = l; const p = at(points, l), o = at(opener, l), base = l.tried[0];
    if (!l.pick && p) { if (p.pick) q = { ...p, base }; else if (o?.pick) q = { ...o, base, opener: opener.opener }; else { const best = won(p) >= won(l) ? p : l; q = o && won(o) > won(best) ? { ...o, base, tuned: true, opener: opener.opener } : { ...best, base, tuned: true }; } }
    levels.push(q.pick || done && p ? q : { ...q, open: true }); if (q.pick) break; } // 加測跑到時間上限、沒輪到的難度也算還在加測
  return { ...swap, levels, final: !levels.at(-1).open };
}
// 讀三批結果，合併成每篇攻略的 { solo, raid }
export const FILES = { swap: "swaps", points: "points", opener: "opener" };
export function gather(rows) { const all = {}; for (const [kind, list] of Object.entries(rows)) for (const r of list) ((all[r.id] ??= {})[r.stage] ??= {})[kind] = r; return Object.fromEntries(Object.entries(all).map(([id, s]) => [id, { solo: settle(s.solo ?? {}) ?? undefined, raid: settle(s.raid ?? {}) ?? undefined }])); }
// 卡片以外要改的：天賦移哪幾點、素質點到多少
const extra = (l, talent) => { const out = [];
  if (l.opener) { const { before: b, after: a } = l.opener, gap = k => (a[k] ?? 0) - (b[k] ?? 0), ids = [...new Set([...Object.keys(b), ...Object.keys(a)])].filter(gap); out.push("天賦把" + ids.filter(k => gap(k) < 0).map(k => `${talent(k)}少點 ${-gap(k)} 點`).join("、") + "、改點" + ids.filter(k => gap(k) > 0).map(k => `${talent(k)} ${gap(k)} 點`).join("、")); }
  if (l.point && l.point !== "素質不變") out.push("素質改點 " + Object.entries(l.stats).filter(([, v]) => v > 3).sort((x, y) => y[1] - x[1]).map(([k, v]) => `${k.toUpperCase()} ${v}`).join("、"));
  return out; };
const change = (l, s, worn, card, talent) => { const more = extra(l, talent); return more.length ? [...more, ...s.key ? [phrase(s.key, worn, card)] : []].join("；") : phrase(s.key, worn, card); };
const FAIL = l => l.opener ? "微調天賦、素質再換三件仍" : l.tuned ? "調整素質再換三件仍" : "換三件仍";
export const rowsOf = (report, worn, card, talent) => report.levels.map(l => { const base = rate(l.base ?? l.tried[0]), name = LEVEL[l.modes[0]], s = l.pick ?? l.closest, after = rate(total(s)), text = change(l, s, worn, card, talent), lost = pct(Math.max(0, s.loss));
  return l.pick ? `| **${name}** | ${text} | ${text !== "不用換" ? base + " → " : ""}**${after}**${s.single ? "（50 場）" : s.sure ? "" : "（壓線）"} | ${lost} |` : `| ${name} | ${FAIL(l)}不到 95%，${l.open ? "加測中" : "不建議"} | ${base} → ${after} | ${lost} |`; });
// 遠征的換法拿去打單人也測過 50 場、達 95% 時，兩邊用同一種，攻略只要寫一句；單人本來就不用換的不算
export function share(got) {
  const a = got.solo?.levels.at(-1), b = got.raid?.levels.at(-1); if (!a?.pick?.key || !b?.pick?.key || a.pick.key === b.pick.key || a.point !== b.point || a.opener?.skill !== b.opener?.skill) return got;
  const same = a.tried.find(t => t.key === b.pick.key && t.n >= 50 && t.wins / t.n >= .95); if (!same) return got;
  return { ...got, solo: { ...got.solo, levels: [...got.solo.levels.slice(0, -1), { ...a, pick: { ...same, exam: same.exam ?? { wins: 0, n: 0 }, sure: true, single: !same.exam } }] } };
}
// 排名用的新成績：採用的換法兩批合計。沒有達標的換法就不給成績，放在 wait 裡列出目前最好的；沒跑完的是 null；over 表示加測也全部做完，確定沒達標
export function newMarks(reports) {
  const got = share(reports), merge = s => { const l = [s, s.exam].filter(q => q?.n), n = l.reduce((a, q) => a + q.n, 0), mean = k => l.reduce((a, q) => a + q[k] * q.n, 0) / n; return { wins: l.reduce((a, q) => a + q.wins, 0), n, deaths: mean("deaths"), dps: mean("dps") }; };
  const out = { top: null, raid: null, level: -1, wait: {}, over: {} };
  for (const [stage, key] of [["solo", "top"], ["raid", "raid"]]) { const l = got[stage]?.levels.at(-1); if (l?.pick) { out[key] = merge(l.pick); if (key === "raid") out.level = +l.modes[0].slice(4); } else { out.wait[key] = l ? merge(l.closest) : null; out.over[key] = !!got[stage]?.final; } }
  return out;
}
export function stageLines(reports, worn, card, talent) {
  const say = (r, blank) => { if (!r) return [blank, "重測中。"]; const l = r.levels.at(-1), name = LEVEL[l.modes[0]]; if (l.pick) return [name, change(l, l.pick, worn, card, talent) + (l.pick.key || l.point || l.opener ? "即可。" : "。")]; const t = total(l.closest); return [name, l.open ? `${FAIL(l)}只過 ${t.wins}/${t.n}，加測中。` : `不建議。${FAIL(l)}只過 ${t.wins}/${t.n}。`]; };
  const a = say(reports.solo, "單人冰之洞窟"), b = say(reports.raid, "遠征");
  return a[1] === b[1] ? [`- **打${a[0]}、${b[0]}：** ${a[1]}`] : [a, b].map(q => `- **打${q[0]}：** ${q[1]}`);
}
export const curveOf = report => !report?.curve?.some(c => c.wins) ? "" : `**復活卡裝幾張（${LEVEL[report.levels[0].modes[0]]}，各 50 場）：**\n\n| 復活卡 | 過關 | 實戰 DPS | 木樁輸出少 |\n|---:|---:|---:|---:|\n` + report.curve.map(c => `| ${c.k} 張 | ${c.wins}/${c.n} | ${Math.round(c.dps / 1e4)} 萬 | ${pct(Math.max(0, c.loss))} |`).join("\n");
export const reached = report => { const l = report.levels.at(-1); return l.pick ? { name: LEVEL[l.modes[0]].slice(2), ...total(l.pick) } : null; };
