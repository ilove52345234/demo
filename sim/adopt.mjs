// 從整套比較挑出每篇的四招：node sim/adopt.mjs [--write]；加 --write 寫入 sim/picks.json，由 sim/routes.mjs 套用
// 標準（看結果前就定好）：總分＝噩夢勝場 ＋ 困難勝場的一半（噩夢過 3 場以上視為困難全過）＋ 世界王積分 ÷ 1,500。
// 和最高分差 0.5 分以內視為平手，依序取：輔助優先 → 現在的配置 → 分數高的
import { existsSync, readFileSync, writeFileSync } from "node:fs"; import { fileURLToPath } from "node:url";
const here = fileURLToPath(new URL("./", import.meta.url)), rows = readFileSync(here + "results/select-2.14.1.jsonl", "utf8").split("\n").filter(Boolean).map(JSON.parse).filter(r => r.world), wins = l => l ? l.filter(x => x[0]).length : 0;
export const points = r => wins(r.raid3) + (r.raid2 ? wins(r.raid2) : 4) / 2 + r.world.reduce((s, x) => s + x[0], 0) / r.world.length / 1500;
const byId = {}; for (const r of rows) (byId[r.id] ??= []).push({ ...r, points: points(r) });
export function choose(list) { const top = Math.max(...list.map(r => r.points)), near = list.filter(r => top - r.points <= .5); return near.filter(r => r.tag.startsWith("輔助優先")).sort((a, b) => b.points - a.points)[0] ?? near.find(r => r.tag === "現在") ?? near.sort((a, b) => b.points - a.points)[0]; }
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = existsSync(here + "picks.json") ? JSON.parse(readFileSync(here + "picks.json", "utf8")) : {};
  for (const [id, list] of Object.entries(byId)) { const now = list.find(r => r.tag === "現在"), best = choose(list), say = r => `噩夢${wins(r.raid3)}/4 困難${r.raid2 ? wins(r.raid2) + "/4" : "—"} 王${Math.round(r.world.reduce((s, x) => s + x[0], 0) / r.world.length)}`;
    out[id] = { open: best.open, spec: best.spec, skills: best.skills, tag: best.tag }; console.log(id, "｜", best.tag, best.spec.join(""), best.open ?? "無", best.skills.slice(1).join(" "), say(best), best === now ? "" : `｜原 ${now ? now.skills.slice(1).join(" ") + " " + say(now) : "還沒測"}`); }
  if (process.argv.includes("--write")) writeFileSync(here + "picks.json", JSON.stringify(out, null, 1));
}
