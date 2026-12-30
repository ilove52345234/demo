// 瀏覽器與 Node 共用：讀 MD 檔頭、檢查攻略格式、把 MD 拆成可搜尋的條目
export function parsePage(source) {
  const match = source.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: source };
  const meta = {};
  for (const row of match[1].split("\n")) {
    const at = row.indexOf(":");
    if (at < 1 || row.startsWith("#")) continue;
    const value = row.slice(at + 1).trim();
    meta[row.slice(0, at).trim()] = /^\[.*\]$/.test(value) ? value.slice(1, -1).split(/[,，]/).map(v => v.trim()).filter(Boolean) : value.replace(/^"(.*)"$/, "$1");
  }
  return { meta, body: match[2] };
}

export const GUIDE_FIELDS = { title: "標題", job: "職業代號", build: "流派", summary: "一句話介紹", modes: "適合內容", skills: "五招", version: "遊戲版本", updated: "更新日期", author: "作者", status: "狀態" };
export const GUIDE_SECTIONS = ["強度分析", "技能實測排行", "木樁與世界王差距", "重點整理", "素質", "天賦", "技能與選卡", "裝備、卡片與寶石", "取得順序", "打法", "實測數據", "已知限制", "更新紀錄"];
export const GUIDE_STATUS = ["理論", "完成", "草稿", "過期", "棄用"];

export const withoutCode = body => body.replace(/^```[\s\S]*?^```/gm, "").replace(/<!--[\s\S]*?-->/g, "").replace(/`[^`\n]*`/g, code => code.replace(/[\[\]()]/g, " "));

// 攻略只寫最終職業：有二轉的一轉職業不列，忍者和神槍手沒有二轉所以保留；依一轉的順序排
export const finalJobs = jobs => jobs.filter(j => j.next).flatMap(first => first.next.length ? first.next.map(id => jobs.find(j => j.id === id)) : [first]);
// 排名頁「同職業兩篇比較」已依強度排好，取出攻略代號的順序
export const guideOrder = body => [...(body.split(/^## 同職業兩篇比較$/m)[1] ?? "").matchAll(/\]\(\.\.\/guides\/([^)]+)\.md\)/g)].map(m => m[1]);
// 攻略「強度分析」表裡四項實戰的全攻略名次：[[項目, 名次, 遠征難度]]
export const realRanks = body => [["世界王", /^\| 世界王皮里恩 \|/], ["副本王", /^\| 副本王皮里恩 \|/], ["單人最高難度", /^\| 單人最高難度/], ["單人遠征", /^\| 單人遠征/]].flatMap(([name, at]) => {
  const row = body.split("\n").find(l => at.test(l)), rank = row?.match(/第 (\d+) 名/); return rank ? [[name, +rank[1], row.match(/最高(簡單|標準|困難|噩夢)/)?.[1] ?? ""]] : []; });
export function checkGuide({ meta, body }, jobs) {
  const errors = [];
  for (const [key, name] of Object.entries(GUIDE_FIELDS)) if (!meta[key]?.length) errors.push(`檔頭缺少 ${key}（${name}）`);
  if (meta.job && !jobs.includes(meta.job)) errors.push(`job「${meta.job}」不是職業代號`);
  if (meta.status && !GUIDE_STATUS.includes(meta.status)) errors.push(`status 只能是 ${GUIDE_STATUS.join("、")}`);
  if (meta.updated && !/^\d{4}-\d{2}-\d{2}$/.test(meta.updated)) errors.push("updated 要寫成 2026-12-29 這種格式");
  for (const key of ["modes", "skills"]) if (meta[key] && !Array.isArray(meta[key])) errors.push(`${key} 要用方括號，例如 [單人, 世界王]`);
  const found = [...withoutCode(body).matchAll(/^## (.+)$/gm)].map(m => m[1].trim());
  const missing = GUIDE_SECTIONS.filter(name => !found.includes(name)), extra = found.filter(name => !GUIDE_SECTIONS.includes(name));
  if (missing.length) errors.push(`缺少章節：${missing.join("、")}`);
  if (extra.length) errors.push(`多出章節：${extra.join("、")}（請改用 ### 小標放進既有章節）`);
  if (!missing.length && !extra.length && found.join() !== GUIDE_SECTIONS.join()) errors.push("章節順序和模板不同，或有重複章節");
  return errors;
}

export const plainText = md => md.replace(/<a id="[^"]*"><\/a>/g, "").replace(/<br>/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/^> \[!\w+\]/gm, "").replace(/\\([\\*_`|<>[\]])/g, "$1").replace(/[*`#]|^>\s?/gm, "").replace(/\s+/g, " ").trim();
const cells = row => row.replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map(cell => cell.trim());

// 每個小節一筆、表格中有錨點的每一列也各一筆
export function searchRows(body) {
  const rows = []; let pending = "", current = { title: "", anchor: "", text: "" }, heading = 0;
  const push = () => { const text = plainText(current.text); if (current.title || text) rows.push({ ...current, text: text.slice(0, 220) }); };
  for (const row of withoutCode(body).split("\n")) {
    const id = row.match(/<a id="([^"]+)">/)?.[1];
    if (/^<a id="[^"]+"><\/a>(<a id="[^"]+"><\/a>)*$/.test(row)) { pending = id; continue; }
    const head = row.match(/^#{2,5} (.+)$/);
    if (head) { push(); current = { title: plainText(head[1]), anchor: pending || `h${heading}`, text: "" }; heading++; pending = ""; continue; }
    if (row.startsWith("|")) {
      if (/^\|[\s|:-]+\|$/.test(row)) continue;
      const list = cells(row).map(plainText).filter(Boolean);
      if (id) rows.push({ title: list[0] ?? "", anchor: id, text: list.slice(1).join(" · ").slice(0, 220) });
      else current.text += " " + list.join(" ");
      continue;
    }
    if (current.text.length < 600) current.text += " " + row;
  }
  push();
  return rows;
}

const fold = text => text.normalize("NFKC").toLowerCase();
export function search(rows, query, limit = 60) {
  const terms = fold(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const hits = [];
  for (const row of rows) {
    const title = fold(row.title), all = title + " " + fold(row.pageTitle) + " " + fold(row.text);
    if (!terms.every(term => all.includes(term))) continue;
    const score = (title === terms.join(" ") ? 8 : title.startsWith(terms[0]) ? 5 : terms.every(t => title.includes(t)) ? 4 : 0) + (row.page.startsWith("guides/") ? 2 : 0);
    hits.push({ row, score });
  }
  return hits.sort((a, b) => b.score - a.score || a.row.title.length - b.row.title.length).slice(0, limit).map(hit => hit.row);
}

// 百科每個條目的代表圖：表格列取第一張圖；小節取標題裡或緊接標題的那張
export function entryImages(body) {
  const found = {}; let ids = [], near = 0;
  for (const row of body.split("\n")) {
    const own = [...row.matchAll(/<a id="([^"]+)">/g)].map(m => m[1]), image = row.match(/!\[[^\]]*\]\(([^)\s]+)\)/)?.[1];
    if (row.startsWith("|")) { if (image) for (const id of own) found[id] = image; ids = []; continue; }
    if (own.length) { ids = own; near = 0; continue; }
    if (!row.trim() || !ids.length) continue;
    if (image) { for (const id of ids) found[id] = image; ids = []; }
    else if (++near > 1) ids = [];
  }
  return found;
}
