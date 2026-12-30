// 在無頭瀏覽器中載入真正的遊戲，附加模擬介面；不修改遊戲檔，非本機請求一律中止
import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { homedir } from "node:os";
import { fileURLToPath } from "node:url";
const repo = (process.env.GAME_REPO ?? fileURLToPath(new URL("../../ro-survivors-github-page", import.meta.url))).replace(/\/?$/, "/");
const front = repo + "ro-survivors-frontend-2026-12-02/build/";
const { chromium } = createRequire(process.env.PLAYWRIGHT_FROM ?? homedir() + "/Projects/opengame/")("playwright-core");
const executablePath = process.env.CHROME_PATH ?? homedir() + "/Library/Caches/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-mac-arm64/chrome-headless-shell";

// 木樁測試共用同一個 3D 場景（SIM.scene3d），省下每場重建的時間；結果與重建時完全相同，由 sim/check.mjs 檢查
// 傷害統計掛在官方測試場計分的同一個位置，木樁與實戰的算法才會相同；只在 SIM.onHit 有設定時作用
const counted = main => { const from = 'if (game.isSkillTest) game.recordHit(enemy.hp, amount);'; if (main.split(from).length !== 2) throw Error("遊戲程式改版，請更新 onHit 的接點"); return main.replace(from, from + 'else window.SIM?.onHit?.(enemy, Math.max(0, Math.min(enemy.hp, amount)));'); };
const shared = main => { const from = 'this.world3d=new UE(this.map,document.getElementById("stage")),this.ambient'; if (main.split(from).length !== 2) throw Error("遊戲程式改版，請更新 SIM3D 的接點"); return main.replace(from, 'this.world3d=window.SIM?.scene3d?.(this.map,UE)??new UE(this.map,document.getElementById("stage")),this.ambient'); };

// 回傳 newPage()：同一個瀏覽器開多個獨立頁面，減少繪圖行程的負擔
export async function boot() {
  const server = spawn("python3", ["serve_local.py", "--no-browser", "--port", "0"], { cwd: repo });
  let browser, proxy;
  process.once("exit", () => server.kill()); for (const sig of ["SIGINT", "SIGTERM"]) process.once(sig, () => process.exit(1)); // 被中斷時也要關掉伺服器
  const close = async () => { await browser?.close(); proxy?.close(); server.kill(); };
  try {
    const origin = await new Promise((resolve, reject) => {
      let out = "";
      const timer = setTimeout(() => reject(Error("本機伺服器逾時 " + out)), 20000);
      const read = b => { out += b; const m = out.match(/http:\/\/127\.0\.0\.1:\d+\//); if (m) { clearTimeout(timer); resolve(m[0]); } };
      server.stdout.on("data", read); server.stderr.on("data", read);
      server.once("exit", () => reject(Error("本機伺服器結束 " + out.slice(0, 500))));
    });
    const main = await readFile(front + "main-B5fPZH1M.js", "utf8"), soul = await readFile(front + "soul_linker-JI7_ZzFw.js", "utf8");
    const seed = soul.match(/\blJ as (\w+)/)[1], sim = await readFile(new URL("sim.js", import.meta.url), "utf8");
    const hook = `
;window.G={BOSS_RATE:YE,POISON_BOSS:JE,Xo,Wl,jr,Jr,OI,II,_e,we,yg,Oc,st,io,Lh,Zt,It,Ae,Wt,za,ua,uI,Ao,ig,Sh,fw,ub,na,tx,LE,Vo,R5,skillJewels,$n,Ue,dk,ob,ao,Mv,Oa,awakenJobCap$,da,$o,ul,kh,aI,hl,Ia,K5,Rs,d,c4,ns,Is,Es,re,Ta,Cn,eW,Wo,oo,sw,Gk,requireSheets,Qs,characterSpriteLook,specializationLimit,glastAdvancement,
 SkillTestBattle,practiceStage,eligibleSkillCards,An,characterKit,Iw,Ju,awakened$,pt,VE,setYt:v=>{yt=v},J6,isAwakeningJob:typeof isAwakeningJob==="undefined"?null:isAwakeningJob,SKILL_TEST,BOSSES,bossOf,armWorldBossRun,disarmWorldBossRun,createWorldBossRun,
 choices:async()=>(await import("../standalone-skill-test.js")).practiceChoices,
 seed:async n=>(await import('./soul_linker-JI7_ZzFw.js')).${seed}(n),world:()=>W,setWorld:w=>{W=w},close:()=>cl(),stages:()=>typeof Xe!=="undefined"?Xe:null,
 start:async(c,diff,stage)=>{cl();Gt.hide();await Zi(c,undefined,diff,stage);await W.world3d.whenReady();Es.ticker.stop();return W;}};
${sim}`;
    // 本機快取代理：素材只讀一次，並換上附加了模擬介面的主程式（攔截請求會關掉瀏覽器快取，所以不用）
    const cache = new Map([["/build/main-B5fPZH1M.js", { status: 200, type: "text/javascript", body: Buffer.from(shared(counted(main)) + hook) }], ["/cloud-save-config.json", { status: 200, type: "application/json", body: Buffer.from("{}") }]]);
    proxy = createServer(async (req, res) => {
      try {
        const path = req.url.split("?")[0];
        if (!cache.has(path)) { const r = await fetch(origin + req.url.slice(1)); cache.set(path, { status: r.status, type: r.headers.get("content-type") ?? "application/octet-stream", body: Buffer.from(await r.arrayBuffer()) }); }
        const hit = cache.get(path);
        res.writeHead(hit.status, { "content-type": hit.type, "cache-control": "max-age=86400" }); res.end(hit.body);
      } catch { res.writeHead(502); res.end(); }
    });
    await new Promise(r => proxy.listen(0, "127.0.0.1", r));
    const url = `http://127.0.0.1:${proxy.address().port}/`;
    // 除了本機以外的網址一律解析失敗，模擬不會連到外面
    browser = await chromium.launch({ headless: true, executablePath, args: ["--enable-unsafe-swiftshader", "--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1"] });
    const newPage = async () => {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: "zh-TW", serviceWorkers: "block" });
    await context.addInitScript(() => localStorage.setItem("ro-survivors:settings", JSON.stringify({ lang: "zh-TW", muted: true, fxQuality: "off", damageNumbers: false, autoPause: false })));
    const page = await context.newPage(), errors = [];
    page.on("pageerror", e => errors.push(e.message.slice(0, 200)));
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await Promise.race([page.waitForEvent("pageerror", { timeout: 0 }).then(e => { throw Error("遊戲載入失敗：" + e.message); }, () => new Promise(() => {})), page.waitForFunction(() => window.G && !document.querySelector("#sp-play").disabled, null, { timeout: 45000 })]);
    return { page, errors, close: () => context.close() };
    };
    // 每場開新分頁但共用快取：存檔資料先清空，所以和全新瀏覽器結果相同，載入較快；由 survive.mjs 的試跑比對
    const lane = async () => { const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: "zh-TW", serviceWorkers: "block" });
      await context.addInitScript(() => { localStorage.clear(); sessionStorage.clear(); localStorage.setItem("ro-survivors:settings", JSON.stringify({ lang: "zh-TW", muted: true, fxQuality: "off", damageNumbers: false, autoPause: false })); });
      return { page: async () => { const page = await context.newPage(); await page.goto(url, { waitUntil: "domcontentloaded" }); await page.waitForFunction(() => window.G && !document.querySelector("#sp-play").disabled, null, { timeout: 120000 }); return page; }, close: () => context.close() }; };
    return { newPage, lane, close };
  } catch (e) { await close(); throw e; }
}
