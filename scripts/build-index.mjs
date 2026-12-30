// 掃描 content/ 的 MD，檢查攻略格式與連結，產生目錄與搜尋資料（兩個 json 不進版控）
import { readdir, readFile, writeFile } from "node:fs/promises";
import { posix } from "node:path";
import { fileURLToPath } from "node:url";
import { checkGuide, entryImages, finalJobs, guideOrder, parsePage, realRanks, searchRows, withoutCode } from "../lib/content.js";

const root = fileURLToPath(new URL("../content/", import.meta.url));
const jobs = finalJobs(JSON.parse(await readFile(root + "jobs.json", "utf8"))).map(job => job.id);
const files = (await readdir(root, { recursive: true })).filter(file => file.endsWith(".md")).sort();
const images = {}, all = new Set(await readdir(root, { recursive: true }));
const pages = [], rows = [], errors = [], anchors = new Map(), links = [];
const order = guideOrder(await readFile(root + "strength/ranking.md", "utf8"));
for (const file of files) {
  const page = parsePage(await readFile(root + file, "utf8")), id = file.replace(/(\/index)?\.md$/, "");
  if (!page.meta.title) errors.push(`${file}：檔頭缺少 title`);
  if (file.startsWith("guides/")) errors.push(...checkGuide(page, jobs).map(text => `${file}：${text}`));
  anchors.set(file, new Set([...page.body.matchAll(/<a id="([^"]+)">/g)].map(m => m[1])));
  for (const [, link] of withoutCode(page.body).matchAll(/(?<!!\[[^\]]*)\]\((?!https?:|mailto:)([^)\s]+)\)/g)) links.push([file, link]);
  if (/\\\]\([^)\s]+\)/.test(withoutCode(page.body))) errors.push(`${file}：有連結的方括號沒有成對`);
  if (/\]\(https?:\/\/(127\.|localhost)/.test(withoutCode(page.body))) errors.push(`${file}：連結指向本機網址`);
  for (const [, src] of withoutCode(page.body).matchAll(/!\[[^\]]*\]\((?!https?:)([^)\s]+)\)/g)) if (!all.has(posix.join(posix.dirname(file), src))) errors.push(`${file}：圖片不存在 ${src}`);
  for (const [anchor, src] of Object.entries(entryImages(page.body))) images[`${id}@${anchor}`] = /^https?:/.test(src) ? src : "content/" + posix.join(posix.dirname(file), src);
  pages.push({ id, file, ...page.meta, ...file.startsWith("guides/") ? { ranks: realRanks(page.body), order: order.indexOf(id.slice(7)) } : {} });
  rows.push(...searchRows(page.body).map(row => ({ page: id, ...row, title: row.title || page.meta.title })));
}
for (const [file, link] of links) {
  const [path, hash] = link.split("#"), target = path ? posix.join(posix.dirname(file), path) : file;
  if (!anchors.has(target)) errors.push(`${file}：連結的檔案不存在 ${link}`);
  else if (hash && !anchors.get(target).has(decodeURIComponent(hash))) errors.push(`${file}：連結的條目不存在 ${link}`);
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
await writeFile(root + "index.json", JSON.stringify(pages));
await writeFile(root + "images.json", JSON.stringify(images));
await writeFile(root + "search.json", JSON.stringify(rows));
console.log(`${pages.length} 頁、${rows.length} 筆搜尋條目、${links.length} 個連結，全部通過`);
