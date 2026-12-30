// 每招對世界王與木樁的差距：node sim/duel-report.mjs → content/strength/boss-gap.md
import { readdirSync, readFileSync, writeFileSync } from "node:fs"; import { fileURLToPath } from "node:url"; import { attackMode, compareBoss } from "../lib/skilltest.js"; import { JOBS } from "./jobs.mjs"; import { jobs, meta, skillLink, wan } from "./skill-report.mjs";
const root = fileURLToPath(new URL("../", import.meta.url)), rows = f => readFileSync(root + "sim/results/" + f, "utf8").split("\n").filter(Boolean).map(JSON.parse), v = "2.14.1", labs = rows(`skills-${v}.jsonl`), duels = rows(`duel-${v}.jsonl`), { rate } = JSON.parse(readFileSync(root + `sim/results/boss-rate-${v}.json`));
export const bossTable = job => compareBoss(labs.filter(r => r.id === job), duels.filter(r => r.id === job), rate);
const pct = x => !Number.isFinite(x) ? "—" : `${x >= 0 ? "+" : "−"}${Math.abs(Math.round(x * 100))}%`, move = r => r.dummyRank === r.rank ? "—" : r.dummyRank > r.rank ? `↑${r.dummyRank - r.rank}` : `↓${r.rank - r.dummyRank}`;
const secs = x => `${Math.round(x)} 秒`;
const head = "| 實戰名次 | 技能 | 木樁單體 | 世界王實戰 | 差距 | 名次變化 | 不鑽地時 | 鑽地 | 不躲石化 | 頭目倍率 | 攻擊方式 | 最佳站距 | 挨打 |\n|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|\n";
const row = (job, r) => `| ${r.rank} | ${skillLink(job, r.skill, "../")} | ${wan(r.dummy)} | ${wan(r.boss)} | **${pct(r.gap)}** | ${move(r)} | ${wan(r.pure)} | ${secs(r.under)} | ${wan(r.stoned)}（石化 ${secs(r.stone)}） | ×${r.rate} | ${attackMode(r.skill, meta.skills[r.skill])} | ${r.stand} | ${r.lives.toFixed(1)} 條命 |`;
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const all = JOBS.map(j => [j, bossTable(j)]).filter(([, l]) => l.length), flat = all.flatMap(([j, l]) => l.map(r => ({ j, ...r })));
  writeFileSync(root + "content/strength/boss-gap.md", `---
title: 木樁與世界王差距
group: 強度與測試
order: 88
summary: 每一招打木樁和打世界王皮里恩差多少，為什麼差
version: ${v}
---

<!-- 這頁由 sim/duel-report.mjs 產生，不要手改 -->

配置、15 張卡和寶箱道具都和[技能實測排行](skills.md)相同，只把不會動的波利換成世界王[皮里恩](../wiki/monsters.md#phreeoni)。每招打 300 秒、3 次取平均，普攻一樣關閉。

## 怎麼看

| 欄位 | 意思 |
|---|---|
| 世界王實戰 | 照原本規則打，鑽地算進去。走位程式會躲開石化圈 |
| 差距 | 世界王實戰 ÷ 木樁單體 − 1 |
| 不鑽地時 | 把皮里恩的血條調到打不空，看得出技能本身能打多少 |
| 鑽地 | 300 秒內打不到牠的時間，包含牠的鑽沙突襲，以及血條空掉後的 2 秒鑽地 |
| 不躲石化 | 完全不理會石化圈時的傷害，括號是被石化的總時間。石化一次 6 秒，期間完全沒有傷害。真人會落在這格和「世界王實戰」之間 |
| 頭目倍率 | 遊戲對這招打頭目時另外乘的倍率，遊戲內百科寫在[頭目抗性](../wiki/survival.md) |
| 最佳站距 | 5 種距離各試 60 秒，取傷害最高的 |
| 挨打 | 300 秒內受到的傷害等於幾條命。測試中不會倒下，也沒有補血 |

## 為什麼會差這麼多

1. **頭目倍率。** 不少範圍技和一轉技打頭目時只有 0.35～0.8 倍，木樁看不到。
2. **木樁會被打退，頭目不會。** 多段、多發和持續範圍技打木樁常常落空，打頭目則幾乎全中。例如彈指神通 60 秒在木樁上中 104 下，把木樁釘住後中 297 下，對頭目中 286 下。
3. **頭目專屬加成。** 對頭目增傷的天賦，在木樁上沒有作用。
4. **鑽地讓輸出封頂。** 皮里恩一條血約 448 萬，打空就鑽地 2 秒。輸出越高，牠躲在地下的時間越長，所以爆發很高的技能實戰只剩一小部分。
5. **要走位。** 躲招時會離開範圍，也會打斷需要站定的技能，貼身和腳下地面技最吃虧。

> [!NOTE]
> 走位由同一個電腦程式操作，真人會有出入。這裡只比單招，不含普攻和其他四招。

## 差距最大的技能

只列對王輸出在職業內前五名，或木樁單體前五名的技能。

### 實戰比木樁強最多

| 職業 | 技能 | 木樁單體 | 世界王 | 差距 |
|---|---|---:|---:|---:|
${[...flat].filter(r => r.rank <= 5 || r.dummyRank <= 5).sort((a, b) => b.gap - a.gap).slice(0, 12).map(r => `| ${jobs[r.j]} | ${skillLink(r.j, r.skill, "../")} | ${wan(r.dummy)} | ${wan(r.boss)} | **${pct(r.gap)}** |`).join("\n")}

### 實戰比木樁弱最多

| 職業 | 技能 | 木樁單體 | 世界王 | 差距 |
|---|---|---:|---:|---:|
${[...flat].filter(r => r.rank <= 5 || r.dummyRank <= 5).sort((a, b) => a.gap - b.gap).slice(0, 12).map(r => `| ${jobs[r.j]} | ${skillLink(r.j, r.skill, "../")} | ${wan(r.dummy)} | ${wan(r.boss)} | **${pct(r.gap)}** |`).join("\n")}

${all.map(([j, l]) => `<a id="${j}"></a>\n\n## ${jobs[j]}\n\n${head}${l.map(r => row(j, r)).join("\n")}`).join("\n\n")}
`); let n = 0;
  for (const f of readdirSync(root + "content/guides").filter(f => f.endsWith(".md"))) { const p = root + "content/guides/" + f, md = readFileSync(p, "utf8"), job = /^job: (\S+)/m.exec(md)?.[1], list = bossTable(job); if (!list.length) continue;
    const text = `每一招用同一套條件各打木樁和世界王皮里恩 300 秒，石化與鑽地都算進去。欄位說明和差距的原因見[木樁與世界王差距](../strength/boss-gap.md)，頭目倍率見[頭目抗性](../wiki/survival.md)。\n\n${head}${list.map(r => row(job, r)).join("\n")}`;
    const next = md.replace(/(<!-- gap:start -->)[\s\S]*?(<!-- gap:end -->)/, (_, a, b) => `${a}\n\n${text}\n\n${b}`); if (next !== md) { writeFileSync(p, next); n++; } }
  console.log(all.length, "個職業", flat.length, "招，更新", n, "篇攻略");
}
