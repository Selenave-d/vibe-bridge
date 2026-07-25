/* ============================================================
   vibe-bridge 图鉴 · 构建脚本
   读 data/entries.json → 生成 entries/{slug}.html + 重生成 gallery.js
   零依赖，纯 Node。用法：node build.mjs [--watch]
   ============================================================ */
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { watch } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_FILE = resolve(__dirname, "data/entries.json");
const ENTRIES_DIR = resolve(__dirname, "entries");
const GALLERY_JS = resolve(__dirname, "gallery.js");

/* ---------- 读取数据 ---------- */
function loadData() {
  const raw = readFileSync(DATA_FILE, "utf8");
  return JSON.parse(raw);
}

/* ---------- HTML 转义（用于 JSON 内联进 JS 字符串时的安全）---------- */
function jsStr(s) {
  return String(s).replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$/g, "\\$");
}

/* ---------- 详情页模板 ---------- */
function renderDetail(e, domainName, catName) {
  const catLabel = `${domainName} · ${catName}`;
  const confusedTitle = e.confusedTitle || "容易搞混的";
  // zh 与 en 相同（如 D3.js、React）时不重复显示
  const learnHook = e.learnHook || (e.zh === e.en
    ? `这个叫 ${e.zh}。想顺手了解就说一声。`
    : `这个叫 ${e.zh} / ${e.en}。想顺手了解就说一声。`);
  const promptId = `prompt-${e.slug}`;
  const pitfallsBlock = e.pitfalls
    ? `\n        <p style="font-size:13px;color:var(--ink-2);margin-top:14px">\n          ${e.pitfalls}\n        </p>`
    : "";

  // —— 真实化渲染：按 render 类型决定 illustration 怎么注入 ——
  // render: "lib"  → illustration 存「容器HTML + <script>初始化代码」，lib 字段存 CDN URL[]
  // render: "html" → illustration 存纯 HTML+CSS+内联script 片段（设计风格/前端效果）
  // render: "svg" 或缺省 → 沿用原 SVG（用 <svg> 包裹）
  const renderType = e.render || "svg";
  let illustrationBlock;
  if (renderType === "svg") {
    illustrationBlock = `<div class="illustration">\n        <svg viewBox="0 0 320 200" width="320" xmlns="http://www.w3.org/2000/svg">\n          ${e.illustration}\n        </svg>\n      </div>`;
  } else {
    // lib / html：illustration 字段已是完整 HTML 片段（含容器和 script）
    illustrationBlock = `<div class="illustration illustration-real">\n        ${e.illustration}\n      </div>`;
  }

  // —— 依赖库注入 head（defer：不阻塞页面渲染，库后台加载）——
  // lib 存本地相对路径（如 ../vendor/echarts.min.js），属于 'self'，CSP 不需放开 CDN
  // 加 defer：浏览器先渲染文字内容（这是什么/在哪见过），重型库（d3/echarts/ag-grid）后台下载，体感快一倍
  const hasLib = (e.lib || []).length > 0;
  const libTags = (e.lib || []).map(url => `    <script src="${url}" defer></script>`).join("\n");
  // —— demo 区 loading 占位：库没加载完时先显示加载提示，避免空白 ——
  const loadingStyle = hasLib
    ? `    <style>\n      .illustration-real{position:relative;min-height:200px}\n      .illustration-real::before{content:"正在加载演示…";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--ink-3, #9a9389);font-size:14px;background:var(--paper, #f4f1ea);z-index:0}\n      .illustration-real > *{position:relative;z-index:1}\n    </style>\n`
    : "";
  // —— 该条专属 CSS ——
  const styleTag = e.style ? `    <style>\n${e.style}\n    </style>` : "";
  // —— CSP：统一保持纯本地，不放开 CDN（库已下载到 vendor/）——
  const csp = `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'`;

  return `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta http-equiv="Content-Security-Policy"
      content="${csp}" />
    <title>${e.zh} · vibe-bridge 图鉴</title>
    <link rel="stylesheet" href="../style.css" />
${libTags ? libTags + "\n" : ""}${loadingStyle}${styleTag ? styleTag + "\n" : ""}  </head>
  <body>
    <header class="topbar">
      <div class="topbar-inner">
        <a class="brand" href="../index.html">vibe-bridge<span class="brand-sub">图鉴</span></a>
        <a class="topbar-back" href="../index.html" onclick="if(history.length>1){history.back();return false}">‹ 返回图鉴</a>
      </div>
    </header>

    <main class="wrap">
      <div class="detail-head">
        <div class="detail-cat">${catLabel}</div>
        <h1 class="detail-title">${e.zh}</h1>
        <div class="detail-en">${e.en}</div>
      </div>

      ${illustrationBlock}

      <section class="section">
        <h2>这是什么</h2>
        ${e.whatIs}
      </section>

      ${e.scenes ? `<section class="section section-scenes">
        <h2>你在哪儿见过它</h2>
        <p>${e.scenes}</p>
      </section>` : ""}

      <section class="section">
        <h2>${confusedTitle}</h2>
        ${e.confused}
      </section>

      <section class="section">
        <h2>给 AI 的话（复制就能用）</h2>
        <div class="prompt-box">
          <button class="copy-btn" type="button" data-copy-target="${promptId}">复制</button>
          <div id="${promptId}">${e.prompt}</div>
        </div>${pitfallsBlock}
      </section>

      <section class="section" style="margin-top:48px;padding-top:24px;border-top:1px solid var(--line)">
        <p style="color:var(--ink-3);font-size:13px;font-style:italic">
          ${learnHook}
        </p>
      </section>
    </main>

    <footer class="footer">vibe-bridge · 不教编程，只翻译</footer>

    <script>
      document.querySelector(".copy-btn").addEventListener("click", async (e) => {
        const btn = e.currentTarget;
        const target = document.getElementById(btn.dataset.copyTarget);
        const text = target ? target.innerText : "";
        try {
          await navigator.clipboard.writeText(text);
          const old = btn.textContent;
          btn.textContent = "已复制 ✓";
          btn.classList.add("copied");
          setTimeout(() => { btn.textContent = old; btn.classList.remove("copied"); }, 1500);
        } catch {
          btn.textContent = "复制失败";
        }
      });
    </script>
  </body>
</html>
`;
}

/* ---------- gallery.js 数据段生成 ---------- */
function renderGalleryJs(data) {
  const domainsStr = JSON.stringify(data.domains, null, 2);
  const catsStr = JSON.stringify(data.categories, null, 2);
  const tagStr = JSON.stringify(data.tagColors, null, 2);
  // entries 里只取总览页需要的字段（剥离详情页大字段）
  const overviewEntries = data.entries.map(e => {
    const o = { slug: e.slug, domain: e.domain, cat: e.cat, zh: e.zh, en: e.en, desc: e.desc, made: e.made };
    if (e.thumb) o.thumb = e.thumb;
    return o;
  });
  const entriesStr = JSON.stringify(overviewEntries, null, 2);

  return `/* ============================================================
   vibe-bridge 图鉴 · 总览页引擎
   ⚠️ 本文件由 build.mjs 从 data/entries.json 自动生成，请勿手改。
   改条目请编辑 data/entries.json 后运行 node build.mjs。
   纯静态，无依赖。数据驱动。
   ============================================================ */

/* 一级：大类 */
const DOMAINS = ${domainsStr};

/* 二级：子类。domain 指它属于哪个大类 */
const CATEGORIES = ${catsStr};

/* 大类配色：用于卡片 tag 区分 */
const DOMAIN_TAG = ${tagStr};

/* 条目数据（详情页大字段已剥离，详见 data/entries.json）*/
const ENTRIES = ${entriesStr};

/* ---------- 渲染 ---------- */
const $domains = document.getElementById("domains");
const $tabs = document.getElementById("tabs");
const $grid = document.getElementById("grid");
const $search = document.getElementById("search-input");

let activeDomain = "all";
let activeCat = "all";
let keyword = "";

function renderDomains() {
  $domains.innerHTML = DOMAINS.map(d => {
    const count = d.id === "all"
      ? ENTRIES.length
      : ENTRIES.filter(e => e.domain === d.id).length;
    return \`<button class="domain-tab \${d.id === activeDomain ? "is-active" : ""}" data-domain="\${d.id}" type="button">
      \${d.name}<span class="tab-count">\${count}</span>
    </button>\`;
  }).join("");
}

function renderTabs() {
  const subs = activeDomain === "all"
    ? CATEGORIES
    : CATEGORIES.filter(c => c.domain === activeDomain);
  const tabsHtml = [
    \`<button class="tab \${activeCat === "all" ? "is-active" : ""}" data-cat="all" type="button">全部<span class="tab-count">\${
      activeDomain === "all" ? ENTRIES.length : ENTRIES.filter(e => e.domain === activeDomain).length
    }</span></button>\`,
    ...subs.map(cat => {
      const count = ENTRIES.filter(e => e.cat === cat.id).length;
      return \`<button class="tab \${cat.id === activeCat ? "is-active" : ""}" data-cat="\${cat.id}" type="button" title="\${cat.desc || ""}">
        \${cat.name}<span class="tab-count">\${count}</span>
      </button>\`;
    })
  ].join("");
  $tabs.innerHTML = tabsHtml;
  // 显示当前层级的说明：选中子类显示子类说明，否则显示大类说明
  const activeSub = subs.find(c => c.id === activeCat);
  const activeDom = DOMAINS.find(dm => dm.id === activeDomain);
  const descEl = document.getElementById("cat-desc");
  if (descEl) {
    const text = (activeSub && activeSub.desc) ? activeSub.desc : (activeDom && activeDom.desc ? activeDom.desc : "");
    descEl.textContent = text;
  }
}

function renderGrid() {
  const list = ENTRIES.filter(e => {
    const domainOk = activeDomain === "all" || e.domain === activeDomain;
    const catOk = activeCat === "all" || e.cat === activeCat;
    const kw = keyword.trim().toLowerCase();
    const kwOk = !kw || e.zh.toLowerCase().includes(kw) || e.en.toLowerCase().includes(kw) || e.desc.toLowerCase().includes(kw);
    return domainOk && catOk && kwOk;
  });

  if (list.length === 0) {
    $grid.innerHTML = \`<div class="empty">没找到匹配的条目。换个词试试，比如"滚动""API""报错"。</div>\`;
    return;
  }

  $grid.innerHTML = list.map(e => {
    const cat = CATEGORIES.find(c => c.id === e.cat) || {};
    const catName = cat.name || "";
    const tagColor = (DOMAIN_TAG[e.domain] || {}).color || "var(--c-clay)";
    const tagLabel = { fe:"前端", be:"后端", design:"设计", stack:"技术栈", common:"通用" }[e.domain] || "";
    if (e.made) {
      return \`<a class="card" href="./entries/\${e.slug}.html">
        <div class="card-thumb">\${e.thumb || ""}</div>
        <div class="card-tag" style="color:\${tagColor}">\${tagLabel} · \${catName}</div>
        <h3 class="card-title">\${e.zh}</h3>
        <div class="card-en">\${e.en}</div>
        <p class="card-desc">\${e.desc}</p>
      </a>\`;
    }
    return \`<div class="card" style="opacity:0.5;cursor:not-allowed" title="这条详情页还在制作中">
      <div class="card-thumb">\${e.thumb || ""}</div>
      <div class="card-tag" style="color:\${tagColor}">\${tagLabel} · \${catName}</div>
      <h3 class="card-title">\${e.zh}</h3>
      <div class="card-en">\${e.en}</div>
      <p class="card-desc">\${e.desc}<br/><span style="color:var(--ink-3);font-size:11px">（详情页制作中）</span></p>
    </div>\`;
  }).join("");
}

$domains.addEventListener("click", (ev) => {
  const btn = ev.target.closest(".domain-tab");
  if (!btn) return;
  activeDomain = btn.dataset.domain;
  activeCat = "all";
  renderDomains();
  renderTabs();
  renderGrid();
  pushHistory();
});

$tabs.addEventListener("click", (ev) => {
  const btn = ev.target.closest(".tab");
  if (!btn) return;
  activeCat = btn.dataset.cat;
  renderTabs();
  renderGrid();
  pushHistory();
});

let searchTimer = null;
$search.addEventListener("input", (ev) => {
  keyword = ev.target.value;
  renderGrid();
  // 搜索防抖进历史，避免每个字都压一条记录
  clearTimeout(searchTimer);
  searchTimer = setTimeout(pushHistory, 500);
});

/* ---------- 路由历史：让浏览器后退/前进正常工作 ---------- */
// 把当前筛选状态写进 URL hash，并压入历史栈
function pushHistory() {
  const params = new URLSearchParams();
  if (activeDomain !== "all") params.set("domain", activeDomain);
  if (activeCat !== "all") params.set("cat", activeCat);
  if (keyword.trim()) params.set("q", keyword.trim());
  const hash = params.toString() ? "#" + params.toString() : "";
  const newUrl = location.pathname + location.search + hash;
  if (location.hash !== hash) history.pushState({ domain: activeDomain, cat: activeCat, q: keyword }, "", newUrl);
}

// 从 URL hash 恢复状态（后退/前进/刷新/分享链接时用）
function applyState(st) {
  if (!st) {
    // 从 hash 解析
    const params = new URLSearchParams(location.hash.slice(1));
    st = { domain: params.get("domain") || "all", cat: params.get("cat") || "all", q: params.get("q") || "" };
  }
  activeDomain = st.domain || "all";
  activeCat = st.cat || "all";
  keyword = st.q || "";
  $search.value = keyword;
  renderDomains();
  renderTabs();
  renderGrid();
}

// 浏览器后退/前进
window.addEventListener("popstate", (ev) => {
  applyState(ev.state);
});

// 初始化：先从 URL 恢复状态（支持刷新保持、分享链接直达），再首次渲染
applyState();
`;
}

/* ---------- 主构建 ---------- */
function build() {
  const t0 = Date.now();
  const data = loadData();

  // 索引 domain/cat 名字
  const domainMap = Object.fromEntries(data.domains.map(d => [d.id, d.name]));
  const catMap = Object.fromEntries(data.categories.map(c => [c.id, c.name]));

  let generated = 0, skipped = 0;
  const slugsWritten = new Set();

  for (const e of data.entries) {
    if (!e.made) { skipped++; continue; }
    if (!e.illustration || !e.whatIs || !e.confused || !e.prompt) {
      console.warn(`  ⚠️  ${e.slug}: made=true 但缺详情字段，跳过`);
      skipped++;
      continue;
    }
    const html = renderDetail(e, domainMap[e.domain], catMap[e.cat]);
    writeFileSync(resolve(ENTRIES_DIR, `${e.slug}.html`), html, "utf8");
    slugsWritten.add(e.slug);
    generated++;
  }

  // 清理：删掉 entries/ 里不再被任何 made:true 条目引用的旧 html
  const orphan = [];
  for (const f of readdirSync(ENTRIES_DIR)) {
    if (!f.endsWith(".html")) continue;
    const slug = f.replace(/\.html$/, "");
    if (!slugsWritten.has(slug)) orphan.push(f);
  }
  if (orphan.length) {
    console.log(`  🗑  清理 ${orphan.length} 个孤立旧页：${orphan.join(", ")}`);
    // 不自动删，只报告，避免误删；如确认要删取消注释
    // orphan.forEach(f => unlinkSync(resolve(ENTRIES_DIR, f)));
  }

  // 重生成 gallery.js
  writeFileSync(GALLERY_JS, renderGalleryJs(data), "utf8");

  console.log(`✓ 构建完成（${Date.now() - t0}ms）：生成 ${generated} 页，跳过 ${skipped} 条未完成，gallery.js 已更新`);
}

// 入口
const watchMode = process.argv.includes("--watch");
build();
if (watchMode) {
  console.log("👀 监听 data/entries.json 变更（Ctrl+C 退出）…");
  watch(DATA_FILE, () => { console.log("→ 检测到变更，重建…"); build(); });
}
