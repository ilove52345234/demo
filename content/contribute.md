---
title: 投稿與模板
summary: 攻略都是 Markdown 檔，複製模板填好就能發布。
---

## 新增一篇攻略

1. 複製 [標準模板](https://github.com/ilove52345234/demo/blob/main/templates/guide.md)。
2. 在 `content/guides/` 新增檔案，檔名用英文，例如 `knight-pierce.md`。
3. 填好檔頭和十三個章節。
4. 「強度分析」照[模擬測試方法](strength/methods.md)填，沒測的寫「未測」。
5. 送出 PR。檢查通過並合併後，網站會自動更新，首頁和職業專區也會自動出現這篇。

## 檔頭欄位

| 欄位 | 填什麼 |
|---|---|
| `title` | 標題，建議「職業：主力技能（流派）」 |
| `job` | 職業代號，見下表 |
| `build` | 流派簡稱 |
| `summary` | 一句話介紹 |
| `modes` | 適合的內容，用方括號 |
| `skills` | 五招，用方括號 |
| `cover` | 選填，頁首背景圖網址，可用百科關卡頁的地圖圖片 |
| `version` | 寫作時的遊戲版本。版本落後時，頁面會自動提醒讀者 |
| `updated` | 更新日期，例如 `2026-12-29` |
| `author` | 作者 |
| `status` | `草稿`（還沒寫完）、`理論`（寫完、還沒測）、`完成`（測過並維持）、`過期` 或 `棄用` |

## 職業代號

| 一轉 | 二轉 |
|---|---|
| 劍士 `swordsman` | 騎士 `knight`、十字軍 `crusader` |
| 魔法師 `mage` | 巫師 `wizard`、賢者 `sage` |
| 弓箭手 `archer` | 獵人 `hunter`、吟遊詩人 `bard`、舞孃 `dancer` |
| 服事 `acolyte` | 祭司 `priest`、武僧 `monk` |
| 盜賊 `thief` | 刺客 `assassin`、流氓 `rogue` |
| 商人 `merchant` | 鐵匠 `blacksmith`、鍊金術師 `alchemist` |
| 跆拳少年 `taekwon` | 拳聖 `star_gladiator`、悟靈士 `soul_linker` |
| 忍者 `ninja` | 沒有二轉 |
| 神槍手 `gunslinger` | 沒有二轉 |

## 連到百科

用相對路徑，井字號後面是條目代號：

```markdown
[雪熊卡片](../wiki/cards/armor.md#4216)
[彈指神通](../wiki/skills/monk.md#monk-finger_offensive)
```

**連到裝備、卡片、技能、天賦、魔物或關卡時，圖示會自動出現**，不用自己貼圖。需要另外放圖時，用一般寫法 `![說明](圖片網址)`。

代號在百科 MD 檔的 `<a id="…">` 裡。連結的檔案或條目不存在時，檢查會失敗並指出是哪一個。

## 提示框

```markdown
> [!WARNING]
> 要提醒讀者的事。
```

可用 `NOTE`（說明）、`TIP`（建議）、`IMPORTANT`（重點）、`WARNING`（注意）。

## 不要手改百科

`content/wiki/` 由程式從遊戲匯出，下次匯入會整個覆寫。百科內容有錯，請到遊戲的 repo 回報。
