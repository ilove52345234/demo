// 從本機的遊戲 repo 開啟真正的遊戲，並在主程式後附加一小段程式；不改遊戲檔，也不連外部網路
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
const BUNDLE = "/build/main-B5fPZH1M.js";

export async function openGame(repo, hook) {
  const { chromium } = createRequire(process.env.PLAYWRIGHT_FROM ?? import.meta.url)("playwright-core");
  const server = spawn("python3", ["serve_local.py", "--no-browser", "--port", "0"], { cwd: repo });
  let browser, proxy;
  const close = async () => { await browser?.close(); proxy?.close(); server.kill(); };
  try {
    const origin = await new Promise((resolve, reject) => {
      let out = ""; const timer = setTimeout(() => reject(Error("本機伺服器逾時：" + out)), 20000);
      const read = b => { out += b; const m = out.match(/http:\/\/127\.0\.0\.1:\d+\//); if (m) { clearTimeout(timer); resolve(m[0]); } };
      server.stdout.on("data", read); server.stderr.on("data", read);
      server.once("exit", () => reject(Error("本機伺服器結束：" + out)));
    });
    const main = await readFile(`${repo}/ro-survivors-frontend-2026-12-02${BUNDLE}`, "utf8");
    proxy = createServer(async (req, res) => {
      try {
        const path = req.url.split("?")[0];
        if (path === BUNDLE) return res.writeHead(200, { "content-type": "text/javascript" }).end(main + "\n" + hook);
        if (path === "/cloud-save-config.json") return res.writeHead(200, { "content-type": "application/json" }).end("{}");
        const r = await fetch(origin + req.url.slice(1));
        res.writeHead(r.status, { "content-type": r.headers.get("content-type") ?? "application/octet-stream" }).end(Buffer.from(await r.arrayBuffer()));
      } catch { res.writeHead(502).end(); }
    });
    await new Promise(r => proxy.listen(0, "127.0.0.1", r));
    const url = `http://127.0.0.1:${proxy.address().port}/`;
    browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH, args: ["--enable-unsafe-swiftshader", "--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1"] });
    const page = await (await browser.newContext({ locale: "zh-TW", serviceWorkers: "block" })).newPage();
    await page.addInitScript(() => localStorage.setItem("ro-survivors:settings", JSON.stringify({ lang: "zh-TW", muted: true })));
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => !document.querySelector("#sp-play").disabled, null, { timeout: 120000 });
    return { page, url, close };
  } catch (e) { await close(); throw e; }
}
