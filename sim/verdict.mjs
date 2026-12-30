// 判定每篇攻略：node sim/verdict.mjs [--write]
// 不加 --write 只列出結果；加了會改寫攻略的「實測數據」、狀態，以及計劃頁的路線清單。標準寫在 content/strength/plan.md
import { existsSync, readFileSync, writeFileSync } from "node:fs"; import { createHash } from "node:crypto"; import { fileURLToPath } from "node:url";
import { LEVELS, summarize, verdict } from "../lib/strength.js"; import { ROUTES } from "./routes.mjs"; import { meta } from "./skill-report.mjs";
const root = fileURLToPath(new URL("../", import.meta.url)), read = p => readFileSync(root + p, "utf8"), version = "2.14.1", write = process.argv.includes("--write"), today = new Date().toLocaleDateString("sv");
const all = read(`sim/results/${version}.jsonl`).split("\n").filter(Boolean).map(JSON.parse), history = JSON.parse(read("sim/changes.json"));
const n = x => Math.round(x).toLocaleString("en-US"), name = k => meta.skills[k]?.name ?? k, pct = r => r ? `${Math.round(r.wins / r.n * 100)}%（${r.wins}/${r.n}）` : "沒測";
// 單人、遠征用各自補過生存的配置，沒有就沿用世界王版（和 report.mjs 相同）
const stageOf = m => m === "top" ? "solo/" : m.startsWith("raid") ? "raid/" : "", hashOf = (dir, id) => createHash("sha1").update(read(existsSync(root + `sim/builds/${dir}guide-${id}.json`) ? `sim/builds/${dir}guide-${id}.json` : `sim/builds/guide-${id}.json`)).digest("hex").slice(0, 8);
const mine = {}; for (const r of ROUTES) { const hash = Object.fromEntries(["", "solo/", "raid/"].map(d => [d, hashOf(d, r.id)])); mine[r.id] = summarize([...new Map(all.filter(x => x.id === "guide-" + r.id && x.hash === hash[stageOf(x.mode)] && !x.error).map(x => [x.mode + x.seed, x])).values()]); }
const out = [];
for (const r of ROUTES) {
  const now = mine[r.id], mate = ROUTES.find(x => x.job === r.job && x !== r), log = [...history.all, ...history[r.id] ?? []], want = LEVELS.indexOf(r.raid); if (!now.world || !now.top || !now.raids[3]) { console.log(r.id, "還沒測完"); continue; }
  const v = verdict({ want, now, rival: mine[mate.id], tried: log.filter(h => h.kind === "修改").length }), solo = now.top.wins / now.top.n; out.push({ r, now, v, log, want, solo });
  console.log(v, r.id, `預測${r.raid} 實際${LEVELS[now.level] ?? "無"} ${pct(now.raid)}`, "世界王", n(now.world.score), "最高難度", pct(now.top), solo < .5 ? "單人不建議" : "");
}
if (write) {
  if (out.length !== ROUTES.length) throw Error("還有攻略沒測完");
  for (const { r, now, v, log, want, solo } of out) {
    if (v === "修改") throw Error(r.id + " 還要修改，不能定案");
    const path = `content/guides/${r.id}.md`, hit = now.level >= want, gap = now.level > want ? "比預測好" : hit ? "符合預測" : "沒達到", tier = i => now.raids[i] ? `${LEVELS[i]} ${pct(now.raids[i])}` : null, status = v === "維持" ? "完成" : "棄用";
    const why = v === "棄用" ? now.level < 1 ? "改過兩次後，單人遠征連標準難度都過不了。" : "改過兩次後，兩場世界王、最高難度和遠征四項都輸給同職業另一篇。" : hit ? "達到測前預測的遠征難度。" : "改過兩次仍沒達到預測的遠征難度，但至少一項贏過同職業另一篇，所以保留。適用難度以實測為準。";
    const only = v === "維持" && solo < .5 ? `\n\n**單人最高難度不建議用這篇。** ${now.top.n} 場只過 ${now.top.wins} 場，補了生存也沒用，請改用同職業另一篇。` : "";
    const section = `## 實測數據

### 判定：${v}

${why}${only}

| 項目 | 測試前的預測 | 實測 | 結果 |
|---|---|---|---|
| 單人遠征 | 能過${r.raid} | ${now.level < 0 ? "過不了簡單" : `能過${LEVELS[now.level]}`}。${[3, 2, 1, 0].map(tier).filter(Boolean).join("、")} | **${gap}** |
| 單人最高難度 | 沒有預測 | 冰之洞窟全開 ${pct(now.top)} | — |
| 世界王 | ${r.boss} | ${n(now.world.score)} 分，平均倒下 ${now.world.deaths.toFixed(1)} 次 | — |
| 副本王 | 同上 | ${n(now.dungeon.score)} 分，平均倒下 ${now.dungeon.deaths.toFixed(1)} 次 | — |

遠征通關率達 50% 就算能過。最沒把握的選擇是：${r.doubt}。四項成績與全職業名次在最上面的[強度分析](#strength)。

### 修改紀錄

| 日期 | 改了什麼 | 為什麼 | 結果 |
|---|---|---|---|
${log.map(h => `| ${h.date} | ${h.what} | ${h.why} | ${h.result} |`).join("\n")}

`;
    let t = read(path); const sub = (re, to) => { if (!re.test(t)) throw Error(path + " 找不到 " + re); t = t.replace(re, () => to); };
    sub(/## 實測數據[\s\S]*?(?=## 已知限制)/, section); sub(/^status: .+$/m, "status: " + status); sub(/^updated: .+$/m, "updated: " + today);
    sub(/> \[!(IMPORTANT|WARNING)\]\n> 適用 Lv 99[^\n]*/, `> [!${v === "棄用" ? "WARNING" : "IMPORTANT"}]\n> ${/適用 Lv 99、JOB 100、裝備 T4 的[^。]+。/.exec(t)[0]}${v === "棄用" ? "這篇**已棄用**，只留作紀錄，請看同職業另一篇。" : `電腦走位模擬${now.level < 0 ? "過不了單人遠征" : `能單人過遠征**${LEVELS[now.level]}**`}${solo < .5 ? "，但**單人最高難度過不了**" : ""}，還沒有真人實測。`}`);
    const line = `- ${today}：跑完整套測試，判定**${v}**。`; if (!t.includes(line)) t = t.replace("## 更新紀錄\n\n", "## 更新紀錄\n\n" + line + "\n"); writeFileSync(root + path, t);
  }
  const p = read("content/strength/plan.md").split("\n"), i = p.findIndex(l => l.startsWith("| 路線 | 主力技能")), seen = {}; let j = i; while (p[j]?.startsWith("|")) j++;
  const rows = out.map(({ r, now, v }) => { seen[r.job] = (seen[r.job] ?? 0) + 1; const md = read(`content/guides/${r.id}.md`), job = /^title: (.+?)：/m.exec(md)[1], g = new RegExp(`^\\| \\d+ \\| \\[${name(r.main)}\\].*$`, "m").exec(md.split("<!-- gap:start -->")[1])?.[0].split(" | "); if (!g) throw Error(r.id + " 沒有差距資料"); return `| ${job} ${"AB"[seen[r.job] - 1]} | [${name(r.main)}](../guides/${r.id}.md) | ${g[2]} | ${g[3]} | ${r.pros} | ${r.raid} | ${LEVELS[now.level] ?? "無"} | ${pct(now.top).replace(/（.*/, "")} | ${v} |`; });
  p.splice(i, j - i, "| 路線 | 主力技能與攻略 | 木樁單體 | 世界王實戰 | 選它的理由 | 預測遠征 | 實測遠征 | 單人最高難度 | 判定 |", "|---|---|---:|---:|---|---|---|---:|---|", ...rows); writeFileSync(root + "content/strength/plan.md", p.join("\n"));
}
const count = {}; for (const x of out) count[x.v] = (count[x.v] ?? 0) + 1; console.log(count);
