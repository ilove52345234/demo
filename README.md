# demo

網站：https://ilove52345234.github.io/demo/

所有內容都是 Markdown。瀏覽器讀取 MD 後才渲染成頁面，改內容不用改程式。

| 位置 | 內容 |
|---|---|
| `content/guides/` | 職業攻略，手寫 |
| `content/wiki/` | 遊戲內建百科，由程式匯出，**不要手改** |
| `content/strength/` | 測試方法與全職業排名；`ranking.md` 由程式產生 |
| `templates/guide.md` | 攻略標準模板 |
| `templates/sim/` | 四項測試的填寫模板 |
| `sim/` | 模擬程式、各職業配置與逐場結果 |
| `content/contribute.md` | 投稿說明 |
| `site.json` | 網站名稱、repo、遊戲與圖示網址 |

## 新增攻略

複製 `templates/guide.md` 到 `content/guides/`，填好後推送到 `main`。GitHub Actions 會檢查格式與連結，通過才會部署。

## 本機預覽

需要 Node.js 20 以上與 Python 3，不用安裝套件。

```bash
npm run dev
```

打開 http://127.0.0.1:4180/ 。新增檔案或改檔頭後，重新執行一次。

## 遊戲改版後更新百科

需要遊戲 repo、`playwright-core` 與 Chromium。用 `PLAYWRIGHT_FROM`（裝有 `playwright-core` 的專案資料夾，結尾加 `/`）和 `CHROME_PATH` 指定位置。

```bash
npm run import-wiki -- /path/to/ro-survivors-github-page
```

匯入時會檢查有沒有漏掉文字。

## 強度測試

環境設定和匯入百科相同，另可用 `GAME_REPO` 指定遊戲 repo（預設是隔壁的 `ro-survivors-github-page`）。

```bash
npm run sim:optimize
npm run sim:check
npm run sim:measure
npm run sim:report
```

規則寫在 `content/strength/methods.md`。測試只在本機開遊戲，不會連到遊戲伺服器或送出成績。

## 來源

百科內容與圖示屬於 [RO Survivors](https://unknown-ai-game.github.io/ro-survivors-github-page/) 及其權利人，裝備、卡片、技能圖示與地圖直接引用遊戲網站；魔物頭像沒有固定網址，匯入時存成小圖放在 `content/wiki/images/`。`vendor/` 內為 marked（MIT）與 DOMPurify（MPL-2.0 或 Apache-2.0）。
