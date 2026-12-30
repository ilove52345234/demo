import { marked } from "../vendor/marked.js";
import DOMPurify from "../vendor/purify.js";
import { finalJobs, parsePage, search } from "../lib/content.js";

const $ = id => document.getElementById(id);
const load = async path => { const r = await fetch(path, { cache: "no-cache" }); if (!r.ok) throw Error(`${path}：${r.status}`); return r; };
const el = (tag, props = {}, ...children) => { const node = Object.assign(document.createElement(tag), props); node.append(...children.filter(c => c != null)); return node; };
const [site, jobs, pages] = await Promise.all(["site.json", "content/jobs.json", "content/index.json"].map(p => load(p).then(r => r.json())));
const byId = new Map(pages.map(p => [p.id, p])), byFile = new Map(pages.map(p => [p.file, p])), job = new Map(jobs.map(j => [j.id, j]));
const guides = pages.filter(p => p.id.startsWith("guides/")), wiki = pages.filter(p => p.id.startsWith("wiki/")), chapters = wiki.filter(p => !p.parent).sort((a, b) => a.order - b.order);
const lab = pages.filter(p => p.id.startsWith("strength/")).sort((a, b) => a.order - b.order);
const groups = [...new Set(chapters.map(p => p.group))];
const main = $("main"), nav = $("nav"), toc = $("toc");
const route = (id, anchor) => "#/" + id + (anchor ? "@" + encodeURIComponent(anchor) : "");
const icon = name => el("img", { src: `${site.assetBase}assets/icons/${name}.png`, alt: "", width: 32, height: 32, loading: "lazy" });
$("play").href = site.game;

// 大分類可以收合，記住讀者上次的選擇；瀏覽器不給存就每次用預設值
const FOLD = "demo.fold", folds = (() => { try { return JSON.parse(localStorage.getItem(FOLD)) ?? {}; } catch { return {}; } })();
function foldable(key, open, title, ...body) {
  const head = el("summary", {}, el("h2", { textContent: title })), box = el("details", { open: folds[key] ?? open }, head, ...body);
  head.addEventListener("click", () => { folds[key] = !box.open; try { localStorage.setItem(FOLD, JSON.stringify(folds)); } catch { /* 無痕模式可能不能存 */ } });
  return box;
}

function buildNav() {
  const item = ([text, href, n]) => el("li", {}, el("a", { href }, text, n == null ? null : el("small", { textContent: `${n} 篇` })));
  const section = (title, ...items) => foldable("nav:" + title, title === "強度與測試", title, el("ul", {}, ...items));
  // 攻略專區裡再分一層「職業」，所有職業都收在裡面
  const jobMenu = foldable("nav:攻略專區/職業", false, "職業", el("ul", {}, ...finalJobs(jobs).map(j => item([j.name, "#/jobs/" + j.id, guides.filter(g => g.job === j.id).length])))); jobMenu.className = "sub";
  nav.append(section("強度與測試", ...lab.map(p => item([p.title, route(p.id)]))), section("攻略專區", item(["全部攻略", "#/jobs"]), el("li", {}, jobMenu), item(["投稿與模板", "#/contribute"])), ...groups.map(g => section(g, ...chapters.filter(p => p.group === g).map(p => item([p.title, route(p.id)])))));
}

// 同職業的攻略由強到弱；還沒測的排最後
const guidesOf = id => guides.filter(g => g.job === id).sort((a, b) => (a.order < 0) - (b.order < 0) || a.order - b.order);
const jobLink = id => "#/jobs/" + id, playable = finalJobs(jobs);
function jobGrid() {
  return el("div", { className: "tree" }, ...playable.map(j => { const n = guidesOf(j.id).length;
    return el("a", { className: "job", href: jobLink(j.id) }, icon(j.icon), el("b", { textContent: j.name }), el("small", { textContent: n ? `${n} 篇攻略` : "尚無攻略" })); }));
}
const guideCard = (g, i) => el("a", { className: "guide", href: route(g.id) }, el("span", { className: "place" + (g.order < 0 ? " none" : ""), textContent: g.order < 0 ? "未測" : i + 1, title: g.order < 0 ? "還沒有強度成績" : `職業內強度第 ${i + 1}` }),
  el("div", {}, el("b", { textContent: g.title }), g.status === "完成" ? null : el("em", { textContent: g.status }), el("p", { textContent: g.summary }), g.ranks.length ? el("div", { className: "ranks" }, ...g.ranks.map(([name, rank, level]) => el("span", {}, `${name}${level ? `（${level}）` : ""} `, el("b", { textContent: `第 ${rank} 名` })))) : null));
const guideList = id => { const own = guidesOf(id); return own.length ? own.map(guideCard) : [el("p", {}, "還沒有攻略。先看", el("a", { href: route("wiki/jobs/" + id), textContent: "百科的職業介紹" }), "，或", el("a", { href: "#/contribute", textContent: "投稿一篇" }), "。")]; };
const jobBlocks = () => el("div", { className: "blocks" }, ...playable.map(j => el("section", {}, el("h3", {}, icon(j.icon), el("a", { href: jobLink(j.id), textContent: j.name }), el("small", { textContent: `${guidesOf(j.id).length} 篇` })), ...guideList(j.id))));
const ORDER_NOTE = "同職業依強度由高到低排：比兩場世界王、單人最高難度和單人遠征，贏的項目多就排前面，平手看遠征。名次是全部攻略一起排的，屬於電腦模擬結果。";
const windowBox = (title, ...body) => Object.assign(foldable("home:" + title, true, title, el("div", { className: "pane" }, ...body)), { className: "win" });

function showHome() {
  main.replaceChildren(el("div", { className: "banner" }, el("h1", { textContent: site.title }), el("p", { className: "lead", textContent: `${guides.length} 篇職業攻略，加上從遊戲 ${wiki[0].version} 版匯出的完整百科。` }), el("img", { src: "content/wiki/images/marin.png", alt: "" })),
    windowBox("強度與測試", el("ul", { className: "lab" }, ...lab.map(p => el("li", {}, el("a", { href: route(p.id), textContent: p.title }), el("small", { textContent: p.summary }))))),
    windowBox("選擇職業", jobGrid()), windowBox("各職業攻略", jobBlocks()),
    windowBox("遊戲百科", el("div", { className: "chapters" }, ...groups.map(g => el("div", {}, el("h3", { textContent: g }), el("ul", {}, ...chapters.filter(p => p.group === g).map(p => el("li", {}, el("a", { href: route(p.id), textContent: p.title }), el("small", { textContent: p.summary })))))))));
}
function showJobs() {
  main.replaceChildren(el("h1", { textContent: "攻略專區" }), el("p", { className: "lead", textContent: ORDER_NOTE }), windowBox("選擇職業", jobGrid()), windowBox("各職業攻略", jobBlocks()),
    el("p", {}, "想補上新的打法？請看", el("a", { href: "#/contribute", textContent: "投稿與模板" }), "。"));
}
function showJob(j) {
  document.title = `${j.name}攻略｜${site.title}`;
  main.replaceChildren(el("div", { className: "job-head" }, icon(j.icon), el("div", {}, el("h1", { textContent: `${j.name}攻略` }), el("p", { className: "lead", textContent: `共 ${guidesOf(j.id).length} 篇，依強度由高到低排。` }))), ...guideList(j.id),
    el("p", { className: "note", textContent: ORDER_NOTE }), el("p", {}, el("a", { href: route("wiki/jobs/" + j.id), textContent: `百科：${j.name}職業介紹` }), "　", el("a", { href: "#/jobs", textContent: "看其他職業" })));
}

// 標準 Markdown 遇到「**重點：**內文」這種中文標點相鄰的寫法不會變粗體，這裡放寬
marked.use({ extensions: [{ name: "cjkStrong", level: "inline", start: src => src.indexOf("**"), tokenizer(src) {
  const m = /^\*\*(?!\s)([^*\n]+?)(?<!\s)\*\*(?!\*)/.exec(src);
  if (m) return { type: "cjkStrong", raw: m[0], tokens: this.lexer.inlineTokens(m[1]) };
}, renderer(token) { return `<strong>${this.parser.parseInline(token.tokens)}</strong>`; } }] });

// 攻略裡連到百科條目的文字，自動在前面放上該條目的圖
let images;
async function addIcons(holder) {
  images ??= load("content/images.json").then(r => r.json());
  const map = await images;
  for (const a of holder.querySelectorAll('a[href^="#/wiki/"]')) {
    const src = map[decodeURIComponent(a.getAttribute("href").slice(2))];
    if (!src || a.querySelector("img")) continue;
    const kind = src.includes("/cards/") ? "card" : src.includes("/stages/") ? "map" : src.startsWith("content/") ? "mob" : "item";
    a.prepend(el("img", { src, alt: "", className: "ico " + kind })); a.classList.add("with-ico");
  }
}

// 排名頁的職業選單：選到的職業，在每張有「職業」欄的表裡整列高亮；離開再回來仍保留選擇
let picked = "";
function jobPicker(holder) {
  const rows = [...holder.querySelectorAll("table")].flatMap(t => { const at = [...t.tHead.rows[0].cells].findIndex(c => c.textContent.trim() === "職業"); return at < 0 ? [] : [...t.tBodies[0].rows].map(row => [row, row.cells[at].textContent.trim()]); });
  const select = el("select", { id: "job-pick" }, el("option", { value: "", textContent: "不指定" }), ...playable.map(j => el("option", { value: j.name, textContent: j.name })));
  const paint = () => { picked = select.value; for (const [row, name] of rows) row.classList.toggle("picked", !!picked && name === picked); };
  select.value = picked; select.addEventListener("change", paint); paint();
  return el("div", { className: "picker" }, el("label", { htmlFor: "job-pick", textContent: "高亮職業" }), select);
}

const MARKS = { NOTE: "說明", TIP: "建議", WARNING: "注意", IMPORTANT: "重點" };
async function showPage(page, anchor, ticket) {
  const { meta, body } = parsePage(await (await load("content/" + page.file)).text());
  if (ticket !== turn) return;
  const holder = el("div", { className: "md" });
  holder.innerHTML = DOMPurify.sanitize(marked.parse(body), { SANITIZE_DOM: false });
  holder.querySelectorAll("h2,h3,h4,h5").forEach((h, i) => { h.id ||= "h" + i; });
  for (const a of holder.querySelectorAll("a[href]")) {
    const href = a.getAttribute("href");
    if (/^[a-z]+:/i.test(href)) { a.rel = "noopener"; continue; }
    const [path, hash] = href.split("#"), file = path ? new URL(path, "http://x/" + page.file).pathname.slice(1) : page.file, target = byFile.get(decodeURIComponent(file));
    if (target) a.href = route(target.id, hash && decodeURIComponent(hash));
  }
  for (const img of holder.querySelectorAll("img")) {
    const src = img.getAttribute("src");
    if (!/^https?:/.test(src)) img.src = "content/" + new URL(src, "http://x/" + page.file).pathname.slice(1);
    if (src.endsWith(".svg")) img.className = "flow"; else if (src.includes("/assets/stages/")) img.className = "cover"; else if (src.includes("/assets/cards/")) img.className = "card"; else if (!/^https?:/.test(src)) img.className = "mob";
  }
  holder.querySelectorAll("td").forEach(td => { if (td.querySelector("img") && !td.textContent.trim()) td.className = "pic"; });
  if (/^(guides|strength)\//.test(page.id)) { holder.classList.add("guide-page"); await addIcons(holder); }
  if (ticket !== turn) return;
  for (const quote of holder.querySelectorAll("blockquote")) {
    const first = quote.querySelector("p"), kind = first?.textContent.match(/^\[!(\w+)\]/)?.[1];
    if (!MARKS[kind]) continue;
    first.innerHTML = first.innerHTML.replace(/^\[!\w+\]\s*/, ""); quote.className = "mark " + kind.toLowerCase(); quote.prepend(el("strong", { textContent: MARKS[kind] }));
  }
  holder.querySelectorAll("img").forEach(img => { img.loading = "lazy"; });
  for (const table of holder.querySelectorAll("table")) {
    const wrap = el("div", { className: "table", tabIndex: 0 }); table.replaceWith(wrap); wrap.append(table);
    if ([...table.tHead?.rows[0]?.cells ?? []].map(c => c.textContent.trim()).join() === "層,天賦,點數,效果,原因") table.classList.add("talents"); // 手機上改直排，原因不用左右滑
    const rows = [...table.tBodies[0]?.rows ?? []];
    if (rows.length < 25) continue;
    const count = el("span", { textContent: `${rows.length} 筆` }), input = el("input", { type: "search", placeholder: "篩選這張表", ariaLabel: "篩選這張表" });
    input.addEventListener("input", () => { const words = input.value.toLowerCase().split(/\s+/).filter(Boolean); let n = 0; for (const row of rows) { row.hidden = !words.every(w => row.textContent.toLowerCase().includes(w)); n += !row.hidden; } count.textContent = `${n} 筆`; });
    wrap.before(el("div", { className: "filter" }, input, count));
  }
  if (page.id === "strength/ranking") holder.querySelector("h2").before(jobPicker(holder));
  const guide = page.id.startsWith("guides/");
  const parts = [el("div", { className: meta.cover ? "hero" : "" }, guide ? icon(job.get(meta.job).icon) : null, el("div", {}, el("h1", { textContent: meta.title }), el("p", { className: "lead", textContent: meta.summary })))];
  if (meta.cover) parts[0].style.setProperty("--art", `url("${meta.cover.replace(/["\\]/g, "")}")`);
  if (page.id.startsWith("guides/")) parts.push(el("dl", { className: "facts" }, ...[["職業", job.get(meta.job).name], ["流派", meta.build], ["適合", meta.modes.join("、")], ["五招", meta.skills.join("、")], ["遊戲版本", meta.version], ["更新", meta.updated], ["作者", meta.author], ["狀態", meta.status]].map(([k, v]) => el("div", {}, el("dt", { textContent: k }), el("dd", { textContent: v })))));
  // 同職業其他攻略的切換鈕
  if (guide) parts.splice(1, 0, el("nav", { className: "tabs", ariaLabel: "同職業攻略" }, el("a", { href: jobLink(meta.job), textContent: `${job.get(meta.job).name}全部攻略` }), ...guidesOf(meta.job).map(g => el("a", { href: route(g.id), textContent: g.build, className: g === page ? "on" : "" }))));
  const family = page.parent ?? page.id.replace(/^wiki\//, ""), siblings = wiki.filter(p => p.parent === family);
  if (siblings.length && page.id.startsWith("wiki/")) {
    const rank = p => { const i = jobs.findIndex(j => p.id.endsWith("/" + j.id)); return i < 0 ? 99 : i; };
    parts.push(el("nav", { className: "tabs", ariaLabel: "分頁" }, el("a", { href: route("wiki/" + family), textContent: "總覽", className: page.parent ? "" : "on" }), ...siblings.sort((a, b) => rank(a) - rank(b)).map(p => el("a", { href: route(p.id), textContent: p.label, className: p === page ? "on" : "" }))));
  }
  const outdated = page.id.startsWith("guides/") && meta.version !== wiki[0].version;
  if (outdated) parts.push(el("blockquote", { className: "mark warning" }, el("strong", { textContent: "注意" }), el("p", { textContent: `這篇寫於 ${meta.version} 版，百科已更新到 ${wiki[0].version} 版，數值可能不同。` })));
  main.replaceChildren(...parts, holder, el("footer", {}, page.id.startsWith("wiki/") ? `由遊戲 ${meta.version} 版內建百科匯出。` : "內容有誤或想補充？", el("a", { href: `${site.repo}/blob/main/content/${page.file}`, textContent: "查看 MD 原始檔", rel: "noopener" })));
  const heads = [...holder.querySelectorAll("h2,h3")], some = heads.length > 60 ? heads.filter(h => h.tagName === "H2") : heads;
  if (some.length > 1) toc.replaceChildren(el("h2", { textContent: "本頁章節" }), el("ul", {}, ...some.map(h => el("li", { className: h.tagName.toLowerCase() }, el("a", { href: route(page.id, h.id), textContent: h.textContent.trim() })))));
  document.title = `${meta.title}｜${site.title}`;
  if (anchor) reveal(anchor);
}
function reveal(anchor) {
  const node = document.getElementById(anchor); if (!node) return;
  const target = node.closest("tr") ?? (node.matches("h2,h3,h4,h5") ? node : node.closest("p")?.nextElementSibling ?? node);
  document.querySelectorAll(".found").forEach(n => n.classList.remove("found"));
  target.classList.add("found"); target.scrollIntoView({ block: target.matches("tr") ? "center" : "start" });
}

let index;
async function showSearch(query, ticket) {
  index ??= load("content/search.json").then(r => r.json()).then(rows => rows.map(row => ({ ...row, pageTitle: byId.get(row.page).title })));
  const hits = search(await index, query);
  if (ticket !== turn) return;
  main.replaceChildren(el("h1", { textContent: `搜尋「${query}」` }), hits.length ? el("ol", { className: "hits" }, ...hits.map(hit => el("li", {}, el("a", { href: route(hit.page, hit.anchor) }, el("b", { textContent: hit.title }), el("small", { textContent: hit.pageTitle }), el("p", { textContent: hit.text }))))) : el("p", { textContent: "找不到符合的內容。試試較短的名稱，例如只輸入「雪熊」。" }));
}

let turn = 0, shown;
async function go() {
  const ticket = ++turn, raw = location.hash.replace(/^#\/?/, "");
  if (raw === "main") return main.focus();
  const [path, anchor] = raw.split("@").map(decodeURIComponent), page = byId.get(path);
  drawer(false);
  if (page && shown === path) return anchor ? reveal(anchor) : scrollTo(0, 0);
  shown = undefined; toc.replaceChildren(); document.title = site.title;
  const oneJob = playable.find(j => path === "jobs/" + j.id), here = page?.job ? "jobs/" + page.job : page?.parent ? "wiki/" + page.parent : path;
  nav.querySelectorAll("a").forEach(a => a.toggleAttribute("aria-current", a.getAttribute("href") === "#/" + here));
  for (let box = nav.querySelector("a[aria-current]")?.closest("details"); box; box = box.parentElement.closest("details")) box.open = true; // 目前這頁所在的每一層都要展開
  // 視窗標題列顯示目前所在的分類
  main.dataset.title = !path ? "冒險者圖書館" : /^(jobs|guides)(\/|$)/.test(path) || path === "contribute" ? "攻略專區" : path.startsWith("strength/") ? "強度與測試" : path.startsWith("search/") ? "搜尋結果" : (page?.parent ? byId.get("wiki/" + page.parent) : page)?.group ?? "冒險者圖書館";
  if (!path.startsWith("search/") && !anchor) scrollTo(0, 0);
  try {
    if (!path) showHome();
    else if (path === "jobs") showJobs();
    else if (oneJob) showJob(oneJob);
    else if (path.startsWith("search/")) await showSearch(path.slice(7), ticket);
    else if (page) { await showPage(page, anchor, ticket); if (ticket === turn) shown = path; }
    else main.replaceChildren(el("h1", { textContent: "找不到這一頁" }), el("p", {}, "網址可能已經改變。", el("a", { href: "#/", textContent: "回首頁" })));
  } catch (error) { if (ticket === turn) main.replaceChildren(el("h1", { textContent: "載入失敗" }), el("p", { textContent: `請檢查網路後重新整理。（${error.message}）` })); }
}
// 直向畫面的目錄：從左側滑出，捲到哪裡都能開；打開時底下的頁面不能捲也不能點
function drawer(open) {
  const was = nav.classList.contains("open"); if (was === open) return;
  nav.classList.toggle("open", open); document.documentElement.classList.toggle("locked", open); $("menu").setAttribute("aria-expanded", String(open));
  for (const part of [main, document.querySelector(".top")]) part.inert = open;
  if (open) { const here = nav.querySelector("a[aria-current]"); if (here) nav.scrollTop = here.offsetTop - nav.clientHeight / 2; $("shut").focus({ preventScroll: true }); }
}
const shut = () => { if (nav.classList.contains("open")) { drawer(false); $("menu").focus({ preventScroll: true }); } };
$("menu").addEventListener("click", () => drawer(true));
$("shade").addEventListener("click", shut);
nav.addEventListener("click", e => { if (e.target.closest("a")) drawer(false); }); // 點目前這頁時網址不變，也要關
addEventListener("keydown", e => { if (e.key === "Escape") shut(); });
matchMedia("(min-width:52.01rem)").addEventListener("change", () => drawer(false));
let timer;
const find = () => { const q = $("q").value.trim(); if (q) { const next = "#/search/" + encodeURIComponent(q); if (location.hash.startsWith("#/search/")) { history.replaceState(null, "", next); go(); } else location.hash = next; } };
$("q").addEventListener("input", e => { clearTimeout(timer); if (!e.isComposing) timer = setTimeout(find, 180); });
$("q").addEventListener("compositionend", find);
$("find").addEventListener("submit", e => { e.preventDefault(); find(); });
addEventListener("hashchange", go);
buildNav(); go();
