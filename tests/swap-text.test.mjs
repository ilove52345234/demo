import test from "node:test"; import assert from "node:assert/strict";
import { share, phrase, stageLines, rowsOf } from "../sim/swap-text.mjs";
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
