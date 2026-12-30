// 重寫每篇攻略的天賦章節：node sim/talent-guides.mjs（只換 ## 天賦 到下一個 ## 之間；可重複執行）
import { readdirSync, readFileSync, writeFileSync } from "node:fs"; import { fileURLToPath } from "node:url";
import { blocksOf, render } from "./talent-text.mjs"; import { jobs, meta, rows } from "./skill-report.mjs";
const root = fileURLToPath(new URL("../", import.meta.url)), read = p => readFileSync(root + p, "utf8");
// 專精名稱與連結都從百科讀：檔名 → 錨點 → 職業 · 專精
const wiki = {}; for (const f of readdirSync(root + "content/wiki/talents")) for (const [, id, spec] of read("content/wiki/talents/" + f).matchAll(/<a id="([^"]+)"><\/a>\*\*[^*]+\*\* \| [^·|]+ · ([^·|]+?) · 第/g)) (wiki[f.slice(0, -3)] ??= {})[id] = spec;
const names = Object.fromEntries(Object.entries(meta.skills).map(([k, s]) => [k, s.name])); for (const t of Object.values(meta.talents)) { if (t.mod && /^advanced_/.test(t.mod)) names[t.mod] ??= t.name; if (t.learn) names[t.learn] ??= t.name; } // 進階技沒有技能實測時，名稱取自天賦
for (const f of readdirSync(root + "content/wiki/skills")) for (const [, id, name] of read("content/wiki/skills/" + f).matchAll(/<a id="[a-z_]+?-([a-z_]+)"><\/a>\s+### (?:!\[\]\([^)]*\) )?(.+)/g)) names[id] ??= name.trim(); // 增益類技能也沒有實測，名稱取自百科 names.advanced_assumptio &&= "聖母之祈福（減傷護幕）";
export const guides = () => readdirSync(root + "sim/builds").filter(f => /^guide-.*\.json$/.test(f)).sort().map(f => JSON.parse(read("sim/builds/" + f)));
export function sectionOf(b) {
  const show = b.guide.split("-")[0], gains = Object.fromEntries(rows.filter(r => r.id === show && !r.error).map(r => [r.skill, r.gains ?? {}]));
  const place = id => { const t = meta.talents[id], file = t.job === b.job ? show : t.job, key = `${file}-${id.replaceAll(".", "-")}`, spec = wiki[file]?.[key]; if (!spec) throw Error("百科找不到天賦 " + key); return { job: jobs[file] ?? read(`content/wiki/talents/${file}.md`).match(/^label: (.+)$/m)[1], spec, link: `[${t.name}](../wiki/talents/${file}.md#${key})` }; };
  const blocks = blocksOf(b, { T: meta.talents, names, gains, place }), total = blocks.reduce((s, g) => s + g.points, 0), own = blocks.filter(g => g.own).reduce((s, g) => s + g.points, 0);
  return { blocks, text: render(blocks, own === total ? `共 ${total} 點。` : `共 ${total} 點：二轉 ${own} 點、一轉 ${total - own} 點，兩邊分開算。`) };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const b of guides()) { const p = `content/guides/${b.guide}.md`, page = read(p), re = /(^## 天賦\n\n)[\s\S]*?(?=\n\n## )/m; if (!re.test(page)) throw Error(p + " 沒有天賦章節"); writeFileSync(root + p, page.replace(re, (_, h) => h + sectionOf(b).text)); }
