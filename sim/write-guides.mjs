// 依手寫的路線規格（sim/routes.mjs）與技能實測，產生理論攻略與模擬配置：node sim/write-guides.mjs [--ids a,b] [--dry]
// 只覆寫狀態是「理論」的攻略；驗證後改寫過的攻略不會被動到
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs"; import { fileURLToPath } from "node:url";
import { boot } from "./boot.mjs"; import { ROUTES } from "./routes.mjs"; import { attackMode, compareBoss, mean, rankSkills } from "../lib/skilltest.js";
import { jobs, meta, POWER, skillLink, talentLink, wan } from "./skill-report.mjs";
const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i < 0 ? d : process.argv[i + 1]; }, dry = process.argv.includes("--dry"), root = fileURLToPath(new URL("../", import.meta.url)), read = p => readFileSync(root + p, "utf8"), version = "2.14.1", today = new Date().toLocaleDateString("sv");
const rows = read(`sim/results/skills-${version}.jsonl`).split("\n").filter(Boolean).map(JSON.parse);
export const labsOf = job => Object.fromEntries(rows.filter(r => r.id === job && !r.error).map(r => [r.skill, { ...r, one: r.zero ? 0 : mean(r.one), many: r.zero ? 0 : Math.max(mean(r.many), r.open ?? 0) }])); // 選型看不限血量的群體輸出
const load = f => existsSync(root + f) ? read(f).split("\n").filter(Boolean).map(JSON.parse) : [], games = load(`sim/results/playoff-${version}.jsonl`), duels = load(`sim/results/duel-${version}.jsonl`), partners = load(`sim/results/partners-45-${version}.jsonl`).filter(x => x.rows), forged = load(`sim/results/forge-${version}.jsonl`), waves = Object.fromEntries(["boss", "solo", "raid"].map(w => [w, load(`sim/results/patch-${w}-${version}.jsonl`)])), RATE = JSON.parse(read(`sim/results/boss-rate-${version}.json`)).rate, USE = { 助: "輔助主力", 生: "生存", 補: "補輸出" }, signed = x => `${x < 0 ? "−" : "+"}${Math.abs(Math.round(x * 100))}%`;
// 技能效果一律引用百科原文，不手寫
const ROLE = {}; for (const f of readdirSync(root + "content/wiki/skills")) for (const part of read("content/wiki/skills/" + f).split(/(?=<a id=")/)) { const id = /^<a id="[a-z_]+?-([a-z_]+)"><\/a>/.exec(part)?.[1], name = /^### (?:!\[\]\([^)]*\) )?(.+)$/m.exec(part)?.[1], tags = part.split("\n").findIndex(l => / · .*`$/.test(l.trim())); if (id && name) ROLE[id] ??= { name: name.trim(), text: part.split("\n").slice(tags + 1).filter(l => l.trim() && !/^[#\[<>|]|^技能寶石|^-/.test(l))[0]?.trim() ?? "" }; }
// 百科表格：圖示 | 名稱 | 效果 | 取得
const table = p => { const out = {}; for (const l of read(p).split("\n")) { const m = /((?:<a id="\d+"><\/a>)+)\*\*([^*]+)\*\*/.exec(l); if (m) { const c = l.split(" | "); for (const [, id] of m[1].matchAll(/"(\d+)"/g)) out[id] = { name: m[2], effect: c[2]?.trim(), from: c.slice(3).join(" | ").replace(/\s*\|\s*$/, "") }; } } return out; };
const EQ = {}, CARD = {}; for (const f of readdirSync(root + "content/wiki/equip")) if (f !== "index.md") for (const [id, v] of Object.entries(table("content/wiki/equip/" + f))) EQ[id] = { ...v, to: `../wiki/equip/${f}#${id}` };
for (const f of readdirSync(root + "content/wiki/cards")) if (f !== "index.md") for (const [id, v] of Object.entries(table("content/wiki/cards/" + f))) CARD[id] = { ...v, to: `../wiki/cards/${f}#${id}` };
const link = (T, id) => T[id] ? `[${T[id].name}](${T[id].to})` : `（編號 ${id}）`, fixFrom = s => (s ?? "").replaceAll("](../", "](../wiki/"), count = list => [...new Set(list)].map(x => [x, list.filter(y => y === x).length]);
const SLOT = { weapon: "武器", shield: "盾牌", head_top: "頭上", head_mid: "頭中", head_low: "頭下", armor: "盔甲", garment: "披風", shoes: "鞋子", acc1: "飾品 ×2" }, STAT = { str: "STR", agi: "AGI", vit: "VIT", int: "INT", dex: "DEX", luk: "LUK" };
const gemName = (g, main) => g.startsWith("g.") ? `${STAT[g.split(".")[1]]} 祖母綠` : g.startsWith("o.") ? "爆擊傷害黃玉" : g.startsWith("y.") ? `${main}冷卻黃水晶` : "海藍寶石";
const STATWHY = { main: "主力傷害", agi: "冷卻與迴避", vit: "血量", luk: "爆擊", int: "詠唱與魔法攻擊", dex: "詠唱與遠程攻擊", str: "近戰攻擊" };
const modeNote = { 貼身: "要走到敵人身邊才打得到，生存天賦不能省。", 中距離: "射程不長，頭目靠近時要邊打邊退。", 環繞: "繞著自己轉，敵人靠近才打得到。", 腳下地面: "放在自己腳下，離開範圍就沒傷害。要在安全時放，被逼走就等下一輪。", 指定地面: "落在敵人所在的地面，敵人跑開會落空。先放緩速或控場會更準。", 投射: "從遠處打，只打到前排。站遠一點就好。", 貫穿投射: "整條線都會打到。讓怪排成一直線，收益最高。", 自身周圍: "以自己為中心，怪圍上來時傷害最高，也最危險。", 遠程鎖定: "鎖定目標直接命中，不怕落空，可以保持距離。" };
export function talentWhy(id, r, labs, learn) { // 每個天賦的理由都由實測或說明得出
  const t = meta.talents[id], main = labs[r.main]?.gains?.[id], text = t.text ?? "";
  if (t.learn) return t.learn === r.main ? "**必點**，學會主力" : r.skills.includes(t.learn) ? "五招之一" : "沒有用到這招，只為解鎖下一層";
  const others = r.skills.filter(k => k !== r.main && labs[k]?.gains?.[id] && mean(labs[k].gains[id]) >= .03), own = r.skills.find(k => text.includes(meta.skills[k]?.name ?? ROLE[k]?.name ?? "\u0000"));
  if (main && mean(main) >= .03) return `主力實測單體 ${main[0] >= 0 ? "+" : ""}${Math.round(main[0] * 100)}%、群體 ${main[1] >= 0 ? "+" : ""}${Math.round(main[1] * 100)}%`;
  if (/頭目/.test(text)) return "打王。木樁不是頭目，實測看不到";
  if (others.length) return `加強${others.map(k => meta.skills[k].name).join("、")}`;
  if (own) return `加強${meta.skills[own]?.name ?? ROLE[own]?.name}`;
  if (/最大 HP|受到傷害|迴避|護甲|HP\/秒|每秒回|格擋|回復/.test(text)) return "生存";
  if (/移動速度/.test(text)) return "走位";
  return "對這套幫助很小，只為解鎖下一層";
}
const talentTable = (r, order, labs) => {
  const st = order.map(([id, n]) => { const t = meta.talents[id]; return { id, n, t, stage: /^advanced_/.test(id) ? "進階" : t.job === (r.game ?? r.job) ? jobs[r.job] : jobs[t.job] ?? t.job }; });
  const parts = []; for (const x of st) { const last = parts.at(-1); if (last?.stage === x.stage) last.list.push(x); else parts.push({ stage: x.stage, list: [x] }); }
  return parts.map((p, i) => `### ${i + 1}. ${p.stage} ${p.list.reduce((s, x) => s + x.n, 0)} 點\n\n| 順序 | 天賦 | 點數 | 效果 | 為什麼點 |\n|---:|---|---:|---|---|\n${p.list.map((x, j) => `| ${j + 1} | ${talentLink(x.id, "../")} | ${x.n} | ${(x.t?.text ?? "").replace(/\|/g, "／").replace(/^學習技能[^:：]*[:：]\s*/, "學會：").replace(/\.$/, "").slice(0, 70)} | ${talentWhy(x.id, r, labs)} |`).join("\n")}`).join("\n\n");
};
// 遊戲把 benedictio 和 advanced_assumptio 都譯成「聖母之祈福」，同時帶兩招時要分得出來
if (ROLE.advanced_assumptio) ROLE.advanced_assumptio.name = "聖母之祈福（減傷護幕）";
const share = x => `${x < 0 ? "−" : "+"}${Math.abs(x * 100).toFixed(0)}%`;
// 選招過程：逐招加入的增幅、三個分支組合的比較
function stepsText(r, f, boss, name) {
  if (!f) return "（還沒測）"; const same = (a, b) => [...a].sort().join() === [...b].sort().join(), win = boss?.crowned, set = win ? f.sets.find(s => same(s.spec, r.spec) && s.skills.every(k => r.skills.includes(k))) : f.sets[0], fill = Object.fromEntries(boss?.swaps ?? []);
  const steps = (set?.steps ?? []).filter(([k]) => r.skills.includes(k) && !(k in fill)), rest = r.skills.filter(k => k !== r.main && !steps.some(s => s[0] === k)), empty = 5 - r.skills.length;
  const rows = [...steps.map(([k, v], i) => `| ${i + 1} | ${name(k)} | ${share(v)} |`), ...rest.map((k, i) => `| ${set ? steps.length + i + 1 : "—"} | ${name(k)} | ${k in fill ? `${share(fill[k])}（已沒有明顯能加輸出的招，挑影響最小的）` : "整套比較後保留"} |`)];
  const list = games.filter(g => g.id === r.id && !g.error), mine = list.find(g => g.skills.join() === r.skills.join() && same(g.spec, r.spec)) ?? list.find(g => same(g.skills, r.skills));
  const table = list.length > 1 ? `\n\n**打王決選：** 木樁最強的不一定最會打王，所以把候選拿去實際打世界王和副本王各 3 場。其他組合要高出 2% 以上，才會取代木樁最強的那組。\n\n| 四招 | 來源 | 真實 DPS | 世界王積分 |\n|---|---|---:|---:|\n${[...list].sort((a, b) => (b === mine) - (a === mine) || b.dps - a.dps).map(g => `| ${g === mine ? "**" : ""}${g.skills.slice(1).map(name).join("、") || "只帶主力"}${g === mine ? "**（採用）" : ""} | ${g.tag} | ${wan(g.dps)} | ${Math.round(g.score).toLocaleString("en-US")} |`).join("\n")}` : "";
  return (rows.length ? `| 順序 | 加入 | 總輸出再增加 |\n|---:|---|---:|\n${rows.join("\n")}` : "這個職業的其他招加進來都會讓總輸出變低，所以只帶主力。") + (empty > 0 ? `\n\n**空 ${empty} 格是故意的：** 剩下的招都會讓總輸出少 3% 以上，不拿比較強。單人和遠征需要時再補。` : "") + table;
}
const WAVE = { boss: ["世界王版", "世界王、副本王各 2 場，都沒倒下"], solo: ["單人版", "單人最高難度 20 場過 18 場"], raid: ["遠征版", "遠征噩夢 10 場過 9 場"] };
const patchName = (n, name) => /^四招換成/.test(n) ? "四招換成" + n.slice(4).split("+").map(name).join("、") : n.replace(/^換上(.+)$/, (_, k) => `第五招換成${name(k)}`).replace(/^復活卡 (\d) 張$/, "飾品裝 $1 張復活卡").replace(/^復活卡$/, "飾品裝 1 張復活卡");
// 復活卡一張一張加，只列最後裝了幾張
const lastRevive = l => { const top = l.filter(a => /^復活卡/.test(a.name)).at(-1); return l.filter(a => !/^復活卡/.test(a.name) || a === top); };
function stageText(r, W, card, name) {
  const rows = [], wins = l => `${l.filter(x => x.win).length}/${l.length}`;
  for (const [w, [title, need]] of Object.entries(WAVE)) { const p = W[w]; if (!p) { rows.push(`| ${title} | 測試中 | — | ${need} | — |`); continue; } const mine = lastRevive(p.added.filter(a => a.wave === w)); rows.push(`| **${title}** | ${mine.length ? mine.map(a => patchName(a.name, name)).join("、") : p.pass ? "不用補" : "補了也沒有更好，維持原樣"} | ${Math.max(0, Math.round(p.loss * 100))}% | ${need} | ${mine.length ? `沒補時 ${wins(p.first)}，補完 ` : ""}**${wins(p.rows)}** |`); }
  const costs = Object.values(W).filter(p => p?.costs.length).at(-1), out = `| 版本 | 這一波補了什麼 | 木樁輸出少 | 過關標準 | 挑選時的成績 |\n|---|---|---:|---|---:|\n${rows.join("\n")}`;
  return out + (costs ? `\n\n各種生存手段的代價，由小到大：\n\n| 手段 | 輸出損失 |\n|---|---:|\n${costs.costs.map(c => `| ${patchName(c.name, name)} | ${c.cost <= .005 ? "幾乎沒有" : Math.round(c.cost * 100) + "%"} |`).join("\n")}` : "") + "\n\n**復活卡可以疊加，**裝幾張就能復活幾次，最多 4 張。每張只換掉一格飾品的輸出卡，通常是最便宜的生存手段。\n\n「木樁輸出少」是站著打不會還手的木樁量的。單人和遠征倒下就沒有輸出，所以補了生存之後，**實戰的真實 DPS 常常反而更高**，要看[強度分析](#strength)的實測。";
}
export function guide(r, b, check, labs) {
  const skills = r.skills, main = meta.skills[r.main].name, mode = attackMode(r.main, meta.skills[r.main]), rank = rankSkills(rows.filter(x => x.id === r.job)), at = rank.findIndex(x => x.skill === r.main), me = rank[at], name = k => meta.skills[k]?.name ?? ROLE[k].name;
  const lead = b.attrs[0], stats = Object.entries(b.stats).filter(([, v]) => v > 1).sort((x, y) => y[1] - x[1]), gear = b.gear.filter(g => g[0] !== "acc2"), cards = gear.flatMap(g => g[6]);
  const gap = compareBoss(rows.filter(x => x.id === r.job), duels.filter(x => x.id === r.job), RATE), king = gap.find(x => x.skill === r.main), help = Object.fromEntries((partners.find(x => x.id === r.job && x.main === r.main && !x.error)?.rows ?? []).filter(x => !x.error).map(x => [x.skill, x]));
  const skillRow = k => { const l = labs[k], m = meta.skills[k], dmg = l && !l.zero, h = help[k], got = h && (Math.abs(h.one) >= .02 || Math.abs(h.many) >= .02) ? `單體 ${signed(h.one)}、群體 ${signed(h.many)}` : "測不出（木樁不攻擊）"; return `| ${m && l ? skillLink(r.job, k, "../") : ROLE[k].name} | ${k === r.main ? "**主力**" : USE[r.use[k]]} | ${ROLE[k].text}${dmg ? `（${attackMode(k, m)}）` : ""} | ${k === r.main ? "—" : got} | ${k === r.main ? "**一直升**" : "拿到就好"} |`; };
  const first = r.open ? `開局就有${name(r.open)}` : "開局沒有技能，先靠普攻升級";
  const f = forged.find(x => x.id === r.id), W = Object.fromEntries(Object.entries(waves).map(([w, l]) => [w, l.find(x => x.id === r.id)])), cardName = id => link(CARD, id);
  const points = [`**主力是${main}，吃${POWER[labs[r.main].scaling]}。** ${r.pros}`, `**武器用${EQ[b.gear[0][1]]?.name}。** ${r.weapon ? "這把同時符合所有招的武器限制。" : "在有 T4 來源的武器中，單體與群體合計最高。"}`, `**${skills.length > 1 ? `另外 ${skills.length - 1} 招` : "只帶主力"}**：${["助", "生", "補"].map(u => [u, skills.filter(k => k !== r.main && r.use[k] === u)]).filter(([, l]) => l.length).map(([u, l]) => `${USE[u]}用${l.map(name).join("、")}`).join("；") || "其他招加進來都會變弱"}。`, `**弱點**：${r.cons}`, `**${first}。** ${r.open ? "天賦要點到「開局即擁有」那一格，1 級不必只靠普攻。" : "第一次升級一定要拿攻擊技能，先不要拿增益。"}`, `**招式到齊後只升${main}。** 還沒抽到主力前，把重抽和放逐留著。`];
  return `---
title: ${jobs[r.job]}：${main}${main.includes(r.build) ? "" : `（${r.build}）`}
job: ${r.job}
build: ${r.build}
cover: https://unknown-ai-game.github.io/ro-survivors-github-page/assets/stages/${r.cover ?? "abyss_03"}.jpg
summary: ${r.pros}
modes: [單人遠征, 世界王皮里恩, 副本王皮里恩]
skills: [${skills.map(name).join(", ")}]
version: ${version}
updated: ${today}
author: ilove52345234
status: 理論
---

<a id="strength"></a>

## 強度分析

<!-- strength:start -->

還沒跑完整套測試，測完會在這裡列出成績與名次。

<!-- strength:end -->

## 技能實測排行

<!-- skills:start -->
<!-- skills:end -->

### 為什麼選${main}

${main}綜合第 ${at + 1} 名，單體第 ${me.rank.one}、群體第 ${me.rank.many}，不限血量群體第 ${me.rank.open}。

- ${r.pros}
- **倍率：** 遊戲對${main}打頭目時${king.rate === 1 ? "不打折" : `只算 ${king.rate} 倍，見[頭目抗性](../wiki/survival.md)`}。
- **實戰：** 打世界王 ${wan(king.boss)}，木樁 ${wan(king.dummy)}，差 ${signed(king.gap)}。打王名次是已測技能中的第 ${king.rank}。
- **弱點：** ${r.cons}
- **攻擊方式：${mode}。** ${modeNote[mode]}

## 木樁與世界王差距

<!-- gap:start -->
<!-- gap:end -->

## 重點整理

${points.map((x, i) => `${i + 1}. ${x}`).join("\n")}

> [!IMPORTANT]
> 適用 Lv 99、JOB 100、裝備 T4 的${jobs[r.job]}。四招、卡片和素質都由實測挑出，成績看最上面的[強度分析](#strength)，還沒有真人實測。

<a id="stages"></a>

### 三個版本：先輸出，死了才補

先帶全輸出去打，**沒倒下就不補生存**。沒過才從輸出損失最小的開始，一次補一種。每一波都接著上一波的配置。

${stageText(r, W, cardName, name)}

## 素質

| 順序 | 素質 | 點到 | 為什麼 |
|---:|---|---:|---|
${stats.map(([k, v], i) => `| ${i + 1} | ${STAT[k]} | ${v} | ${k === lead ? STATWHY.main : STATWHY[k]} |`).join("\n")}

${main}吃的是**${POWER[labs[r.main].scaling]}**。Lv 99 共有 1,273 點。

## 天賦

共 ${check.points} 點，專精選能學到這些招的兩條分支。由上往下點，每一步都符合遊戲規則。百分比是在技能測試場單獨點滿該天賦量到的增幅。

${talentTable(r, b.order, labs)}

## 技能與選卡

| 技能 | 用途 | 作用 | 單獨加入的增幅 | 怎麼升 |
|---|---|---|---|---|
${skills.map(skillRow).join("\n")}

增幅是主力升 45 張卡、其他招 1 級時，單獨加入這一招後總輸出的變化。測試有誤差，±2% 以內當作沒差。

### 這四招怎麼選出來的

實戰中只有${main}會一直升，結束時大約 41～52 級，**其他四招都停在 1 級**。所以在「主力 45 張升級卡、其他四招 1 級」的條件下，一次加一招，每次留下總輸出最高的。

${stepsText(r, f, W.boss, name)}

### 局內順序

1. **${skills.length < 5 ? `先拿到上面 ${skills.length} 招` : "先湊滿五招"}**，一定要留一格給${main}。
2. **專注**：${main}、傷害祝福、爆擊傷害秘藥。
3. **放逐**：會占欄位的其他技能。
4. **之後只升${main}**：${r.upgrade ?? "傷害和數量優先，其次冷卻"}。
5. **神祇**：優先選${main}。

## 裝備、卡片與寶石

下表是**世界王版**，單人和遠征版照[三個版本](#stages)更換。目標是全身 T4、精煉 +4。+5 以上失敗會連卡片和寶石一起消失。

| 部位 | 裝備 | 卡片 | 寶石 ×2 |
|---|---|---|---|
${gear.map(g => `| ${SLOT[g[0]]} | ${link(EQ, g[1])} | ${count(g[6]).map(([c, n]) => link(CARD, c) + (n > 1 ? ` ×${n}` : "")).join("＋") || "—"} | ${gemName(g[7][0], main)} |`).join("\n")}

寵物用[哥布靈首領](../wiki/monsters.md#goblin_leader)。${b.gear.some(g => g[0] === "shield") ? "" : "雙手武器不能拿盾，血量要靠天賦和走位補。"}

### 詞條優先順序

${main}傷害 ＞ 爆擊 ＝ ${STAT[lead]} ＞ ${STAT[b.attrs[1]]} ＞ 生命。

## 取得順序

先拿武器，再湊武器卡，最後補其他部位。

| 物品 | 效果 | 去哪裡 |
|---|---|---|
| ${link(EQ, b.gear[0][1])} | ${EQ[b.gear[0][1]]?.effect ?? ""} | ${fixFrom(EQ[b.gear[0][1]]?.from)} |
${count(cards).filter(([c]) => CARD[c]).map(([c, n]) => `| ${link(CARD, c)}${n > 1 ? ` ×${n}` : ""} | ${CARD[c].effect} | ${fixFrom(CARD[c].from)} |`).join("\n")}

## 打法

### 單人

- ${r.solo}
- **紫色預警圈一定要離開。**

### 世界王

- ${r.boss}
- **站位：** 單招測試中，離頭目 ${king.stand} 左右傷害最高。
- **一開場就進場。** 積分按時間累積且有上限，晚進場的分數補不回來。
- **皮里恩的石化圓圈 4 秒後生效**，走出去就沒事。張口時離開紅色範圍。

## 實測數據

單招成績在上面的排行，整套成績在最上面的[強度分析](#strength)。下面是**測試前寫好的預測**，用來判定這篇要維持、修改還是棄用，標準見[攻略計劃與驗證流程](../strength/plan.md)。

| 項目 | 預測 |
|---|---|
| 單人遠征 | 能過${r.raid} |
| 強在哪 | ${r.pros} |
| 弱在哪 | ${r.cons} |
| 最沒把握的選擇 | ${r.doubt} |

## 已知限制

- 成績來自電腦走位模擬，還沒有線上實測，實際操作會有落差。
- 天賦增幅是單獨點滿量到的，一起點時不會剛好相加。
${(r.limits ?? []).map(x => `- ${x}\n`).join("")}
## 更新紀錄

- 2026-12-30：更正復活卡。先前誤以為只能復活一次，其實裝幾張就能復活幾次。單人和遠征都重新補過生存並重測。
- 2026-12-29：重寫。改成先全輸出、死了才補生存，四招改用「其他四招只有 1 級」的條件重選。
`; }
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const pick = arg("ids", "").split(",").filter(Boolean), list = ROUTES.filter(r => !r.written && (!pick.length || pick.includes(r.id))), app = await boot(), s = await app.newPage(); let bad = 0;
  // 每一波的配置直接用補生存程式定案的結果，不另外重配
  for (const raw of list) {
    const labs = labsOf(raw.job), recs = Object.fromEntries(Object.entries(waves).map(([w, l]) => [w, l.find(x => x.id === raw.id)])), base = recs.boss; if (!base) { bad++; console.log("還沒定案", raw.id); continue; }
    const buffs = Object.fromEntries(partners.find(p => p.id === raw.job && p.main === raw.main).rows.map(x => [x.skill, x.buff])), life = new Set(ROUTES.filter(q => q.job === raw.job).flatMap(q => q.four).filter(f => f[1] === "生").map(f => f[0]));
    const x = base.x, r = { ...raw, spec: x.spec, skills: x.skills, open: x.open ?? null, use: Object.fromEntries(x.skills.slice(1).map(k => [k, life.has(k) ? "生" : buffs[k] ? "助" : raw.use[k] ?? "補"])) }, stand = duels.find(d => d.id === r.job && d.skill === r.main && !d.error)?.stand ?? 170;
    let fail = false, main = null; for (const [w, dir] of [["boss", ""], ["solo", "solo/"], ["raid", "raid/"]]) { if (!recs[w]) continue; let out; try { out = await s.page.evaluate(([x, labs]) => SIM.compose(x, labs), [recs[w].x, labs]); } catch (e) { fail = true; console.log("失敗", r.id, w, String(e).slice(0, 300)); break; }
      const { check } = out, want = /ninja|gunslinger/.test(r.job) ? 100 : 150, wrong = [!check.legal && "天賦不合法", check.missing && "武器不符", check.bad.length && "抽不到 " + check.bad, check.points !== want && "點數 " + check.points].filter(Boolean); if (wrong.length) { fail = true; console.log("不合格", r.id, w, wrong.join("；")); }
      main ??= out; const { order, ...build } = out.build; if (!dry) { mkdirSync(root + "sim/builds/" + dir, { recursive: true }); writeFileSync(root + `sim/builds/${dir}guide-${r.id}.json`, JSON.stringify(build)); } }
    if (fail) bad++; if (!main) continue; console.log(fail ? "✗" : "✓", r.id, JSON.stringify(main.build.stats), main.check.wtype); if (!dry) writeFileSync(root + `content/guides/${r.id}.md`, guide(r, main.build, main.check, labs)); }
  if (s.errors.length) console.log("頁面錯誤", s.errors.slice(0, 3)); await app.close(); console.log(`${list.length} 條路線，${bad} 條有問題`); process.exit(bad ? 1 : 0);
}
