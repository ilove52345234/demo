// 把量測結果寫成網站內容：node sim/report.mjs [--check]
// 一、content/strength/ranking.md 整頁重寫  二、攻略裡 strength:start 到 strength:end 之間重寫
import { readdirSync, readFileSync, writeFileSync } from "node:fs"; import { createHash } from "node:crypto"; import { fileURLToPath } from "node:url";
import { LEVELS, rank, summarize } from "../lib/strength.js"; import { JOBS } from "./jobs.mjs";
const root = fileURLToPath(new URL("../", import.meta.url)), read = p => readFileSync(root + p, "utf8"), date = new Date().toLocaleDateString("sv");
const version = readdirSync(root + "sim/results").filter(f => /^\d.*\.jsonl$/.test(f)).map(f => f.slice(0, -6)).sort((a, b) => a.localeCompare(b, "en", { numeric: true })).at(-1);
const names = Object.fromEntries(JSON.parse(read("content/jobs.json")).map(j => [j.id, j.name])), skills = {};
for (const f of readdirSync(root + "content/wiki/skills")) for (const [, id, rest] of read("content/wiki/skills/" + f).matchAll(/<a id="([^"]+)"><\/a>\s*(?:<a id="[^"]+"><\/a>\s*)*#+ (.+)/g)) skills[id.replace(/^[^-]+-/, "")] ??= [f, id, rest.replace(/!\[[^\]]*\]\([^)]*\)/g, "").trim()];
const skill = (id, up) => skills[id] ? `[${skills[id][2]}](${up}wiki/skills/${skills[id][0]}#${skills[id][1]})` : id;
const rows = read(`sim/results/${version}.jsonl`).split("\n").filter(Boolean).map(JSON.parse), entries = [];
for (const f of readdirSync(root + "sim/builds").filter(f => f.endsWith(".json"))) { const text = read("sim/builds/" + f), b = JSON.parse(text), hash = createHash("sha1").update(text).digest("hex").slice(0, 8), mine = new Map(rows.filter(r => r.id === b.id && r.hash === hash && !r.error).map(r => [r.mode + r.seed, r])); if (mine.size) entries.push({ ...b, ...summarize([...mine.values()]) }); }
const lineup = JOBS.map(id => entries.find(e => e.id === id)).filter(Boolean), total = lineup.length;
const n = x => Math.round(x).toLocaleString("en-US"), wan = x => x >= 1e4 ? (x / 1e4).toLocaleString("en-US", { maximumFractionDigits: x >= 1e6 ? 0 : 1 }) + " 萬" : n(x), d = x => x.toFixed(1), w = r => `${r.wins}/${r.n}`;
const pageOf = list => { const r = rank(list), table = (key, head, cells) => `| 名次 | 職業 | 主力 | ${head.join(" | ")} |\n|---:|---|---|${head.map(() => "---:").join("|")}|\n` + [...list].sort((a, b) => r[key][a.id] - r[key][b.id]).map(e => `| ${r[key][e.id]} | ${names[e.show ?? e.id]}${e.guide ? "（攻略配置）" : ""} | ${skill(e.main, "../")} | ${cells(e).join(" | ")} |`).join("\n") + "\n"; return { r, table }; };
const guides = entries.filter(e => e.guide).map(e => ({ ...e, show: e.job })), listFor = g => lineup.map(e => e.id === g.show ? { ...g, id: e.id } : e);
const list = guides.reduce((l, g) => l.map(e => e.id === g.show ? { ...g, id: e.id } : e), lineup), { table } = pageOf(list), autos = guides.map(g => lineup.find(e => e.id === g.show)).filter(Boolean);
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
> 這是電腦走位的模擬結果，不是玩家實測。每個職業只測程式找到的一套配置，**名次會隨配置和操作改變**。測法見[模擬測試方法](methods.md)。

所有職業都是 Lv 99、JOB 100、全身 T4、精煉 +4。${guides.length ? "已有攻略的職業，用攻略寫的配置。" : ""}

## 技能模擬：單體

${table("skill1", ["DPS"], e => [wan(e.skill1.dps)])}
## 技能模擬：群體 40 隻

${table("skill40", ["DPS"], e => [wan(e.skill40.dps)])}
## 世界王皮里恩

${hunt("world")}
## 副本王皮里恩

${hunt("dungeon")}
## 單人最高難度：冰之洞窟

${table("top", ["通關", "平均死亡", "真實 DPS"], e => [w(e.top), d(e.top.deaths), wan(e.top.dps)])}
## 單人遠征：深淵湖地下洞穴

${table("raid", ["可完成的最高難度", "通關", "平均死亡", "真實 DPS"], e => [e.level < 0 ? "無" : LEVELS[e.level], w(e.raid), d(e.raid.deaths), wan(e.raid.dps)])}
${autos.length ? `## 攻略配置與程式配置的差別

${autos.map(a => { const g = guides.find(g => g.show === a.id); return `**${names[a.id]}**

| 項目 | 攻略配置 | 程式找到的配置 |
|---|---:|---:|
| 主力 | ${skill(g.main, "../")} | ${skill(a.main, "../")} |
| 技能模擬單體 | ${wan(g.skill1.dps)} | ${wan(a.skill1.dps)} |
| 技能模擬群體 | ${wan(g.skill40.dps)} | ${wan(a.skill40.dps)} |
| 世界王積分 | ${n(g.world.score)} | ${n(a.world.score)} |
| 副本王積分 | ${n(g.dungeon.score)} | ${n(a.dungeon.score)} |
| 單人最高難度 | ${w(g.top)} | ${w(a.top)} |
| 遠征 | ${LEVELS[g.level] ?? "無"} ${w(g.raid)} | ${LEVELS[a.level] ?? "無"} ${w(a.raid)} |
`; }).join("\n")}` : ""}`;
const blockFor = g => { const l = listFor(g), { r } = pageOf(l), at = k => `**第 ${r[k][g.show]} 名**`, e = g; return `<!-- strength:start 由 sim/report.mjs 產生，不要手改 -->

在 ${total} 條職業路線裡的名次。完整名單看[全職業強度排名](../strength/ranking.md)，測法看[模擬測試方法](../strength/methods.md)。

| 項目 | 真實 DPS | 積分 | 平均死亡 | 通關 | 全職業名次 |
|---|---:|---:|---:|---:|---:|
| 技能模擬：單體 | ${wan(e.skill1.dps)} | — | — | — | ${at("skill1")} |
| 技能模擬：群體 40 隻 | ${wan(e.skill40.dps)} | — | — | — | ${at("skill40")} |
| 世界王皮里恩 | ${wan(e.world.dps)} | ${n(e.world.score)} | ${d(e.world.deaths)} | ${w(e.world)} | ${at("world")} |
| 副本王皮里恩 | ${wan(e.dungeon.dps)} | ${n(e.dungeon.score)} | ${d(e.dungeon.deaths)} | ${w(e.dungeon)} | ${at("dungeon")} |
| 單人最高難度：冰之洞窟 | ${wan(e.top.dps)} | — | ${d(e.top.deaths)} | ${w(e.top)} | ${at("top")} |
| 單人遠征：${e.level < 0 ? "無法通過簡單" : "最高" + LEVELS[e.level]} | ${wan(e.raid.dps)} | — | ${d(e.raid.deaths)} | ${w(e.raid)} | ${at("raid")} |

世界王沒有單人通關，「通關」欄是全程沒有倒下的場數。平均死亡包含用掉的復活。

<!-- strength:end -->`; };
const put = (path, text) => { if (process.argv.includes("--check")) { if (read(path) !== text) { console.error(path + " 不是最新結果"); process.exitCode = 1; } } else writeFileSync(root + path, text); };
put("content/strength/ranking.md", page.replace(/\n{3,}/g, "\n\n").trimEnd() + "\n");
for (const g of guides) { const path = `content/guides/${g.guide}.md`, text = read(path), re = /<!-- strength:start[\s\S]*?strength:end -->/; if (!re.test(text)) throw Error(path + " 沒有 strength 標記"); put(path, text.replace(re, () => blockFor(g))); }
const bad = entries.filter(e => e.failed); console.log(`${version} 版，${entries.length} 套配置，${rows.length} 場；${bad.length ? "有失敗場次：" + bad.map(e => e.id + " " + e.failed).join("、") : "沒有失敗場次"}（${date}）`);
