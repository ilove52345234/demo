import { better, verdict, rank, summarize } from "../lib/strength.js";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { checkGuide, entryImages, finalJobs, guideOrder, GUIDE_SECTIONS, parsePage, realRanks, search, searchRows } from "../lib/content.js";

const template = await readFile(new URL("../templates/guide.md", import.meta.url), "utf8");
const allJobs = JSON.parse(await readFile(new URL("../content/jobs.json", import.meta.url)));
const jobs = finalJobs(allJobs).map(j => j.id);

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
test("強度排名：通過率 50% 才算通過，依規則排序，相同才並列", () => {
  const row = (mode, win, x = {}) => ({ mode, win, deaths: win ? 0 : 1, dps: 100, score: 10, time: 5, ...x });
  const a = summarize([row("raid3", true), row("raid3", false), row("raid2", true), row("top", true), row("world", true, { score: 9 }), { mode: "top", error: "x" }]);
  assert.equal(a.level, 3); assert.equal(a.top.n, 1); assert.equal(a.failed, 1);
  const b = summarize([row("raid3", false), row("raid2", true), row("top", false), row("world", true, { score: 12 })]);
  assert.equal(b.level, 2); assert.equal(summarize([row("raid0", false)]).level, -1);
  const r = rank([{ id: "a", ...a }, { id: "b", ...b }, { id: "c", ...b }]);
  assert.deepEqual(r.raid, { a: 1, b: 2, c: 2 }); assert.deepEqual(r.world, { b: 1, c: 1, a: 3 }); assert.equal(r.top.a, 1);
});

test("技能實測：攻擊方式依標籤分類，地面技能要分清楚腳下或指定位置", async () => {
  const { attackMode } = await import("../lib/skilltest.js");
  assert.equal(attackMode("volcano", { tags: ["ground", "area"] }), "腳下地面");
  assert.equal(attackMode("meteor_storm", { tags: ["ground", "area"] }), "指定地面");
  assert.equal(attackMode("call_spirits", { tags: ["orbit", "melee"] }), "環繞");
  assert.equal(attackMode("shield_boomerang", { tags: ["melee", "projectile", "pierce"] }), "貫穿投射");
  assert.equal(attackMode("magnum", { tags: ["aura", "area", "melee"] }), "自身周圍");
  assert.equal(attackMode("holy_cross", { tags: ["melee"], range: 130 }), "貼身");
  assert.equal(attackMode("grimtooth", { tags: ["melee"], range: 380 }), "中距離");
});

test("技能實測：綜合用幾何平均排序，標出被秒殺規則壓住的群體成績", async () => {
  const { rankSkills, bestTalents } = await import("../lib/skilltest.js");
  const l = rankSkills([{ skill: "a", one: [100], many: [100], open: 110 }, { skill: "b", one: [400], many: [400], open: 4000 }, { skill: "c", zero: true }, { skill: "d", error: "x" }]);
  assert.deepEqual(l.map(r => r.skill), ["b", "a", "c"]);
  assert.deepEqual(l.map(r => r.capped), [true, false, false]);
  assert.deepEqual(bestTalents({ x: [.4, 0], y: [.1, .1], z: [0, .01] }).map(t => t.id), ["x", "y"]);
});
test("實戰抽不到的技能不列入排行", async () => {
  const { rankSkills } = await import("../lib/skilltest.js");
  const list = rankSkills([{ skill: "a", one: [1], many: [1], open: 1, eligible: false }, { skill: "b", one: [1], many: [1], open: 1, eligible: true }]);
  assert.deepEqual(list.map(r => r.skill), ["b"]);
});
test("實戰與木樁的差距", async () => {
  const { compareBoss } = await import("../lib/skilltest.js"), run = boss => ({ boss, lives: 3, under: 30, stone: 6 });
  const lab = [{ skill: "a", one: [100], many: [1], eligible: true }, { skill: "b", one: [200], many: [1], eligible: true }, { skill: "c", zero: true }];
  const duel = [{ skill: "a", stand: 70, pure: [run(900)], real: [run(300)], stoned: [{ boss: 250, stone: 12 }] }, { skill: "b", stand: 260, pure: [run(120)], real: [run(100)] }];
  const list = compareBoss(lab, duel, { b: .4 });
  assert.deepEqual(list.map(r => r.skill), ["a", "b"]);
  assert.deepEqual([list[0].gap, list[0].rank, list[0].dummyRank, list[0].rate], [2, 1, 2, 1]); assert.equal(list[0].pure, 900); assert.deepEqual([list[0].stone, list[0].stoned], [12, 250]);
  assert.deepEqual([list[1].gap, list[1].rank, list[1].dummyRank, list[1].rate], [-.5, 2, 1, .4]);
});

test("同職業兩篇攻略：四項實戰贏得多的較強，平手看遠征", () => {
  const s = (level, wins, world, dungeon, top) => ({ level, raid: { wins, n: 10, deaths: 1, dps: 1 }, world: { score: world, dps: 1 }, dungeon: { score: dungeon, dps: 1 }, top: { wins: top, n: 10, deaths: 1, dps: 1 } });
  const a = s(3, 6, 100, 100, 5), b = s(2, 9, 200, 90, 4), c = s(2, 9, 200, 200, 5);
  assert.deepEqual([b, a].sort(better), [a, b]); // a 贏遠征、副本、最高難度
  assert.deepEqual([c, a].sort(better), [c, a]); // c 贏兩場世界王，最高難度平手
  assert.deepEqual([s(2, 9, 200, 100, 5), a].sort(better)[0], a); // 一比一時看遠征
});

test("判定：達到預測就維持，沒達到就修改，改滿兩次才會棄用", () => {
  const g = (level, score = 50000) => ({ level, raid: { wins: 6, n: 6, deaths: 1, dps: 1 }, world: { score, dps: 1 }, dungeon: { score, dps: 1 }, top: { wins: 4, n: 4, deaths: 0, dps: 1 } });
  assert.equal(verdict({ want: 2, now: g(3), rival: g(3), tried: 0 }), "維持");
  assert.equal(verdict({ want: 3, now: g(2), rival: g(3), tried: 1 }), "修改");
  assert.equal(verdict({ want: 3, now: g(2, 60000), rival: g(3), tried: 2 }), "維持"); // 改滿兩次但沒有四項全輸：保留，預測寫成沒達到
  assert.equal(verdict({ want: 3, now: g(2, 40000), rival: { ...g(3), top: { wins: 5, n: 5, deaths: 0, dps: 2 } }, tried: 2 }), "棄用");
  assert.equal(verdict({ want: 1, now: g(0, 60000), rival: g(3), tried: 2 }), "棄用"); // 連標準難度都過不了
  assert.equal(verdict({ want: 2, now: g(2), rival: g(3), tried: 0, contrast: true }), "修改");
});

test("攻略職業不含有二轉的一轉職業，忍者和神槍手保留", () => {
  assert.equal(jobs.length, 17); for (const id of ["swordsman", "mage", "archer", "acolyte", "thief", "merchant", "taekwon"]) assert.ok(!jobs.includes(id), id);
  assert.deepEqual(jobs.slice(0, 2), ["knight", "crusader"]); assert.ok(jobs.includes("ninja") && jobs.includes("gunslinger"));
  assert.match(checkGuide(parsePage(template.replace(/^job: .*/m, "job: swordsman")), jobs).join(), /不是職業代號/);
});

test("同職業攻略依排名頁的比較表排強度，並讀出四項實戰名次", async () => {
  const read = f => readFile(new URL("../content/" + f, import.meta.url), "utf8"), order = guideOrder(parsePage(await read("strength/ranking.md")).body);
  assert.equal(order.length, 34); assert.ok(order.indexOf("dancer-dissonance") < order.indexOf("dancer-arrow-vulcan"));
  const ranks = realRanks(parsePage(await read("guides/dancer-arrow-vulcan.md")).body);
  assert.deepEqual(ranks.map(r => r[0]), ["世界王", "副本王", "單人最高難度", "單人遠征"]); assert.ok(ranks.every(r => Number.isInteger(r[1])));
  assert.deepEqual(realRanks("還沒測"), []);
});

test("同職業比較：加測做完仍未達 95% 算輸，還沒測完的才不比", () => {
  const g = (score, top, over = {}) => ({ world: { score, dps: 1 }, dungeon: { score, dps: 1 }, level: 0, raid: { wins: score < 850 ? 10 : 9, n: 10, deaths: 1, dps: 1 }, top, over }), won = { wins: 99, n: 100, deaths: 1, dps: 1 };
  assert.ok(better(g(900, null, { top: true }), g(800, won)) > 0); // 二比二，平手看遠征
  const same = g(800, won); same.raid = { ...same.raid, wins: 9 }; assert.ok(better(g(900, null), same) < 0); // 沒測完就不比，兩場世界王贏
});

test("判定：標準難度過關率有一半，就不算連標準都過不了", () => {
  const g = (level, score) => ({ level, raid: null, world: { score, dps: 1 }, dungeon: { score, dps: 1 }, top: null });
  assert.equal(verdict({ want: 2, now: g(0, 60000), rival: g(3, 50000), tried: 3, standard: .92 }), "維持");
  assert.equal(verdict({ want: 2, now: g(-1, 60000), rival: g(-1, 50000), tried: 3, standard: .02 }), "棄用");
});
