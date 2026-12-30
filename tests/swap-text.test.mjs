import test from "node:test"; import assert from "node:assert/strict";
import { settle, share, phrase, stageLines, rowsOf } from "../sim/swap-text.mjs";
const card = id => ({ 4144: "俄塞里斯", 4297: "玩具士兵", 4174: "惡魔波利", 4183: "流浪之狼", 1: "甲", 2: "乙" })[id];
const worn = { acc1: [4297, 4297], acc2: [4297, 4297], garment: [4183, 4183] };
test("換法寫成一句話，飾品合併、其他部位逐件寫", () => {
  assert.equal(phrase("", worn, card), "不用換");
  assert.equal(phrase("acc1:4144x1", worn, card), "把一個飾品的 1 張玩具士兵換成俄塞里斯");
  assert.equal(phrase("acc1:4144x2", worn, card), "把一個飾品的 2 張玩具士兵換成俄塞里斯");
  assert.equal(phrase("acc1:4144x2|acc2:4144x1", worn, card), "把兩個飾品共 3 張玩具士兵換成俄塞里斯（一個 2 張、一個 1 張）");
  assert.equal(phrase("acc1:4144x2|acc2:4144x2|garment:4174x2", worn, card), "把兩個飾品的 4 張玩具士兵全換成俄塞里斯，披風的 2 張流浪之狼換成惡魔波利");
  assert.equal(phrase("acc1:4144x2", { acc1: [1, 2] }, card), "把一個飾品的 2 張卡（甲、乙）換成俄塞里斯");
});
const S = (key, wins, n, dps, loss) => ({ key, wins, n, dps, loss });
const level = (mode, base, pick, closest) => ({ modes: [mode], tried: [S("", base, 50, 4e6, 0)], ...pick ? { pick: { ...S(...pick), exam: { wins: pick[5], n: 50 }, sure: pick[6] } } : {}, ...closest ? { closest: { ...S(...closest), exam: { wins: closest[5], n: 50 } } } : {} });
test("過不了噩夢時寫最接近的成績，再寫能過的難度", () => {
  const rows = rowsOf({ stage: "raid", levels: [level("raid3", 1, null, ["acc1:4144x2", 19, 50, 4e6, .2, 22]), level("raid1", 17, ["acc1:4144x1", 49, 50, 4e6, .1, 46, false])] }, worn, card);
  assert.equal(rows[0], "| 遠征噩夢 | 換三件仍不到 95%，不建議 | 2% → 41% | 20% |");
  assert.equal(rows[1], "| **遠征標準** | 把一個飾品的 1 張玩具士兵換成俄塞里斯 | 34% → **95%**（壓線） | 10% |");
});
test("裝備章節只寫一句；單人與遠征相同就合併，沒測完寫重測中", () => {
  const raid = { stage: "raid", levels: [level("raid3", 46, ["acc1:4144x1", 48, 50, 5e6, .07, 49, true])] }, solo = { stage: "solo", levels: [level("top", 40, ["acc1:4144x1", 48, 50, 5e6, .07, 49, true])] };
  assert.deepEqual(stageLines({ raid }, worn, card), ["- **打單人冰之洞窟：** 重測中。", "- **打遠征噩夢：** 把一個飾品的 1 張玩具士兵換成俄塞里斯即可。"]);
  assert.deepEqual(stageLines({ raid, solo }, worn, card), ["- **打單人冰之洞窟、遠征噩夢：** 把一個飾品的 1 張玩具士兵換成俄塞里斯即可。"]);
  const bad = { stage: "solo", levels: [level("top", 0, null, ["acc1:4144x2", 1, 50, 5e6, .2, 0])] };
  assert.equal(stageLines({ raid, solo: bad }, worn, card)[0], "- **打單人冰之洞窟：** 不建議。換三件仍只過 1/100。");
});
test("遠征的換法打單人也合格就共用；單人不用換或沒測到就分開寫", () => {
  const e = (key, wins, n = 50, exam) => ({ key, wins, n, loss: .1, exam }), r = (pick, tried) => ({ levels: [{ modes: ["top"], tried, pick: { ...pick, exam: { wins: 49, n: 50 }, sure: true } }] });
  const raid = r(e("acc1:9x2", 49), []), used = solo => share({ solo, raid }).solo.levels[0].pick.key;
  assert.equal(used(r(e("acc1:9x1", 49), [e("", 20), e("acc1:9x2", 48)])), "acc1:9x2");
  assert.equal(used(r(e("acc1:9x1", 49), [e("acc1:9x2", 47)])), "acc1:9x1"); assert.equal(used(r(e("acc1:9x1", 49), [e("acc1:9x2", 20, 20)])), "acc1:9x1");
  assert.equal(used(r(e("", 49), [e("acc1:9x2", 50)])), "");
});

// 加測調整配點、開局天賦
const talent = id => ({ "acolyte.1.lex_aeterna": "永恆之語", "acolyte.2.smite_dmg": "錘擊" })[id], stats = { str: 1, agi: 38, vit: 38, int: 89, dex: 71, luk: 43 };
const tuned = (l, point = "VIT 40、AGI 40") => ({ ...l, point, stats }), ok = ["acc1:4144x2", 49, 50, 5e6, -.05, 48, true], ng = (w, e) => ["acc1:4144x2", w, 50, 1e6, .2, e], open = { skill: "holy_light", before: { "acolyte.2.smite_dmg": 5 }, after: { "acolyte.2.smite_dmg": 2, "acolyte.1.lex_aeterna": 3 } };
const swap = { id: "x-y", stage: "raid", levels: [level("raid3", 3, null, ng(10, 11)), level("raid2", 4, ok)] };
test("加測合併：只換卡片過得了就不看加測；較難的難度靠配點過了就採用，並停在那裡", () => {
  assert.equal(settle({}), null); assert.equal(settle({ swap }).levels.length, 2); assert.equal(settle({ swap }).final, true);
  const got = settle({ swap, points: { levels: [tuned(level("raid3", 9, ok))] } }); assert.equal(got.levels.length, 1); assert.equal(got.levels[0].point, "VIT 40、AGI 40"); assert.equal(got.levels[0].base.wins, 3);
  const solo = { id: "x-y", levels: [level("top", 0, ok)] }; assert.equal(settle({ swap: solo, points: { levels: [tuned(level("top", 0, ok))] } }).levels[0].point, undefined);
});
test("開局天賦只在配點測完仍過不了時採用；都過不了才算測完未達標", () => {
  const swap = { id: "monk-holy-light", levels: [level("top", 0, null, ng(10, 11))] }, bad = { levels: [tuned(level("top", 0, null, ng(20, 21)))] }, worse = { levels: [tuned(level("top", 0, null, ng(1, 1)))] }, good = { opener: open, levels: [tuned(level("top", 0, ok))] };
  assert.equal(settle({ swap, opener: good }).levels[0].pick, undefined); assert.equal(settle({ swap, opener: good }).final, false);
  assert.equal(settle({ swap, points: bad }).levels[0].closest.wins, 20); assert.equal(settle({ swap, points: bad }).final, false); assert.equal(settle({ swap, points: worse }).levels[0].closest.wins, 10);
  assert.equal(settle({ swap, points: bad, opener: good }).levels[0].opener.skill, "holy_light"); assert.equal(settle({ swap, points: bad, opener: bad }).final, true);
  assert.equal(settle({ swap: { ...swap, id: "x-y" }, points: bad }).final, true);
});
test("換法寫出素質點到多少、天賦移哪幾點；過關率的「不換」是世界王配置", () => {
  const got = settle({ swap: { ...swap, id: "monk-holy-light" }, points: { levels: [tuned(level("raid3", 9, null, ng(20, 21)))] }, opener: { opener: open, levels: [tuned(level("raid3", 9, ok))] } }), text = "天賦把錘擊少點 3 點、改點永恆之語 3 點；素質改點 INT 89、DEX 71、LUK 43、AGI 38、VIT 38；把一個飾品的 2 張玩具士兵換成俄塞里斯";
  assert.deepEqual(rowsOf(got, worn, card, talent), [`| **遠征噩夢** | ${text} | 6% → **97%** | 0% |`]);
  assert.equal(stageLines({ raid: got }, worn, card, talent)[1], `- **打遠征噩夢：** ${text}即可。`);
  const fail = settle({ swap: { id: "x-y", levels: [level("top", 0, null, ng(10, 11))] }, points: { levels: [tuned(level("top", 0, null, ng(20, 21)))] } });
  assert.equal(rowsOf(fail, worn, card, talent)[0], "| 單人冰之洞窟 | 調整素質再換三件仍不到 95%，不建議 | 0% → 41% | 20% |"); assert.equal(stageLines({ solo: fail }, worn, card, talent)[0], "- **打單人冰之洞窟：** 不建議。調整素質再換三件仍只過 41/100。");
});
test("單人和遠征的配點或天賦不同，就不共用換法", () => {
  const e = (k, w) => ({ key: k, wins: w, n: 50, loss: .1 }), r = (pick, tried, point) => ({ levels: [{ modes: ["top"], tried, point, pick: { ...e(pick, 49), exam: { wins: 49, n: 50 } } }] }), used = (p, q) => share({ solo: r("acc1:9x1", [e("acc1:9x2", 50)], p), raid: r("acc1:9x2", [], q) }).solo.levels[0].pick.key;
  assert.equal(used("VIT 40", "VIT 40"), "acc1:9x2"); assert.equal(used("VIT 40", "VIT 60"), "acc1:9x1"); assert.equal(used(undefined, "VIT 60"), "acc1:9x1");
});
test("加測還沒做完的寫「加測中」，全部做完才寫不建議", () => {
  const swap = { id: "monk-holy-light", levels: [level("top", 0, null, ng(10, 11))] }, bad = { levels: [tuned(level("top", 0, null, ng(20, 21)))] }, row = q => rowsOf(settle(q), worn, card, talent)[0], line = q => stageLines({ solo: settle(q) }, worn, card, talent)[0];
  assert.equal(row({ swap }), "| 單人冰之洞窟 | 換三件仍不到 95%，加測中 | 0% → 21% | 20% |"); assert.equal(line({ swap }), "- **打單人冰之洞窟：** 換三件仍只過 21/100，加測中。");
  assert.match(row({ swap, points: bad }), /調整素質再換三件仍不到 95%，加測中/); assert.match(row({ swap, points: bad, opener: bad }), /不建議/); assert.match(line({ swap, points: bad, opener: bad }), /不建議。調整素質再換三件仍只過 41/);
});

test("兩批合計達 95% 就算過關，首批少一兩場也一樣；合計不到就不算", () => {
  const near = (wins, exam) => tuned(level("raid3", 9, null, ng(wins, exam)));
  const pass = settle({ swap, points: { levels: [near(47, 48)] } });
  assert.equal(pass.levels.length, 1); assert.equal(pass.levels[0].pick.wins, 47); assert.equal(pass.levels[0].pick.sure, false); assert.equal(pass.levels[0].point, "VIT 40、AGI 40");
  assert.equal(settle({ swap, points: { levels: [near(49, 45)] } }).levels.length, 2);
});

test("沒過關時列出三批裡最好的一套；加測沒輪到的難度寫加測中", () => {
  const two = { id: "monk-holy-light", levels: [level("raid1", 0, null, ng(10, 11)), level("raid0", 0, null, ng(12, 11))] }, bad = m => tuned(level(m, 0, null, ng(20, 21)));
  const got = settle({ swap: two, points: { levels: [bad("raid1")] }, opener: { opener: open, levels: [tuned(level("raid1", 0, null, ng(30, 31)))] } });
  assert.equal(got.levels[0].closest.wins, 30); assert.equal(got.levels[0].open, undefined); assert.match(rowsOf(got, worn, card, talent)[0], /微調天賦、素質再換三件仍不到 95%，不建議 \| 0% → 61%/);
  assert.equal(got.levels[1].open, true); assert.equal(got.final, false);
  assert.equal(settle({ swap: { ...two, id: "x-y" }, points: { levels: [bad("raid1"), bad("raid0")] } }).final, true);
});
