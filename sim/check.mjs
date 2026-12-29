// 檢查模擬是否可信：重播一致、共用場景不影響結果、設定檔裡的配置都合法
import { readdirSync, readFileSync } from "node:fs"; import { fileURLToPath } from "node:url"; import { boot } from "./boot.mjs";
setTimeout(() => { console.log("逾時"); process.exit(2); }, 90000).unref();
const dir = fileURLToPath(new URL("builds/", import.meta.url)), builds = readdirSync(dir).filter(f => f.endsWith(".json")).map(f => JSON.parse(readFileSync(dir + f, "utf8")));
const app = await boot(), s = await app.newPage(); let bad = 0; const ok = (name, yes) => { if (!yes) { bad++; console.log("失敗", name); } };
for (const b of builds) {
  ok(b.id + " 天賦合法", await s.page.evaluate(b => SIM.isLegal(b), b));
  const r = await s.page.evaluate(async b => { const run = async (share, count) => { SIM.share = share; const r = await SIM.practice(b, { count, picks: b.picks, secs: 30, extra: b.skills.slice(1), starts: true }); return [r.total, r.kills, JSON.stringify(r.by)].join(); }; return [await run(false, 1), await run(true, 1), await run(true, 1), await run(false, 40), await run(true, 40)]; }, b);
  ok(b.id + " 單體結果一致", r[0] === r[1] && r[1] === r[2]); ok(b.id + " 群體結果一致", r[3] === r[4]);
}
ok("頁面錯誤 " + s.errors.slice(0, 2), !s.errors.length); console.log(`${builds.length} 套配置，${bad ? bad + " 項失敗" : "全部通過"}`); await app.close(); process.exit(bad ? 1 : 0);
