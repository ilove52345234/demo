// 把換卡重測的結果寫進攻略：node sim/swap-guides.mjs [--import <下載資料夾>]
// 可以重複執行；只改至少有一項跑完的攻略，沒跑完的那項寫「重測中」
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs"; import { fileURLToPath } from "node:url"; import { join } from "node:path";
import { FILES, curveOf, gather, reached, rowsOf, share, stageLines } from "./swap-text.mjs";
const root = fileURLToPath(new URL("../", import.meta.url)), read = p => readFileSync(root + p, "utf8"), parse = t => t.split("\n").filter(Boolean).map(l => JSON.parse(l)), at = process.argv.indexOf("--import");
// 三批各存一檔：換卡重測、加測調整配點、加測開局天賦
const store = k => `sim/results/${FILES[k]}-2.14.1.jsonl`, books = Object.fromEntries(Object.keys(FILES).map(k => [k, new Map((existsSync(root + store(k)) ? parse(read(store(k))) : []).map(r => [r.id + " " + r.stage, r]))]));
if (at > 0) for (const f of readdirSync(process.argv[at + 1], { recursive: true }).filter(f => f.endsWith(".jsonl"))) {
  const r = parse(readFileSync(join(process.argv[at + 1], f), "utf8")).filter(q => q.kind === "report").at(-1);
  if (!r?.done) { console.log("沒跑完，略過：" + f); continue; } const book = books[r.opener ? "opener" : r.points ? "points" : "swap"], key = r.id + " " + r.stage, had = book.get(key);
  // 只補測一個難度的報告（--only）併進原本那份，不整份蓋掉
  book.set(key, r.only && had ? { ...had, levels: [...had.levels.filter(l => l.modes[0] !== r.only), ...r.levels].sort((a, b) => b.modes[0].localeCompare(a.modes[0])) } : r);
}
for (const [k, m] of Object.entries(books)) if (m.size) writeFileSync(root + store(k), [...m.values()].sort((a, b) => (a.id + a.stage).localeCompare(b.id + b.stage)).map(r => JSON.stringify(r)).join("\n") + "\n");
const all = gather(Object.fromEntries(Object.entries(books).map(([k, m]) => [k, [...m.values()]])));
const talents = {}; for (const f of readdirSync(root + "content/wiki/talents")) for (const [, id, name] of read("content/wiki/talents/" + f).matchAll(/<a id="([^"]+)"><\/a>\*\*([^*]+)\*\*/g)) talents[id] = `[${name}](../wiki/talents/${f}#${id})`;
const talent = k => { const [job, spec, node] = k.split("."), id = `${job}-${job}-${spec}-${node}`; if (!talents[id]) throw Error("找不到天賦 " + k); return talents[id]; };
const cards = {}; for (const f of readdirSync(root + "content/wiki/cards")) for (const [, id, name] of read("content/wiki/cards/" + f).matchAll(/<a id="(\d+)"><\/a>\*\*([^*]+)\*\*/g)) cards[id] ??= `[${name}](../wiki/cards/${f}#${id})`;
const card = id => { if (!cards[id]) throw Error("找不到卡片 " + id); return cards[id]; };
for (const id of Object.keys(all)) {
  const got = share(all[id]), cut = Object.values(got).some(r => r?.cut), path = `content/guides/${id}.md`, worn = Object.fromEntries(JSON.parse(read(`sim/builds/guide-${id}.json`)).gear.map(g => [g[0], g[6]])); let t = read(path);
  // 換掉的卡必須和重測用的世界王配置相同
  for (const r of Object.values(all[id]).filter(Boolean)) { const s = r.levels.at(-1).pick ?? r.levels.at(-1).closest, base = s.x.cards; for (const slot of ["acc1", "acc2", "armor", "garment", "shoes"]) { const want = base[slot.replace(/\d/, "")]; if (want && worn[slot] && !s.key.includes(slot) && worn[slot].some((c, i) => c !== (want[i] ?? want[0]))) throw Error(`${id} 的${slot}和重測配置不同`); } }
  const last = Object.values(got).filter(Boolean).flatMap(r => r.levels), tuned = last.some(l => l.point || l.tuned), opened = last.some(l => l.opener);
  const sub = (re, text) => { if (!re.test(t)) throw Error(`${id} 找不到段落 ${re}`); t = t.replace(re, () => text); };
  const wait = ["solo", "raid"].filter(k => !got[k]).map(k => `| ${k === "solo" ? "單人冰之洞窟" : "遠征"} | 重測中 | — | — |`), solo = got.solo ? rowsOf(got.solo, worn, card, talent) : [wait.shift()], raid = got.raid ? rowsOf(got.raid, worn, card, talent) : [wait.shift()];
  sub(/<a id="stages"><\/a>[\s\S]*?(?=\n## 素質)/, `<a id="stages"></a>

### 打單人或遠征要換什麼

${tuned ? `技能和裝備都和世界王相同。**先試只換卡片，過不了才調整素質${opened ? "和天賦" : ""}**，兩者在遊戲裡都能隨時免費重置。` : "配點、天賦、技能都和世界王相同，**只換裝備上的卡片**。"}目標是過關率 95% 以上、換最少件。

| 打哪裡 | 換什麼 | 過關率：不換 → 換後 | 木樁輸出少 |
|---|---|---|---:|
| 世界王、副本王 | 不用換 | — | 0% |
${[...solo, ...raid].join("\n")}

「換後」是兩批各 50 場合計，做法見[換裝流程](../strength/methods.md#swap)。木樁輸出少，是站著打不會還手的木樁量的。實戰倒下就沒有輸出，所以換卡後的實戰 DPS 通常反而更高。${cut ? "這篇的遠征測到時間上限就停了，可能還有更好的換法。" : ""}
${[got.solo, got.raid].map(curveOf).filter(Boolean).map(c => "\n" + c + "\n").join("")}`);
  sub(/下表是\*\*世界王版\*\*[\s\S]*?(?=\n\| 部位 \|)/, `下表是**世界王版**，目標是全身 T4、精煉 +4。+5 以上失敗會連卡片和寶石一起消失。\n\n${stageLines(got, worn, card, talent).join("\n")}\n`);
  // 重點整理下方那句：遠征穩定過到哪一級、單人過不過得了
  if (got.raid) { const q = reached(got.raid), l = got.raid.levels.at(-1), re = /(?:舊配置在)?電腦走位模擬(?:中，[^*。]*\*\*沒辦法穩定單人過遠征\*\*（[^）]*）|[^*。]*能單人過遠征\*\*[^*]+\*\*(?:（過關率 \d+%）)?)(?:，(?:但)?(?:\*\*)?單人最高難度(?:也)?過不了(?:\*\*)?)?/, how = l.opener ? "換卡並微調素質、天賦後" : l.point ? "換卡並調整素質後" : l.pick?.key ? "換卡後" : "", solo = got.solo && !reached(got.solo) && got.solo.final;
    if (re.test(t)) sub(re, q ? `電腦走位模擬${how}能單人過遠征**${q.name}**（過關率 ${Math.round(q.wins / q.n * 100)}%）${solo ? "，但**單人最高難度過不了**" : ""}` : `電腦走位模擬中，${l.tuned ? "換卡並調整素質" : "只換卡片"}**沒辦法穩定單人過遠征**（四個難度都不到 95%）${solo ? "，單人最高難度也過不了" : ""}`); }
  if (!got.raid) t = t.replace(/(?<!舊配置在)電腦走位模擬能單人過遠征/, "舊配置在電腦走位模擬能單人過遠征");
  for (const [k, name] of [["raid", "遠征"], ["solo", "單人"]]) { const line = `：${name}重測，改成只換裝備上的卡片，過關率 95% 才採用。`; if (got[k] && !t.includes(line)) sub(/## 更新紀錄\n\n/, `## 更新紀錄\n\n- ${new Date().toLocaleDateString("sv")}${line}\n`); }
  for (const [k, name] of [["raid", "遠征"], ["solo", "單人"]]) for (const [has, what] of [[l => l.point || l.tuned, "調整素質"], [l => l.opener, "開局天賦"]]) { const line = `：${name}只換卡片過不了的難度，加測${what}。`; if (got[k]?.levels.some(has) && !t.includes(line)) sub(/## 更新紀錄\n\n/, `## 更新紀錄\n\n- ${new Date().toLocaleDateString("sv")}${line}\n`); }
  writeFileSync(root + path, t); console.log("已更新", id, Object.keys(got).filter(k => got[k]).join("、"));
}
