// 用法：npm run import-wiki -- <遊戲 repo 路徑>
// 重新產生 content/wiki/。這個資料夾由程式覆寫，請勿手改；攻略寫在 content/guides/。
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, posix, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { openGame } from "./open-game.mjs";
import { wikiToMarkdown } from "./wiki-to-md.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const site = JSON.parse(await readFile(root + "site.json", "utf8"));
const repo = process.argv[2] && resolve(process.argv[2]);
if (!repo) throw Error("請給遊戲 repo 的路徑");
const release = JSON.parse(await readFile(`${repo}/ro-survivors-frontend-2026-12-02/release.json`, "utf8").catch(() => "{}"));

const game = await openGame(repo, 'window.guideWiki=async()=>wikiLibrary((await import("../standalone-wiki-library.js")).createWikiLibrary);');
let data;
try { data = await game.page.evaluate(wikiToMarkdown, site.assetBase); } finally { await game.close(); }

const { pages, groups, faces, missingFaces } = data;
const groupOf = Object.fromEntries(groups.flatMap(([name, ids]) => ids.map(id => [id, name])));
const split = new Set(pages.filter(p => p.pane).map(p => p.section));
const fileOf = p => split.has(p.section) ? `${p.section}/${p.pane || "index"}.md` : `${p.section}.md`;
const at = new Map();
for (const p of pages) { p.file = fileOf(p); if (!p.pane) at.set(p.section, p.file); else at.set(`${p.section}#${p.pane}`, p.file); }
for (const p of pages) for (const key of p.keys) at.set(`${p.section}#${key}`, `${p.file}#${key.replace(/[^\w-]+/g, "-")}`);
const unresolved = new Set();
const order = Object.fromEntries(groups.flatMap(([, ids]) => ids).map((id, i) => [id, i]));

await rm(root + "content/wiki", { recursive: true, force: true });
await mkdir(root + "content/wiki/images", { recursive: true });
for (const { name, data } of faces) await writeFile(`${root}content/wiki/images/${name}.png`, Buffer.from(data.split(",")[1], "base64"));
for (const p of pages) {
  let md = p.md.replace(/\]\(wiki:([\w-]+)(?:#([^)]*))?\)/g, (_, section, target) => {
    const path = target && at.get(`${section}#${target}`) || at.get(section);
    if (!path || target && !at.has(`${section}#${target}`)) unresolved.add(`${section}#${target ?? ""}`);
    return path ? `](${posix.relative(posix.dirname(p.file), path.split("#")[0]) || posix.basename(p.file)}${path.includes("#") ? "#" + path.split("#")[1] : ""})` : "](#)";
  });
  md = md.replaceAll("](wikiface:", `](${"../".repeat(p.file.split("/").length - 1)}images/`).replace(/(\]\((?:\.\.\/)*images\/[\w-]+)\)/g, "$1.png)");
  if (split.has(p.section) && !p.pane) md += "\n\n## 分頁\n\n" + pages.filter(q => q.section === p.section && q.pane).map(q => `- [${q.name}](${q.pane}.md)`).join("\n");
  const head = { title: p.pane ? `${p.chapter}：${p.name}` : p.chapter, group: groupOf[p.section], order: order[p.section], summary: p.summary.replace(/\n/g, " "), ...(p.pane ? { parent: p.section, label: p.name } : {}), ...(p.cover ? { cover: site.assetBase + p.cover } : {}), ...(release.version ? { version: release.version } : {}) };
  const path = `${root}content/wiki/${p.file}`;
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, `---\n${Object.entries(head).map(([k, v]) => `${k}: ${v}`).join("\n")}\n---\n\n${md.replace(/\n{3,}/g, "\n\n").trim()}\n`);
}
const lost = pages.flatMap(p => p.lost.map(t => `${p.file}：${t}`));
console.log(`${pages.length} 頁，${pages.reduce((n, p) => n + p.md.length, 0)} 字；找不到目標的連結 ${unresolved.size}；遺漏文字 ${lost.length}；頭像 ${faces.length} 張，沒載入 ${missingFaces}`);
if (missingFaces) process.exitCode = 1;
if (unresolved.size) console.log([...unresolved].slice(0, 30).join("\n"));
if (lost.length) { console.log(lost.slice(0, 40).join("\n")); process.exitCode = 1; }
