// 判定每篇攻略：node sim/verdict.mjs [--write]
// 不加 --write 只列出結果；加了會改寫攻略的「實測數據」、狀態，以及計劃頁的路線清單。標準寫在 content/strength/plan.md
import { existsSync, readFileSync, writeFileSync } from "node:fs"; import { createHash } from "node:crypto"; import { fileURLToPath } from "node:url";
import { LEVELS, summarize, verdict } from "../lib/strength.js"; import { ROUTES } from "./routes.mjs"; import { meta } from "./skill-report.mjs";
const root = fileURLToPath(new URL("../", import.meta.url)), read = p => readFileSync(root + p, "utf8"), version = "2.14.1", write = process.argv.includes("--write"), today = new Date().toLocaleDateString("sv");
const load = f => existsSync(root + f) ? read(f).split("\n").filter(Boolean).map(JSON.parse) : [], all = load(`sim/results/${version}.jsonl`), contrast = load(`sim/results/contrast-${version}.jsonl`).filter(r => r.raid3), history = existsSync(root + "sim/changes.json") ? JSON.parse(read("sim/changes.json")) : {};
const n = x => Math.round(x).toLocaleString("en-US"), name = k => meta.skills[k]?.name ?? k, pct = r => r ? `${Math.round(r.wins / r.n * 100)}%（${r.wins}/${r.n}）` : "沒測", rate = l => l ? l.filter(x => x[0]).length / l.length : null;
const mine = {}; for (const r of ROUTES) { const text = read(`sim/builds/guide-${r.id}.json`), hash = createHash("sha1").update(text).digest("hex").slice(0, 8); mine[r.id] = summarize([...new Map(all.filter(x => x.id === "guide-" + r.id && x.hash === hash && !x.error).map(x => [x.mode + x.seed, x])).values()]); }
// 對照組：遠征噩夢（噩夢都過不了就看困難）通關率高 20 個百分點，或世界王積分高 1,500 分，算明顯更好
export function compare(r) {
  const list = contrast.filter(x => x.id === r.id && x.skills[0] === r.main), base = list.find(x => x.skills.join() === r.skills.join()); if (!base) return { list: [], base: null };
  const same = list.filter(x => x !== base && x.skills.filter(k => !r.skills.includes(k)).length === 1), king = x => x.world.reduce((a, b) => a + b, 0) / x.world.length;
  return { base, king, list: same.map(x => { const lv = rate(x.raid3) || rate(base.raid3) ? "raid3" : "raid2", raid = (rate(x[lv]) ?? 1) - (rate(base[lv]) ?? 1), score = king(x) - king(base); return { ...x, raid, score, good: raid >= .2 && score > -1500 || score >= 1500 && raid > -.2 }; }) };
}
const out = [];
for (const r of ROUTES) {
  const now = mine[r.id], mate = ROUTES.find(x => x.job === r.job && x !== r), log = history[r.id] ?? [], want = LEVELS.indexOf(r.raid); if (!now.world || !now.top) { console.log(r.id, "還沒測完"); continue; }
  const c = compare(r), open = c.list.filter(x => x.good && !log.some(h => h.rejected?.includes(x.add))), v = verdict({ want, now, rival: mine[mate.id]?.top ? mine[mate.id] : null, tried: log.filter(h => h.kind === "修改").length, contrast: open.length > 0 });
  out.push({ r, now, v, log, c, want }); console.log(v, r.id, `預測${r.raid} 實際${LEVELS[now.level] ?? "無"} ${pct(now.raid)}`, "世界王", n(now.world.score), "最高難度", pct(now.top), open.map(x => `可換 ${x.drop}→${x.add} 遠征${x.raid >= 0 ? "+" : ""}${Math.round(x.raid * 100)} 積分${n(x.score)}`).join("；"));
}
if (write) {
  for (const { r, now, v, log, c, want } of out) {
    if (v === "修改") throw Error(r.id + " 還要修改，不能定案");
    const path = `content/guides/${r.id}.md`, hit = now.level >= want, gap = now.level > want ? "比預測好" : hit ? "符合預測" : "沒達到", tier = i => now.raids[i] ? `${LEVELS[i]} ${pct(now.raids[i])}` : null, status = v === "維持" ? "完成" : "棄用";
    const why = v === "棄用" ? now.level < 1 ? "改滿兩次後連標準難度都過不了。" : "改滿兩次後，兩場世界王、最高難度和遠征四項都輸給同職業另一篇。" : hit ? "達到測前預測的遠征難度，對照組也沒有明顯更好。" : "改滿兩次仍沒達到預測，但至少一項贏過同職業另一篇，所以保留，並把適用難度改成實測結果。";
    const section = `## 實測數據

### 判定：${v}

${why}

| 項目 | 測試前的預測 | 實測 | 結果 |
|---|---|---|---|
| 單人遠征 | 能過${r.raid} | ${now.level < 0 ? "過不了簡單" : `能過${LEVELS[now.level]}`}。${[3, 2, 1, 0].map(tier).filter(Boolean).join("、")} | **${gap}** |
| 單人最高難度 | 沒有預測 | 冰之洞窟全開 ${pct(now.top)} | — |
| 世界王 | ${r.boss} | ${n(now.world.score)} 分，平均倒下 ${now.world.deaths.toFixed(1)} 次 | — |
| 副本王 | 同上 | ${n(now.dungeon.score)} 分，平均倒下 ${now.dungeon.deaths.toFixed(1)} 次 | — |

最沒把握的選擇是：${r.doubt}。四項成績與全職業名次在最上面的[強度分析](#strength)。

${log.length ? `### 修改紀錄\n\n| 日期 | 改了什麼 | 為什麼 | 結果 |\n|---|---|---|---|\n${log.map(h => `| ${h.date} | ${h.what} | ${h.why} | ${h.result} |`).join("\n")}\n\n` : ""}${c.list.length ? `### 換招對照

其他都不變，只換一招，用同一批種子比較。遠征 4 場、世界王 2 場，種子和正式測試不同。

| 換法 | 噩夢 | 困難 | 世界王積分 |
|---|---:|---:|---:|
| **不換（採用）** | ${Math.round(rate(c.base.raid3) * 4)}/4 | ${c.base.raid2 ? Math.round(rate(c.base.raid2) * 4) + "/4" : "不用測"} | ${n(c.king(c.base))} |
${c.list.map(x => `| ${name(x.drop)} 換 ${name(x.add)}${x.open === c.base.open ? "" : "（開局沒有技能）"} | ${Math.round(rate(x.raid3) * 4)}/4 | ${x.raid2 ? Math.round(rate(x.raid2) * 4) + "/4" : "不用測"} | ${n(c.king(x))} |`).join("\n")}

` : ""}`;
    let t = read(path); const sub = (re, to) => { if (!re.test(t)) throw Error(path + " 找不到 " + re); t = t.replace(re, () => to); };
    sub(/## 實測數據[\s\S]*?(?=## 已知限制)/, section); sub(/^status: .+$/m, "status: " + status); sub(/^updated: .+$/m, "updated: " + today);
    sub(/> \[!(IMPORTANT|WARNING)\]\n> 適用 Lv 99[^\n]*/, `> [!${v === "棄用" ? "WARNING" : "IMPORTANT"}]\n> ${/適用 Lv 99、JOB 100、裝備 T4 的[^。]+。/.exec(t)[0]}${v === "棄用" ? "這篇**已棄用**，只留作紀錄，請看同職業另一篇。" : `電腦走位模擬${now.level < 0 ? "過不了單人遠征" : `能單人過遠征**${LEVELS[now.level]}**`}，還沒有真人實測。`}`);
    t = t.replace("- 整套打法還沒有模擬，也沒有線上實測。", "- 成績來自電腦走位模擬，還沒有線上實測，實際操作會有落差。");
    const line = `- ${today}：跑完整套測試，判定**${v}**。`; if (!t.includes(line)) t = t.replace("## 更新紀錄\n\n", "## 更新紀錄\n\n" + line + "\n"); writeFileSync(root + path, t);
  }
  let p = read("content/strength/plan.md").split("\n"), i = p.findIndex(l => l.startsWith("| 路線 | 主力技能")), j = i; while (p[j]?.startsWith("|")) j++; const seen = {};
  const rows = out.map(({ r, now, v }) => { seen[r.job] = (seen[r.job] ?? 0) + 1; const md = read(`content/guides/${r.id}.md`), job = /^title: (.+?)：/m.exec(md)[1], g = new RegExp(`^\\| \\d+ \\| \\[${name(r.main)}\\].*$`, "m").exec(md.split("<!-- gap:start -->")[1])?.[0].split(" | "); if (!g) throw Error(r.id + " 沒有差距資料"); return `| ${job} ${"AB"[seen[r.job] - 1]} | [${name(r.main)}](../guides/${r.id}.md) | ${g[2]} | ${g[3]} | ${r.pros} | ${r.raid} | ${LEVELS[now.level] ?? "無"} | ${v} |`; });
  p.splice(i, j - i, "| 路線 | 主力技能與攻略 | 木樁單體 | 世界王實戰 | 選它的理由 | 預測遠征 | 實測遠征 | 判定 |", "|---|---|---:|---:|---|---|---|---|", ...rows); writeFileSync(root + "content/strength/plan.md", p.join("\n"));
}
const count = {}; for (const x of out) count[x.v] = (count[x.v] ?? 0) + 1; console.log(count);
