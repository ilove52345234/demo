// 從世界王配置出發，只換飾品、防具上的卡片；配點、天賦、技能都不動。一件裝備算一次更換
const LIFE = 4144, KINDS = { armor: [["鎧甲血量卡", 4054], ["鎧甲防重擊卡", 4299]], garment: [["披風減傷卡", 4174]], head: [["頭飾血量卡", 4372]], shoes: [["鞋子血量卡", 4378]] };
const body = slot => slot.replace(/_.*|\d/g, ""), key = parts => parts.map(p => p.slot + ":" + p.card + "x" + p.n).sort().join("|"), combo = parts => ({ parts, key: key(parts), name: parts.map(p => p.name).join("＋") || "不換" });
export const none = combo([]);
const acc = (slot, n) => ({ slot, card: LIFE, n, name: `復活卡 ${n} 張（${slot === "acc1" ? "飾品一" : "飾品二"}）` });
const heads = holes => Object.keys(holes).filter(s => s.startsWith("head") && holes[s]);
const armors = holes => Object.keys(holes).filter(s => KINDS[body(s)] && holes[s]).flatMap(slot => KINDS[body(slot)].map(([name, card]) => ({ slot, card, n: holes[slot], name: slot.startsWith("head") ? name + "（" + ({ head_top: "上", head_mid: "中", head_low: "下" }[slot]) + "）" : name })));
// 同樣孔數的頭飾效果相同，前一個還沒換就不必試後一個
const same = (parts, holes) => { const used = new Set(parts.map(p => p.slot)), h = heads(holes); return h.every((s, i) => !used.has(s) || h.slice(0, i).every(q => used.has(q) || holes[q] !== holes[s])); };
const legal = (parts, holes) => new Set(parts.map(p => p.slot)).size === parts.length && same(parts, holes) && (!parts.some(p => p.slot === "acc2") || parts.some(p => p.slot === "acc1" && p.n === holes.acc1));
const unique = l => [...new Map(l.map(c => [c.key, c])).values()];
export const singles = holes => [acc("acc1", 1), acc("acc1", 2), ...armors(holes)].map(p => [p]).filter(l => legal(l, holes)).map(combo);
const more = holes => [acc("acc1", 2), acc("acc2", 1), acc("acc2", 2), ...armors(holes)];
export const extend = (list, holes) => unique(list.flatMap(c => more(holes).map(p => [...c.parts, p]).filter(l => legal(l, holes)).map(combo)));
export const pairs = holes => extend(singles(holes).filter(c => !c.parts.some(p => p.slot === "acc1" && p.n === 1)), holes);
export const life = (n, holes) => n === 0 ? none : combo([acc("acc1", Math.min(n, 2)), ...n > 2 ? [acc("acc2", n - 2)] : []]);
export const count = c => ({ pieces: c.parts.length, cards: c.parts.reduce((a, p) => a + p.n, 0), life: c.parts.filter(p => p.card === LIFE).reduce((a, p) => a + p.n, 0) });
export const apply = (x, c, holes) => { const cards = { ...x.cards }; for (const p of c.parts) { const old = cards[p.slot] ?? cards[body(p.slot)] ?? []; cards[p.slot] = Array.from({ length: holes[p.slot] }, (_, i) => i < p.n ? p.card : old[i] ?? old[0]); } return { ...x, cards }; };
export const passed = (s, line = .95) => Object.values(s.modes).every(m => m.wins >= m.n * line - 1e-9);
// 實戰輸出最高的優先；和最高的差 3% 以內視為相同，改選卡片換得少、木樁損失小的
export const choose = l => { const top = Math.max(...l.map(q => q.dps)), near = q => q.dps >= top * .97; return [...l].sort((a, b) => near(b) - near(a) || (near(a) ? count(a.c).cards - count(b.c).cards || a.loss - b.loss : b.dps - a.dps)); };

// 加測調整配點（素質可隨時免費重置）：補 VIT，AGI 很低的職業再試補 AGI；其餘點數照原本比例分
export const points = (s, keep = false) => [...keep ? [{ name: "素質不變", want: {} }] : [], ...[20, 40, 60, 80].filter(v => v > s.vit).map(vit => ({ name: `VIT ${vit}`, want: { vit } })), ...s.agi < 30 ? [40, 60].filter(v => v > s.vit).map(vit => ({ name: `VIT ${vit}、AGI 40`, want: { vit, agi: 40 } })) : []];
export const fromKey = (k, holes) => combo(k ? k.split("|").map(q => { const p = [acc("acc1", 1), ...more(holes)].find(p => key([p]) === q); if (!p) throw Error("認不得的換法 " + q); return p; }) : []);
export const bestPoint = l => { const good = l.filter(s => s.full && passed(s)); return good.length ? choose(good)[0] : [...l].sort((a, b) => b.progress - a.progress || b.dps - a.dps)[0]; };
