// 把第一輪技能實測寫成網站內容：node sim/skill-report.mjs
// 一、content/strength/skills.md 整頁重寫  二、每篇攻略 skills:start 到 skills:end 之間重寫
import { readdirSync, readFileSync, writeFileSync } from "node:fs"; import { fileURLToPath } from "node:url";
import { attackMode, bestTalents, rankSkills } from "../lib/skilltest.js"; import { JOBS } from "./jobs.mjs";
const root = fileURLToPath(new URL("../", import.meta.url)), read = p => readFileSync(root + p, "utf8"), file = readdirSync(root + "sim/results").filter(f => /^skills-.*\.jsonl$/.test(f)).sort((a, b) => a.localeCompare(b, "en", { numeric: true })).at(-1), version = file.slice(7, -6);
export const meta = JSON.parse(read(`sim/results/meta-${version}.json`)), rows = read("sim/results/" + file).split("\n").filter(Boolean).map(JSON.parse), latest = new Map(rows.map(r => [r.id + r.skill, r]));
export const jobs = Object.fromEntries(JSON.parse(read("content/jobs.json")).map(j => [j.id, j.name])), anchors = {}, weapons = {}, talents = {};
for (const f of readdirSync(root + "content/wiki/skills")) for (const [, id] of read("content/wiki/skills/" + f).matchAll(/<a id="([^"]+)"><\/a>/g)) (anchors[id.slice(f.length - 2)] ??= {})[f.slice(0, -3)] = `${f}#${id}`;
for (const [, ids, name] of read("content/wiki/equip/weapon.md").matchAll(/((?:<a id="\d+"><\/a>)+)\*\*([^*]+)\*\*/g)) for (const [, id] of ids.matchAll(/"(\d+)"/g)) weapons[id] = name;
for (const f of readdirSync(root + "content/wiki/talents")) for (const [, id] of read("content/wiki/talents/" + f).matchAll(/<a id="([^"]+)"><\/a>/g)) talents[id] = f;
const BASE = { knight: "swordsman", crusader: "swordsman", wizard: "mage", sage: "mage", hunter: "archer", bard: "archer", dancer: "archer", priest: "acolyte", monk: "acolyte", assassin: "thief", rogue: "thief", blacksmith: "merchant", alchemist: "merchant", star_gladiator: "taekwon", soul_linker: "taekwon" };
export const POWER = { melee: "近戰（STR）", ranged: "遠程（DEX）", magic: "魔法（INT）", hybrid: "混合" }, wan = x => x >= 1e6 ? Math.round(x / 1e4).toLocaleString("en-US") + " 萬" : x >= 1e4 ? (x / 1e4).toFixed(1) + " 萬" : String(Math.round(x));
export const skillLink = (job, id, up) => { const a = anchors[id]; const to = a && (a[job] ?? a[BASE[job]] ?? Object.values(a)[0]); return to ? `[${meta.skills[id].name}](${up}wiki/skills/${to})` : meta.skills[id].name; };
export const talentLink = (id, up) => { const t = meta.talents[id], key = id.replace(/^([a-z_]+)\.(\d)\./, "$1-$2-"), f = talents[key]; return f ? `[${t.name}](${up}wiki/talents/${f}#${key})` : t?.name ?? id; };
export const tableFor = (job, up) => { const list = rankSkills([...latest.values()].filter(r => r.id === job)), live = list.filter(r => r.one + r.many > 0), idle = list.filter(r => !(r.one + r.many > 0));
  return { live, text: `| 綜合 | 技能 | 單體 DPS | 群體 DPS | 不限血量群體 | 攻擊方式 | 吃的攻擊力 | 最佳武器 | 最有效的天賦（單體／群體） |\n|---:|---|---:|---:|---:|---|---|---|---|\n` + live.map((r, i) => `| ${i + 1} | ${skillLink(job, r.skill, up)} | ${wan(r.one)}（${r.rank.one}） | ${wan(r.many)}${r.capped ? "▲" : ""}（${r.rank.many}） | ${wan(r.open)}（${r.rank.open}） | ${attackMode(r.skill, meta.skills[r.skill])} | ${POWER[r.scaling]} | ${weapons[r.weapon] ? `[${weapons[r.weapon]}](${up}wiki/equip/weapon.md#${r.weapon})` : r.weapon} | ${bestTalents(r.gains).map(t => `${talentLink(t.id, up)} +${Math.round(t.a * 100)}%／+${Math.round(t.b * 100)}%`).join("<br>") || "—"} |`).join("\n") + (idle.length ? `\n\n不造成傷害、不列名次：${idle.map(r => skillLink(job, r.skill, up)).join("、")}。` : "") }; };
export const legend = `括號內是該項在職業內的名次；綜合依單體與群體的幾何平均排序。▲ 表示群體成績被測試場的規則壓低：每隻波利只有 125 萬 HP，一發打死後多出來的傷害不算。「不限血量群體」把波利的 HP 調到打不死，看得出真正的群體輸出，名次只供參考。武器只比有 T4 掉落來源的。`;
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const all = JOBS.map(j => [j, tableFor(j, "../")]).filter(([, t]) => t.live.length);
  const page = `---\ntitle: 技能實測排行\ngroup: 強度與測試\norder: 87\nsummary: 每個職業全部技能的官方測試場成績，選主力技能前先看這頁\nversion: ${version}\n---\n\n<!-- 這頁由 sim/skill-report.mjs 產生，請改程式或重跑測試，不要手改 -->\n\n每一招都照官方技能測試場的規則單獨測：300 秒、單體 1 隻與群體 40 隻各 3 次、15 張普通卡、寶箱道具 +10。條件見[模擬測試方法](methods.md#skill)。\n\n> [!NOTE]\n> 這裡只看單招輸出。波利不會動也不會攻擊，所以**貼身和地面技能會比實戰好看**，選主力時還要看攻擊方式。\n\n${legend}\n\n` + all.map(([j, t]) => `<a id="${j}"></a>\n\n## ${jobs[j]}\n\n${t.text}`).join("\n\n") + "\n";
  writeFileSync(root + "content/strength/skills.md", page); let n = 0;
  for (const f of readdirSync(root + "content/guides").filter(f => f.endsWith(".md"))) { const p = "content/guides/" + f, md = read(p), job = /^job: (\S+)/m.exec(md)?.[1], t = tableFor(job, "../"); if (!t.live.length) continue;
    const next = md.replace(/(<!-- skills:start -->)[\s\S]*?(<!-- skills:end -->)/, (_, a, b) => `${a}\n\n${t.text}\n\n${legend}\n\n${b}`); if (next !== md) { writeFileSync(root + p, next); n++; } }
  console.log(all.length, "個職業，更新", n, "篇攻略");
}
