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
export const rowsOf = (report, worn, card) => report.levels.map(l => { const base = rate(l.tried[0]), name = LEVEL[l.modes[0]], s = l.pick ?? l.closest, after = rate(total(s)), text = phrase(s.key, worn, card), lost = pct(Math.max(0, s.loss));
  return l.pick ? `| **${name}** | ${text} | ${s.key ? base + " → " : ""}**${after}**${s.single ? "（50 場）" : s.sure ? "" : "（壓線）"} | ${lost} |` : `| ${name} | 換三件仍不到 95%，不建議 | ${base} → ${after} | ${lost} |`; });
// 遠征的換法拿去打單人也測過 50 場、達 95% 時，兩邊用同一種，攻略只要寫一句；單人本來就不用換的不算
export function share(got) {
  const a = got.solo?.levels.at(-1), b = got.raid?.levels.at(-1); if (!a?.pick?.key || !b?.pick?.key || a.pick.key === b.pick.key) return got;
  const same = a.tried.find(t => t.key === b.pick.key && t.n >= 50 && t.wins / t.n >= .95); if (!same) return got;
  return { ...got, solo: { ...got.solo, levels: [...got.solo.levels.slice(0, -1), { ...a, pick: { ...same, exam: same.exam ?? { wins: 0, n: 0 }, sure: true, single: !same.exam } }] } };
}
// 排名用的新成績：採用的換法兩批合計。沒有達標的換法就不給成績，放在 wait 裡列出目前最好的；沒跑完的是 null
export function newMarks(reports) {
  const got = share(reports), merge = s => { const l = [s, s.exam].filter(q => q?.n), n = l.reduce((a, q) => a + q.n, 0), mean = k => l.reduce((a, q) => a + q[k] * q.n, 0) / n; return { wins: l.reduce((a, q) => a + q.wins, 0), n, deaths: mean("deaths"), dps: mean("dps") }; };
  const out = { top: null, raid: null, level: -1, wait: {} };
  for (const [stage, key] of [["solo", "top"], ["raid", "raid"]]) { const l = got[stage]?.levels.at(-1); if (l?.pick) { out[key] = merge(l.pick); if (key === "raid") out.level = +l.modes[0].slice(4); } else out.wait[key] = l ? merge(l.closest) : null; }
  return out;
}
export function stageLines(reports, worn, card) {
  const say = (r, blank) => { if (!r) return [blank, "重測中。"]; const l = r.levels.at(-1), name = LEVEL[l.modes[0]]; if (l.pick) return [name, phrase(l.pick.key, worn, card) + (l.pick.key ? "即可。" : "。")]; const t = total(l.closest); return [name, `不建議。換三件仍只過 ${t.wins}/${t.n}。`]; };
  const a = say(reports.solo, "單人冰之洞窟"), b = say(reports.raid, "遠征");
  return a[1] === b[1] ? [`- **打${a[0]}、${b[0]}：** ${a[1]}`] : [a, b].map(q => `- **打${q[0]}：** ${q[1]}`);
}
export const curveOf = report => !report?.curve?.some(c => c.wins) ? "" : `**復活卡裝幾張（${LEVEL[report.levels[0].modes[0]]}，各 50 場）：**\n\n| 復活卡 | 過關 | 實戰 DPS | 木樁輸出少 |\n|---:|---:|---:|---:|\n` + report.curve.map(c => `| ${c.k} 張 | ${c.wins}/${c.n} | ${Math.round(c.dps / 1e4)} 萬 | ${pct(Math.max(0, c.loss))} |`).join("\n");
export const reached = report => { const l = report.levels.at(-1); return l.pick ? { name: LEVEL[l.modes[0]].slice(2), ...total(l.pick) } : null; };
