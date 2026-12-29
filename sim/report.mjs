// 把量測結果寫成網站內容：node sim/report.mjs [--check]
// 一、content/strength/ranking.md 整頁重寫  二、攻略裡 strength:start 到 strength:end 之間重寫
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs"; import { createHash } from "node:crypto"; import { fileURLToPath } from "node:url";
import { LEVELS, better as four, rank, summarize } from "../lib/strength.js"; import { JOBS } from "./jobs.mjs"; import { ROUTES } from "./routes.mjs";
const root = fileURLToPath(new URL("../", import.meta.url)), read = p => readFileSync(root + p, "utf8"), date = new Date().toLocaleDateString("sv");
const version = readdirSync(root + "sim/results").filter(f => /^\d.*\.jsonl$/.test(f)).map(f => f.slice(0, -6)).sort((a, b) => a.localeCompare(b, "en", { numeric: true })).at(-1);
const names = Object.fromEntries(JSON.parse(read("content/jobs.json")).map(j => [j.id, j.name])), skills = {};
for (const f of readdirSync(root + "content/wiki/skills")) for (const [, id, rest] of read("content/wiki/skills/" + f).matchAll(/<a id="([^"]+)"><\/a>\s*(?:<a id="[^"]+"><\/a>\s*)*#+ (.+)/g)) skills[id.replace(/^[^-]+-/, "")] ??= [f, id, rest.replace(/!\[[^\]]*\]\([^)]*\)/g, "").trim()];
const skill = (id, up) => skills[id] ? `[${skills[id][2]}](${up}wiki/skills/${skills[id][0]}#${skills[id][1]})` : id;
const rows = read(`sim/results/${version}.jsonl`).split("\n").filter(Boolean).map(JSON.parse), entries = [];
// 每一波用自己的配置：BOSS 版在 builds/，單人版在 builds/solo/，遠征版在 builds/raid/，沒有就沿用 BOSS 版
const stageOf = m => m === "top" ? "solo/" : m.startsWith("raid") ? "raid/" : "", hashOf = t => createHash("sha1").update(t).digest("hex").slice(0, 8);
for (const f of readdirSync(root + "sim/builds").filter(f => /^guide-.*\.json$/.test(f))) { const text = read("sim/builds/" + f), b = JSON.parse(text), hash = Object.fromEntries(["", "solo/", "raid/"].map(d => [d, hashOf(existsSync(root + "sim/builds/" + d + f) ? read("sim/builds/" + d + f) : text)])), mine = new Map(rows.filter(r => r.id === b.id && r.hash === hash[stageOf(r.mode)] && !r.error).map(r => [r.mode + r.seed, r])); if (mine.size) entries.push({ ...b, ...summarize([...mine.values()]) }); }
// 分批上線：某一項要全部攻略都跑滿正式場次才會排名，沒跑滿的寫「測試中」
const FULL = { skill1: 3, skill40: 3, world: 10, dungeon: 10, top: 20 }, ready = Object.fromEntries(Object.entries(FULL).map(([k, n]) => [k, entries.length === ROUTES.length && entries.every(e => (e[k]?.n ?? 0) >= n)]));
ready.raid = entries.length === ROUTES.length && entries.every(e => e.level < 0 ? !!e.raids[0] : e.raid.n >= 20);
if (!ready.skill1 || !ready.world || !ready.dungeon) { console.error("技能模擬和兩場世界王還沒跑完：" + entries.filter(e => (e.world?.n ?? 0) < 10 || (e.dungeon?.n ?? 0) < 10 || (e.skill40?.n ?? 0) < 3).map(e => e.id).join("、")); process.exit(1); }
for (const e of entries) { if (!ready.top) e.top = null; if (!ready.raid) { e.raid = null; e.level = -1; } }
const done = ready.top && ready.raid, BASIS = done ? "較強是指兩場世界王、單人最高難度、單人遠征四項中贏得多，平手看遠征" : ready.top ? "單人遠征還在測，目前先比兩場世界王和單人最高難度，平手看世界王積分" : "單人最高難度和單人遠征還在測，目前先比兩場世界王，平手看世界王積分";
// 每職取兩篇中較強的一篇排名；另一篇的名次，是換它代表該職業時的名次
const better = (a, b) => four(a, b) || b.world.score - a.world.score;
const guides = entries.map(e => ({ ...e, show: e.guide.split("-")[0] })), lineup = JOBS.map(j => guides.filter(g => g.show === j).sort(better)[0]).filter(Boolean).map(e => ({ ...e, id: e.show })), total = lineup.length;
const n = x => Math.round(x).toLocaleString("en-US"), wan = x => x >= 1e4 ? (x / 1e4).toLocaleString("en-US", { maximumFractionDigits: x >= 1e6 ? 0 : 1 }) + " 萬" : n(x), d = x => x.toFixed(1), w = r => `${r.wins}/${r.n}`;
const pageOf = list => { const r = rank(list), table = (key, head, cells) => `| 名次 | 職業 | 主力 | ${head.join(" | ")} |\n|---:|---|---|${head.map(() => "---:").join("|")}|\n` + [...list].sort((a, b) => r[key][a.id] - r[key][b.id]).map(e => `| ${r[key][e.id]} | ${names[e.show]} | [${skills[e.main][2]}](../guides/${e.guide}.md) | ${cells(e).join(" | ")} |`).join("\n") + "\n"; return { r, table }; };
const listFor = g => lineup.map(e => e.id === g.show ? { ...g, id: e.id } : e);
const { table } = pageOf(lineup);
const hunt = k => table(k, ["積分", "真實 DPS", "平均死亡", "全程存活"], e => [n(e[k].score), wan(e[k].dps), d(e[k].deaths), w(e[k])]);
const page = `---
title: 全職業強度排名
group: 強度與測試
order: 90
summary: ${total} 條職業路線的四項模擬結果
version: ${version}
---

<!-- 這頁由 sim/report.mjs 產生，請改程式或重跑測試，不要手改 -->

> [!IMPORTANT]
> 這是電腦走位的模擬結果，不是玩家實測。每個職業取兩篇攻略中較強的一篇，**名次會隨配置和操作改變**。測法見[模擬測試方法](methods.md)。

${existsSync(root + "sim/redo.txt") ? "> [!WARNING]\n> " + read("sim/redo.txt").trim() + "\n\n" : ""}所有職業都是 Lv 99、JOB 100、全身 T4、精煉 +4。${BASIS}。

## 技能模擬：單體

${table("skill1", ["DPS"], e => [wan(e.skill1.dps)])}
## 技能模擬：群體 40 隻

${table("skill40", ["DPS"], e => [wan(e.skill40.dps)])}
## 世界王皮里恩

> [!TIP]
> **積分高不等於 DPS 高。** 積分每 2 秒結算一次，超過上限的傷害作廢；血條打空後皮里恩還會鑽地。所以穩定不斷命中的招式，積分可能贏過爆發高的招式。前後名次只差幾百分時，可以視為一樣強。

${hunt("world")}
## 副本王皮里恩

${hunt("dungeon")}
## 單人最高難度：冰之洞窟

${!ready.top ? "測試中，跑滿每篇 20 場後公布。\n" : table("top", ["通關", "平均死亡", "真實 DPS"], e => [w(e.top), d(e.top.deaths), wan(e.top.dps)])}
## 單人遠征：深淵湖地下洞穴

${!ready.raid ? "測試中，跑滿每篇 20 場後公布。\n" : table("raid", ["可完成的最高難度", "通關", "平均死亡", "真實 DPS"], e => [e.level < 0 ? "無" : LEVELS[e.level], w(e.raid), d(e.raid.deaths), wan(e.raid.dps)])}
## 同職業兩篇比較

| 職業 | 攻略 | 世界王積分 | 副本王積分 | 單人最高難度 | 遠征 | 排名採用 |
|---|---|---:|---:|---:|---|---|
${JOBS.flatMap(j => guides.filter(g => g.show === j).sort(better).map((g, i) => `| ${names[j]} | [${skills[g.main][2]}](../guides/${g.guide}.md) | ${n(g.world.score)} | ${n(g.dungeon.score)} | ${g.top ? w(g.top) : "測試中"} | ${g.raid ? `${LEVELS[g.level] ?? "無"} ${w(g.raid)}` : "測試中"} | ${i ? "" : "✓"} |`)).join("\n")}
`;
const LABEL = { skill1: "單體", skill40: "群體", world: "世界王", dungeon: "副本王", top: "單人最高難度", raid: "單人遠征" };
// 三句重點：最強、最弱、木樁和實戰的落差
const analyse = (e, r, id) => {
  const at = Object.keys(LABEL).filter(k => e[k]).map(k => [k, r[k][id]]).sort((a, b) => a[1] - b[1]), pick = x => at.filter(y => y[1] === x).map(y => LABEL[y[0]]).join("、"), dummy = (r.skill1[id] + r.skill40[id]) / 2, hard = ["world", "dungeon", "top", "raid"].filter(k => e[k]), real = hard.reduce((n, k) => n + r[k][id], 0) / hard.length, lost = e.world.wins < e.world.n;
  return [`- **最好的一項：** ${pick(at[0][1])}，第 ${at[0][1]} 名。`, at.at(-1)[1] === at[0][1] ? "" : `- **最差的一項：** ${pick(at.at(-1)[1])}，第 ${at.at(-1)[1]} 名。`, `- **木樁和實戰：** ${real - dummy >= 3 ? "實戰名次比木樁差，木樁成績不能當作實際強度。" : dummy - real >= 3 ? "實戰名次比木樁好，木樁低估了它。" : "兩者名次接近。"}${lost ? `世界王 ${e.world.n} 場有 ${e.world.n - e.world.wins} 場倒下過。` : ""}`].filter(Boolean).join("\n");
};
const blockFor = g => { const l = listFor(g), { r } = pageOf(l), at = k => `**第 ${r[k][g.show]} 名**`, e = g; return `<!-- strength:start 由 sim/report.mjs 產生，不要手改 -->

${existsSync(root + "sim/redo.txt") ? "> [!WARNING]\n> " + read("sim/redo.txt").trim() + "\n\n" : ""}這篇和其他 ${total - 1} 個職業較強的攻略相比的名次。完整名單看[全職業強度排名](../strength/ranking.md)，測法看[模擬測試方法](../strength/methods.md)。

| 項目 | 真實 DPS | 積分 | 平均死亡 | 通關 | 全職業名次 |
|---|---:|---:|---:|---:|---:|
| 技能模擬：單體 | ${wan(e.skill1.dps)} | — | — | — | ${at("skill1")} |
| 技能模擬：群體 40 隻 | ${wan(e.skill40.dps)} | — | — | — | ${at("skill40")} |
| 世界王皮里恩 | ${wan(e.world.dps)} | ${n(e.world.score)} | ${d(e.world.deaths)} | ${w(e.world)} | ${at("world")} |
| 副本王皮里恩 | ${wan(e.dungeon.dps)} | ${n(e.dungeon.score)} | ${d(e.dungeon.deaths)} | ${w(e.dungeon)} | ${at("dungeon")} |
${!e.top ? "| 單人最高難度：冰之洞窟 | 測試中 | — | — | — | — |" : `| 單人最高難度：冰之洞窟 | ${wan(e.top.dps)} | — | ${d(e.top.deaths)} | ${w(e.top)} | ${at("top")} |`}
${!e.raid ? "| 單人遠征：深淵湖地下洞穴 | 測試中 | — | — | — | — |" : `| 單人遠征：${e.level < 0 ? "無法通過簡單" : "最高" + LEVELS[e.level]} | ${wan(e.raid.dps)} | — | ${d(e.raid.deaths)} | ${w(e.raid)} | ${at("raid")} |`}

${analyse(e, r, g.show)}

世界王沒有單人通關，「通關」欄是全程沒有倒下的場數。平均死亡包含用掉的復活。

<!-- strength:end -->`; };
const put = (path, text) => { if (process.argv.includes("--check")) { if (read(path) !== text) { console.error(path + " 不是最新結果"); process.exitCode = 1; } } else writeFileSync(root + path, text); };
put("content/strength/ranking.md", page.replace(/\n{3,}/g, "\n\n").trimEnd() + "\n");
for (const g of guides) { const path = `content/guides/${g.guide}.md`, text = read(path), re = /<!-- strength:start[\s\S]*?strength:end -->/; if (!re.test(text)) throw Error(path + " 沒有 strength 標記"); put(path, text.replace(re, () => blockFor(g))); }
const bad = entries.filter(e => e.failed); console.log(`${version} 版，${entries.length} 套配置，${rows.length} 場；${bad.length ? "有失敗場次：" + bad.map(e => e.id + " " + e.failed).join("、") : "沒有失敗場次"}（${date}）`);
