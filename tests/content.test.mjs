import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { checkGuide, entryImages, GUIDE_SECTIONS, parsePage, search, searchRows } from "../lib/content.js";

const template = await readFile(new URL("../templates/guide.md", import.meta.url), "utf8");
const jobs = JSON.parse(await readFile(new URL("../content/jobs.json", import.meta.url))).map(j => j.id);

test("模板本身符合格式", () => assert.deepEqual(checkGuide(parsePage(template), jobs), []));
test("缺章節、改名與順序錯誤都會被擋下", () => {
  assert.match(checkGuide(parsePage(template.replace("## 天賦\n", "")), jobs).join(), /缺少章節：天賦/);
  assert.match(checkGuide(parsePage(template.replace("## 打法\n", "## 玩法\n")), jobs).join(), /多出章節：玩法/);
  const swapped = template.replace("## 素質\n", "## X\n").replace("## 天賦\n", "## 素質\n").replace("## X\n", "## 天賦\n");
  assert.match(checkGuide(parsePage(swapped), jobs).join(), /順序/);
});
test("檔頭錯誤會指出欄位", () => {
  assert.match(checkGuide(parsePage(template.replace(/^job: .*/m, "job: monkk")), jobs).join(), /不是職業代號/);
  assert.match(checkGuide(parsePage(template.replace(/^updated: .*/m, "updated: 昨天")), jobs).join(), /updated/);
  assert.match(checkGuide(parsePage(template.replace(/^author: .*\n/m, "")), jobs).join(), /author/);
});
test("章節清單沒有重複", () => assert.equal(new Set(GUIDE_SECTIONS).size, GUIDE_SECTIONS.length));
test("Windows 換行也能讀", () => assert.equal(parsePage("---\r\ntitle: A: B\r\ntags: [甲，乙]\r\n---\r\n內文").meta.title, "A: B"));
test("搜尋：表格列有自己的條目，名稱完全相同排第一", () => {
  const rows = searchRows('## 卡片\n\n| 圖示 | 名稱 | 效果 |\n| --- | --- | --- |\n| ![](x.png) | <a id="1"></a>**雪熊卡片** | +2 VIT |\n| | <a id="2"></a>**雪熊** | 魔物 |').map(r => ({ ...r, page: "wiki/x", pageTitle: "卡片" }));
  assert.deepEqual(search(rows, "雪熊").map(r => r.anchor), ["2", "1"]);
  assert.deepEqual(search(rows, "雪熊 vit").map(r => r.anchor), ["1"]);
  assert.deepEqual(search(rows, "  "), []);
});
test("條目圖片：表格列、標題與標題下一張圖都認得，沒有圖的不亂配", () => {
  const md = '<a id="a"></a>\n\n### ![](a.png) 甲\n\n<a id="b"></a>\n\n## 乙\n\n![](b.jpg)\n\n<a id="c"></a>\n\n## 丙\n\n文字\n\n![](x.png)\n\n| ![](d.png) | <a id="d"></a><a id="e"></a>**丁** |';
  assert.deepEqual(entryImages(md), { a: "a.png", b: "b.jpg", d: "d.png", e: "d.png" });
});
