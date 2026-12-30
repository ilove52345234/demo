// 天賦章節的寫法：一個專精一個區塊，同一節點只寫一次總點數，每個節點都有具體原因（純函式，測試見 tests/talent-text.test.mjs）
const mean = g => (g[0] + g[1]) / 2, pct = x => `${Math.round(x * 100) < 0 ? "−" : "+"}${Math.abs(Math.round(x * 100))}%`, pair = g => `單體 ${pct(g[0])}、群體 ${pct(g[1])}`;
// 遊戲規則：第 N 層要這個專精前面各層累計 5 ×（N−1）點；騎士與十字軍的第一專精有兩層例外
export const lockOf = t => t.branch === 0 && /^(knight|crusader)$/.test(t.job) && { 1: 2, 4: 19 }[t.row] || t.row * 5;
const before = (t, have, T) => Object.entries(have).reduce((s, [id, n]) => s + (T[id].job === t.job && T[id].branch === t.branch && T[id].row < t.row ? n : 0), 0);
const reqs = t => [t.req, t.req2].filter(Boolean), opens = (t, have, T) => /^advanced_/.test(t.id ?? "") || before(t, have, T) >= lockOf(t) && reqs(t).every(r => (have[r] ?? 0) >= T[r].max);
export const legalSet = (have, T) => Object.entries(have).every(([id, n]) => !n || opens({ ...T[id], id }, have, T));
const legalOrder = (rows, T) => { const have = {}; return rows.every(r => { const ok = opens({ ...T[r.id], id: r.id }, have, T); have[r.id] = r.n; return ok; }); };
const clean = s => (s ?? "").replace(/\|/g, "／").replace(/^學習技能[^:：]*[:：]\s*/, "學會：").replace(/\d+\.\d{3,}/g, x => String(+(+x).toFixed(2))).replace(/[.。]$/, "");
// 不加傷害、但有別的好處的天賦
const SOFT = [[/最大 HP/, "讓血量變多，較不容易倒下"], [/^-[\d.]+% 受到傷害/, "減少受到的傷害"], [/護甲/, "減少受到的傷害"], [/迴避/, "多一點機會閃過攻擊"], [/HP\/秒|每秒(多)?回復|回復最大 HP|多回復/, "慢慢補血"], [/反射/, "被打時反傷"], [/移動速度|內 速度 提高/, "跑得快，方便躲招"], [/造成的傷害減少/, "讓怪打人變輕"], [/暈眩|致盲|緩速|睡眠延長/, "控制小怪，減少被打"]];
const softOf = text => /傷害提高|[+＋][\d.]+% (近戰)?傷害|爆擊|雙重詠唱|冷卻縮減/.test(text) && !/^\+[\d.]+% 迴避/.test(text) ? null : SOFT.find(([re]) => re.test(text))?.[1] ?? null;
const chance = text => /機率暈眩|命中時 \+[\d.]+% 暈眩|致盲|緩速/.test(text); // 這類效果不加傷害，量到的增減是亂數造成的

const marks = text => /^被(?!.*普通攻擊).+的敵人.*受到(所有)?傷害/.test(text);

export function blocksOf(b, { T, names, gains, place }) {
  const have = Object.fromEntries(Object.entries(b.talents).filter(([, n]) => n > 0)), used = k => b.skills.includes(k), owned = id => T[id].mod;
  const about = text => Object.keys(names).filter(k => names[k] && text.includes(names[k])).sort((x, y) => names[y].length - names[x].length)[0];
  const info = {}; for (const [id, n] of Object.entries(have)) {
    const t = T[id], text = clean(t.texts[n - 1] ?? t.texts.at(-1)), full = n < t.max ? "（點滿時）" : "", g = chance(text) ? null : gains[b.main]?.[id], skill = owned(id) ?? (t.learn ? null : about(text));
    const others = chance(text) ? [] : b.skills.filter(k => k !== b.main && gains[k]?.[id] && mean(gains[k][id]) >= .03).sort((x, y) => mean(gains[y][id]) - mean(gains[x][id]));
    let why = null, kind = "none", value = 0;
    if (t.learn === b.main) { why = `**必點**，學會主力${names[b.main]}`; kind = "good"; value = 1e3; }
    else if (t.learn && used(t.learn)) { why = `學會${names[t.learn]}，這套會用到`; kind = "good"; value = .5; }
    else if (t.learn) why = `這套沒帶${names[t.learn] ?? t.name}，學了也不會用`;
    else if (g && mean(g) >= .03) { why = `主力傷害${pair(g)}${full}`; kind = "good"; value = 1 + mean(g); }
    else if (/頭目/.test(text)) { why = "打王用。皮里恩是頭目才吃得到，木樁量不到"; kind = "good"; value = .6; }
    else if (others.length) { why = `加強這套帶的${others.slice(0, 2).map(k => `${names[k]}（${pair(gains[k][id])}）`).join("、")}${full}${marks(text) ? "；打中後，其他招打牠也更痛" : ""}`; kind = "good"; value = mean(gains[others[0]][id]); }
    else if (softOf(text)) { why = `${softOf(text)}，不加輸出`; kind = "soft"; value = .01; if (skill && !used(skill) && skill !== "basic") { why = `這套沒帶${names[skill]}，用不到`; kind = "none"; } }
    else if (skill && used(skill) && marks(text)) { why = `${names[skill]}打中後，所有招打牠都更痛`; kind = "good"; value = .4; }
    else if (skill === "basic" || /^普通攻擊/.test(text)) why = "只加強普通攻擊，主力吃不到";
    else if (skill && used(skill)) { why = `加強${skill === b.main ? "主力" : "這套帶的"}${names[skill]}${g ? "，但木樁量不出明顯差別" : ""}`; kind = "good"; value = .02; }
    else if (skill) why = `這套沒帶${names[skill]}，用不到`;
    else if (/經驗|金幣|寶箱|拾取|肉的治療/.test(text)) why = "和戰鬥傷害無關";
    else if (g) why = mean(g) <= -.03 ? `主力實測沒有變強（${pair(g)}）` : mean(g) >= .01 ? `主力只多一點（${pair(g)}）` : `主力實測沒差（${pair(g)}）`;
    else why = "對這套的傷害沒有幫助";
    info[id] = { t, n, text, why, kind, value };
  }
  // 沒有直接加輸出的節點：逐個試著拿掉，看是不是解鎖後面的天賦必須的
  const keep = { ...have }, idle = Object.keys(have).filter(id => info[id].kind !== "good").sort((x, y) => (info[y].kind === "soft") - (info[x].kind === "soft") || T[y].row - T[x].row), extra = new Set();
  for (let moved = true; moved;) { moved = false; for (const id of idle) { if (extra.has(id)) continue; const less = { ...keep }; delete less[id]; if (legalSet(less, T)) { extra.add(id); delete keep[id]; moved = true; } } }
  for (const id of idle) {
    const x = info[id]; if (extra.has(id)) { x.why += "。不是解鎖必須的，用來把剩下的點數點完"; continue; }
    const less = { ...keep }; delete less[id]; const stuck = Object.keys(less).filter(k => !opens({ ...T[k], id: k }, less, T)), pick = l => l.sort((p, q) => info[q].value - info[p].value || T[q].row - T[p].row)[0];
    const child = pick(stuck.filter(k => reqs(T[k]).includes(id))), gate = pick(stuck.filter(k => before(T[k], less, T) < lockOf(T[k])));
    x.why += child && (!gate || info[child].value >= info[gate].value) ? `。它是${T[child].name}的前置，要先點滿` : `。用來湊點數：第 ${T[gate].row + 1} 層的${T[gate].name}，要前面各層累計 ${lockOf(T[gate])} 點`;
  }
  const groups = new Map(); for (const id of Object.keys(have)) { const p = place(id), k = p.job + p.spec; if (!groups.has(k)) groups.set(k, { job: p.job, spec: p.spec, own: T[id].job === b.job, points: 0, rows: [] }); const g = groups.get(k); g.points += have[id]; g.rows.push({ id, n: have[id], row: T[id].row, name: T[id].name, link: place(id).link, count: `${have[id]}／${T[id].max}`, effect: info[id].text, why: info[id].why, kind: info[id].kind, value: info[id].value }); }
  const depth = id => reqs(T[id]).filter(r => T[r].row === T[id].row).length;
  for (const g of groups.values()) { g.rows.sort((x, y) => x.row - y.row || depth(x.id) - depth(y.id) || y.value - x.value); g.legal = legalOrder(g.rows, T); g.main = g.rows.some(r => T[r.id].learn === b.main); }
  return [...groups.values()].sort((x, y) => y.main - x.main || y.own - x.own || y.points - x.points);
}
const headline = g => { // 每個區塊開頭一句：為什麼點這個專精
  const learn = g.rows.filter(r => /學會/.test(r.why) && r.kind === "good").map(r => r.name), top = g.rows.filter(r => r.value > 1 && r.value < 1e3).sort((x, y) => y.value - x.value).slice(0, 3).map(r => r.name), rest = g.rows.filter(r => r.kind === "good" && r.value < 1 && !learn.includes(r.name)).map(r => r.name).slice(0, 2);
  const parts = [learn.length && `學會${learn.join("、")}`, top.length && `主力增傷最多的是${top.join("、")}`, rest.length && !(learn.length && top.length) && `${top.length ? "還有" : "主要為了"}${rest.join("、")}`].filter(Boolean);
  return parts.length ? parts.join("；") : "沒有增加主力傷害的天賦，點在這裡是為了生存和用完點數";
};
export const render = (blocks, pools) => `${pools}**先點哪個專精都可以，同一個專精由上往下點就好。**「點數」是這個節點總共要點幾點／最多幾點，「效果」是點到這個點數的效果。原因裡的百分比，是在技能測試場單獨點滿該天賦量到的增幅。

| 專精 | 點數 | 為什麼點 |
|---|---:|---|
${blocks.map(g => `| ${g.spec}（${g.job}） | ${g.points} | ${headline(g)} |`).join("\n")}

${blocks.map(g => `### ${g.spec}（${g.job}）：${g.points} 點\n\n| 層 | 天賦 | 點數 | 效果 | 原因 |\n|---:|---|---:|---|---|\n${g.rows.map(r => `| ${r.row + 1} | ${r.link} | **${r.n}**／${r.count.split("／")[1]} | ${r.effect} | ${r.why} |`).join("\n")}`).join("\n\n")}`;
