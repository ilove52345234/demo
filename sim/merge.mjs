// 合併雲端各台的結果：node sim/merge.mjs <下載資料夾>；每台只負責幾篇，所以只取那幾篇的列
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
const here = new URL("./", import.meta.url).pathname, dir = process.argv[2].replace(/\/?$/, "/"), lines = f => readFileSync(f, "utf8").split("\n").filter(Boolean).map(l => JSON.parse(l)), save = (f, l) => writeFileSync(f, l.map(r => JSON.stringify(r) + "\n").join(""));
const key = r => [r.id, r.hash, r.mode, r.seed].join(), out = here + "results/2.14.1.jsonl", have = lines(out), seen = new Set(have.map(key)), waves = Object.fromEntries(["solo", "raid"].map(w => [w, lines(here + `results/patch-${w}-2.14.1.jsonl`)])); let more = 0;
for (const box of readdirSync(dir)) { const ids = box.replace(/^sim-/, "").split("+");
  for (const w of ["solo", "raid"]) for (const r of lines(`${dir}${box}/patch-${w}-2.14.1.jsonl`)) if (ids.includes(r.id) && r.redo) waves[w] = waves[w].map(m => m.id === r.id ? r : m);
  for (const r of lines(`${dir}${box}/2.14.1.jsonl`)) if (!r.error && !seen.has(key(r))) { seen.add(key(r)); have.push(r); more++; } }
save(out, have); for (const w in waves) { save(here + `results/patch-${w}-2.14.1.jsonl`, waves[w]); console.log(w, "重補完成", waves[w].filter(r => r.redo).length, "/", waves[w].length, "未完成：", waves[w].filter(r => !r.redo).map(r => r.id).join() || "無"); } console.log("新增正式場次", more);
