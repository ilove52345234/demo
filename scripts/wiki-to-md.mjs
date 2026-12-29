// 在遊戲頁面內執行：把遊戲 wiki 的每一章轉成 Markdown。
// 連結先寫成 wiki:章節#條目，由 import-wiki.mjs 換成真正的檔案路徑。
export async function wikiToMarkdown(assetBase) {
  const { sections, groups } = await window.guideWiki();
  const tidy = text => text.replace(/\s+/g, " ").trim();
  const SKIP = "svg,script,style,input,output,select,option,.tabs,.wk-picker,.wk-filters,.wk-banner,.wk-count,.wk-chart,.wk-pipe-arrow,.wk-qbar,[data-wk-skip]";
  const BLOCK = "div,p,ul,ol,table,section,article,details,h2,h3,h4";
  const escape = text => text.replace(/([\\*_`|<>\[\]])/g, "\\$1");
  const isGone = node => node.matches?.(SKIP);
  const anchor = key => key.replace(/[^\w-]+/g, "-");
  let keys;
  const faces = new Map();

  const image = node => {
    const src = node.getAttribute("src") ?? "";
    if (src.startsWith("assets/")) return `![](${assetBase}${src})`;
    if (!src.startsWith("data:image/png")) return "";
    // 頭像由遊戲即時裁切，沒有固定網址，存成小圖檔
    if (!faces.has(src)) faces.set(src, node.closest(".wk-creature")?.dataset.wkKey.split(" ")[0] ?? `face-${faces.size}`);
    return `![](wikiface:${faces.get(src)})`;
  };
  const art = node => (node?.style.getPropertyValue("--art") ?? "").match(/assets\/stages\/[\w-]+\.jpg/)?.[0];
  // 頭像要先放進頁面，遊戲載入完才會換成真正的圖
  async function loadFaces() {
    const stage = document.createElement("div"); stage.style.cssText = "position:fixed;left:-9999px";
    for (const page of sections) if (["monsters", "pets", "plaza", "stages", "gear", "jewels", "start"].includes(page.id)) stage.insertAdjacentHTML("beforeend", page.render());
    document.body.append(stage);
    const waiting = () => [...stage.querySelectorAll('img[src^="data:image/svg"]')];
    for (let i = 0; i < 240 && waiting().length; i++) await new Promise(done => setTimeout(done, 250));
    const left = waiting().length; stage.remove(); return left;
  }
  const mark = (text, sign) => { const t = text.trim(); return !t ? "" : t.includes(sign) ? text : text.replace(t, () => sign + t + sign); };
  // 行內內容；區塊之間以 <br> 相接，才能放進表格
  function inline(node) {
    if (node.nodeType === 3) return escape(node.data.replace(/\s+/g, " "));
    if (node.nodeType !== 1 || isGone(node)) return "";
    if (node.tagName === "IMG") return image(node);
    if (node.tagName === "BR") return "<br>";
    if (node.matches("ul,ol")) return [...node.children].map(li => inline(li).trim()).filter(Boolean).join("<br>");
    let out = "";
    for (const child of node.childNodes) {
      let text = inline(child);
      if (!text.trim()) { out += text ? " " : ""; continue; }
      if (child.nodeType === 1 && child.matches("div,p,ul,.wk-star") && out.trim()) text = "<br>" + text.trim();
      else if (child.nodeType === 1 && child.matches("button,small,span,time,em,strong,b") && out && !/\s$|>$/.test(out)) text = " " + text;
      out += text;
    }
    if (node.matches("[data-wk-go]")) {
      const label = tidy(out); if (!label) return "";
      return `[${label}](wiki:${node.dataset.wkGo}${node.dataset.target ? "#" + node.dataset.target : ""})`;
    }
    if (node.matches("a[href]")) return `[${tidy(out)}](${node.href.replace(location.origin + "/", assetBase)})`;
    if (node.matches("b,strong")) return mark(out, "**");
    return out;
  }
  const line = node => node ? inline(node).replace(/[ \t]+/g, " ").replace(/(?:<br>\s*)+$/, "").replace(/^(?:\s*<br>)+/, "").trim() : "";
  const lines = nodes => [...nodes].map(line).filter(Boolean).join("<br>");
  const plain = node => line(node).replace(/^\*\*|\*\*$/g, "");
  const links = node => [...node?.querySelectorAll("[data-wk-go]") ?? []].map(line).join("、");
  // 條目的錨點：同一條目可能有多個 key
  function anchors(node) {
    const list = (node.dataset?.wkKey ?? "").split(" ").filter(Boolean);
    return list.map(key => { keys.push(key); return `<a id="${anchor(key)}"></a>`; }).join("");
  }
  const table = (head, rows) => {
    const used = head.map((_, i) => rows.some(row => row[i])); // 整欄空白就不列
    const row = cells => "| " + cells.filter((_, i) => used[i]).join(" | ") + " |";
    return [row(head), row(head.map(() => "---")), ...rows.map(row)].join("\n");
  };
  const rest = (node, taken) => { const copy = node.cloneNode(true); copy.querySelectorAll(taken).forEach(n => n.remove()); return copy; };

  // 連續的同類條目合成一張表
  const ENTRY = [
    [".wk-gear", ["圖示", "名稱", "效果", "取得"], n => [line(n.querySelector("img")), anchors(n) + line(n.querySelector("b")), lines(n.querySelectorAll(".wk-star,.wk-nostar,.card-set")), line(n.querySelector("ul")) || lines(rest(n, "img,b,.wk-star,.wk-nostar,.card-set,ul").children)]],
    [".wk-creature", ["頭像", "魔物", "類型", "屬性", "弱點", "出沒地點", "掉落", "打法"], n => {
      const small = [...n.querySelectorAll(".wk-creature-head small")].map(line);
      const kind = { normal: "普怪", mini: "小頭目", mvp: "MVP" }[n.dataset.kind] ?? "";
      return [line(n.querySelector(".wk-creature-head img")), anchors(n) + line(n.querySelector("b")), kind, small.filter(t => !t.startsWith("弱點")).join("<br>"), small.filter(t => t.startsWith("弱點")).join("").replace(/^弱點 · /, ""),
        [...n.querySelectorAll(".wk-location,.wk-links:not(.wk-drops):not(:has(.wk-location))")].map(line).join("<br>"), links(n.querySelector(".wk-drops")) || line(n.querySelector(".wk-drops")), lines(n.querySelectorAll("p"))];
    }],
    [".wk-talent", ["圖示", "天賦", "位置", "條件", "效果"], n => [line(n.querySelector("img")), anchors(n) + line(n.querySelector("b")), line(n.querySelector("small:not(.wk-requires)")), line(n.querySelector(".wk-requires")), lines(n.querySelectorAll(":scope > div > div"))]],
    [".wk-pet", ["圖示", "寵物", "取得", "加成"], n => [line(n.querySelector(".wk-pet-face img")) || line(n.querySelector("img.wk-egg")), anchors(n) + line(n.querySelector("b")), line(rest(n.querySelector(".wk-pet-how"), "img")), lines([...n.children].filter(c => c.matches("small:not(.wk-pet-how)")))]],
    [".wk-npc", ["圖示", "NPC", "服務"], n => [line(n.querySelector(".wk-npc-face img")), anchors(n) + line(n.querySelector("b")), lines(n.querySelectorAll("small"))]],
    [".wk-ach", ["項目", "條件", "點數"], n => [anchors(n) + line(n.querySelector("b")), lines(n.querySelectorAll("small")), line(n.querySelector("strong"))]],
    [".wk-spawn", ["時間", "頭目", "備註"], n => [line(n.querySelector("time") ?? n.querySelector("b")), lines(n.querySelectorAll("button")), lines(n.querySelectorAll("small"))]],
  ];

  function blocks(node, level) {
    const out = [], heading = (text, n = level) => "#".repeat(Math.min(n, 5)) + " " + text;
    const children = [...node.childNodes];
    for (let i = 0; i < children.length; i++) {
      const child = children[i];
      if (child.nodeType === 3) { if (child.data.trim()) out.push(escape(tidy(child.data))); continue; }
      if (child.nodeType !== 1 || isGone(child)) continue;
      const entry = ENTRY.find(([selector]) => child.matches(selector));
      if (entry) {
        const rows = [entry[2](child)];
        for (; i + 1 < children.length; i++) {
          const next = children[i + 1];
          if (next.nodeType === 3 && !next.data.trim()) continue;
          if (next.nodeType !== 1 || !next.matches(entry[0])) break;
          rows.push(entry[2](next));
        }
        out.push(table(entry[1], rows)); continue;
      }
      if (child.matches(".wk-box,.wk-job-box")) {
        const title = child.querySelector(":scope > .box-title");
        if (title) out.push(anchors(child) + (child.dataset.wkKey ? "\n" : "") + heading(plain(title)));
        out.push(...blocks(title ? rest2(child, title) : child, level + 1)); continue;
      }
      if (child.matches("details")) { out.push(heading(plain(child.querySelector("summary")))); out.push(...blocks(rest2(child, child.querySelector("summary")), level + 1)); continue; }
      if (child.matches(".wk-skill,.wk-map,.wk-deity-sk")) { out.push(...card(child, level)); continue; }
      if (child.matches(".wk-steps")) { out.push([...child.children].map((s, n) => `${n + 1}. ${line(rest(s, ".wk-step-n")).replace("<br>", "")}`).join("\n")); continue; }
      if (child.matches(".wk-links")) { const text = [...child.children].filter(c => !isGone(c)).map(line).filter(Boolean).join(" · "); if (text) out.push(text); continue; }
      if (child.matches(".wk-chips")) { out.push(table(["項目", "內容"], [...child.children].map(c => [line(c.querySelector("small")), line(c.querySelector("b"))]))); continue; }
      if (child.matches(".wk-tip")) { out.push("> [!NOTE]\n> " + line(child)); continue; }
      if (child.matches("ul,ol")) { out.push([...child.children].map(li => anchors(li) + "- " + line(li)).join("\n")); continue; }
      const grid = child.querySelector("table"); if (child.matches("table") || child.matches(".wk-table-wrap")) { out.push(grid2(grid ?? child)); continue; }
      if (child.matches("h2,h3,h4")) { out.push(heading(plain(child))); continue; }
      if (child.matches("div,section,article") && [...child.children].some(c => c.matches(BLOCK) && !isGone(c))) {
        if (child.dataset.wkKey) out.push(anchors(child));
        out.push(...blocks(child, level)); continue;
      }
      const text = line(child);
      if (text) out.push(anchors(child) + text);
    }
    return out.filter(Boolean);
  }
  function rest2(node, removed) { const copy = node.cloneNode(true); copy.children[[...node.children].indexOf(removed)].remove(); return copy; }
  function grid2(node) {
    const head = [...node.querySelectorAll("thead th")].map(line);
    const rows = [...node.querySelectorAll("tbody tr")].map(tr => [...tr.children].map((td, i) => (i ? "" : anchors(tr)) + line(td)));
    const width = Math.max(head.length, ...rows.map(r => r.length));
    const row = cells => "| " + Array.from({ length: width }, (_, i) => cells[i] ?? "").join(" | ") + " |";
    return [row(head), row(Array(width).fill("---")), ...rows.map(row)].join("\n");
  }
  function card(node, level) {
    const head = "#".repeat(level) + " ", id = anchors(node), out = [];
    if (node.matches(".wk-map")) {
      const cover = node.querySelector(".wk-map-cover");
      out.push(id, head + plain(cover.querySelector("b")), art(cover) ? `![${plain(cover.querySelector("b"))}](${assetBase}${art(cover)})` : "", lines(cover.querySelectorAll("span,small")));
      return [...out, ...blocks(node.querySelector(".wk-map-body"), level + 1)];
    }
    const title = node.querySelector(".wk-skill-head,.wk-deity-hd"), img = title.querySelector("img");
    out.push(id, head + (img ? line(img) + " " : "") + plain(title.querySelector("b")));
    const info = [line(title.querySelector("small")), [...node.querySelectorAll(".wk-tag")].map(t => "`" + tidy(t.textContent) + "`").join(" ")].filter(Boolean).join(" · ");
    if (info) out.push(info);
    return [...out, ...blocks(rest(node, ".wk-skill-head,.wk-deity-hd,.wk-tags"), level + 1)].filter(Boolean);
  }

  // 原文每一段文字都該出現在 MD；回傳找不到的
  const flat = text => text.replace(/!?\[|\]\([^)]*\)|<[^>]+>|[\s\\*`|>#·、~_\-]|\]|\[/g, "");
  function missing(holder, md) {
    const lost = [], all = flat(md), walk = document.createTreeWalker(holder, NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode());) if (!n.parentElement.closest(SKIP)) { const t = flat(n.data).replace(/^弱點/, ""); if (t && !/^[→＋+=×÷›\d]+$/.test(t) && !all.includes(t)) lost.push(n.data.trim().slice(0, 60)); }
    return lost;
  }

  const missingFaces = await loadFaces();
  const result = [];
  const finish = (page, pane, name, holder, extra = []) => {
    keys = [];
    const md = [...blocks(holder, 2), ...extra].join("\n\n");
    result.push({ section: page.id, pane, name, chapter: page.name(), summary: page.sub(), md, keys, cover: cover(), lost: missing(holder, md) });
  };
  let current; const cover = () => art(current?.querySelector(".wk-banner"));
  const label = tab => { const copy = tab.cloneNode(true); if (copy.children.length && copy.firstChild.nodeType === 3) copy.querySelectorAll("small").forEach(n => n.remove()); return tidy(copy.textContent); };
  for (const page of sections) {
    if (page.id === "home") continue;
    const holder = document.createElement("div");
    const render = () => { holder.innerHTML = page.render(); page.bind?.(holder); };
    render(); current = holder.cloneNode(true);
    // 職業起點的說明不屬於任何條目；試算器只有假輸入，不搬
    const clean = () => holder.querySelectorAll(".wk-calc,.wk-two,.wk-hit").forEach(n => { if (n.querySelector("input,select")) n.remove(); });
    const tabs = [...holder.querySelectorAll("[data-pane-tab]")].map(tab => [tab.dataset.paneTab, label(tab)]);
    if (tabs.length) {
      const intro = holder.cloneNode(true); intro.querySelectorAll("[data-pane],.wk-pane").forEach(n => n.remove());
      finish(page, "", page.name(), intro);
      const slider = holder.querySelector("#wk-deity-rank");
      for (const [key, name] of tabs) {
        if (page.prepare) { page.prepare(key); render(); }
        const pane = () => holder.querySelector(`[data-pane="${CSS.escape(key)}"]`);
        if (slider) { // 神祇：拉桿一次只顯示一級，全部收齊後逐級列出變化
          const ranks = [];
          for (let r = +slider.min; r <= +slider.max; r++) { slider.value = r; slider.dispatchEvent(new Event("input")); ranks.push([...pane().querySelectorAll("ul[data-dsk]")].map(ul => [...ul.children].map(line))); }
          slider.value = slider.min; slider.dispatchEvent(new Event("input"));
          const box = pane().cloneNode(true);
          box.querySelectorAll("ul[data-dsk]").forEach((ul, i) => { for (let r = 1; r < ranks.length; r++) { const more = ranks[r][i].filter(t => !ranks[r - 1][i].includes(t)); if (more.length) { const p = document.createElement("p"); p.dataset.md = `**神祇等級 ${r + 1}**：${more.join("；")}`; p.textContent = "§"; ul.parentElement.append(p); } } });
          const texts = [...box.querySelectorAll("p[data-md]")].map(p => p.dataset.md); keys = [];
          let at = 0; const md = blocks(box, 2).map(t => t === "§" ? texts[at++] : t).join("\n\n");
          box.querySelectorAll("p[data-md]").forEach(p => p.remove());
          result.push({ section: page.id, pane: key, name, chapter: page.name(), summary: page.sub(), md, keys, cover: cover(), lost: missing(box, md) });
        } else finish(page, key, name, pane().cloneNode(true));
      }
      continue;
    }
    // 曲線圖：逐一打開分頁，改用數值表呈現
    const extra = [];
    for (const tab of holder.querySelectorAll("[data-curve]")) {
      tab.click();
      const box = tab.closest(".wk-box"), range = box.querySelector("input[type=range]"), step = +range.max <= 10 ? 1 : 25, rows = [];
      for (let at = +range.min; at <= +range.max; at += step) { range.value = at; range.dispatchEvent(new Event("input")); rows.push([String(at), tidy(box.querySelector("#wk-curve-read").innerHTML.replace(/<[^>]+>/g, " "))]); }
      extra.push(`### ${escape(tidy(tab.textContent))}`, ...blocks(box.querySelector("#wk-curve-note"), 4), table(["數值", "結果"], rows));
    }
    holder.querySelectorAll("[data-curve]").forEach(n => n.closest(".wk-box")?.querySelectorAll("[data-curve],#wk-curve-note,#wk-curve-read,label").forEach(x => x.remove()));
    clean();
    const wrap = holder.cloneNode(true);
    finish(page, "", page.name(), wrap);
    if (extra.length) { const last = result.at(-1); last.md = last.md.replace(/(## 互動曲線)/, () => "## 互動曲線\n\n" + extra.join("\n\n")); if (!last.md.includes("## 互動曲線")) last.md += "\n\n" + extra.join("\n\n"); }
  }
  return { pages: result, groups, missingFaces, faces: [...faces].map(([data, name]) => ({ name, data })) };
}
