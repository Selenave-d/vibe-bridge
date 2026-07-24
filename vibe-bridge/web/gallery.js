/* ============================================================
   vibe-bridge 图鉴 · 总览页引擎
   纯静态，无依赖。数据驱动，加条目只需往 ENTRIES 里加一项。
   made: true 表示详情页已制作；false 表示待制作（卡片标灰，点击提示）
   ============================================================ */

const CATEGORIES = [
  { id: "all",      name: "全部" },
  { id: "scroll",   name: "滚动 / 列表" },
  { id: "feedback", name: "反馈 / 提示" },
  { id: "form",     name: "表单 / 输入" },
  { id: "nav",      name: "导航 / 结构" },
  { id: "visual",   name: "视觉 / 风格" },
  { id: "action",   name: "交互 / 操作" },
];

/* 缩略插画：每个条目一个极简 SVG，莫兰迪填色，体现该效果的样子 */
const ENTRIES = [
  // —— 滚动 / 列表 ——
  { slug:"infinite-scroll", cat:"scroll", zh:"无限滚动", en:"infinite scroll",
    desc:"列表滑到底部，自动加载下一批，不用点'下一页'。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><g stroke="#7d8b6e" stroke-width="1.5" fill="#ebe7dd">
      <rect x="14" y="8" width="92" height="10" rx="2"/><rect x="14" y="22" width="92" height="10" rx="2"/>
      <rect x="14" y="36" width="92" height="10" rx="2" class="anim-fade"/></g>
      <path d="M60 52 l0 -6 m-4 3 l4 4 l4 -4" stroke="#b08968" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>` },
  { slug:"pull-to-refresh", cat:"scroll", zh:"下拉刷新", en:"pull-to-refresh",
    desc:"在顶部往下拽，松手自动刷新当前内容（移动端常见）。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><path d="M20 14 Q60 14 100 14" stroke="#d4cdbf" stroke-width="1.5" fill="none" stroke-dasharray="3 3"/>
      <g class="anim-pull"><path d="M44 20 L60 8 L76 20 Z" fill="none" stroke="#7d8b6e" stroke-width="1.5" stroke-linejoin="round"/></g>
      <rect x="20" y="30" width="80" height="8" rx="2" fill="#ebe7dd" stroke="#d4cdbf" stroke-width="1"/>
      <rect x="20" y="42" width="80" height="8" rx="2" fill="#ebe7dd" stroke="#d4cdbf" stroke-width="1"/></svg>` },
  { slug:"skeleton", cat:"scroll", zh:"骨架屏", en:"skeleton",
    desc:"内容还在加载时，先显示灰色的、跟内容长得一样的占位块。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><g fill="#d4cdbf">
      <rect x="14" y="10" width="40" height="6" rx="2"/><rect x="14" y="22" width="92" height="4" rx="2"/>
      <rect x="14" y="30" width="80" height="4" rx="2"/><rect x="14" y="42" width="60" height="4" rx="2" class="anim-fade"/></g></svg>` },
  { slug:"virtual-list", cat:"scroll", zh:"虚拟列表", en:"virtual list",
    desc:"超长列表的性能优化——只渲染看得见的那几条。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="40" y="6" width="40" height="48" rx="2" fill="none" stroke="#8a9aa8" stroke-width="1.5" stroke-dasharray="3 2"/>
      <g fill="#ebe7dd" stroke="#d4cdbf"><rect x="44" y="10" width="32" height="10" rx="2"/><rect x="44" y="22" width="32" height="10" rx="2"/><rect x="44" y="34" width="32" height="10" rx="2"/></g></svg>` },
  { slug:"back-to-top", cat:"scroll", zh:"返回顶部", en:"back-to-top",
    desc:"页面滑下去后，右下角浮出一个'回顶部'按钮。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="14" y="6" width="70" height="48" rx="2" fill="#ebe7dd" stroke="#d4cdbf"/>
      <circle cx="100" cy="44" r="12" fill="#7d8b6e"/><path d="M100 49 L100 39 M96 43 L100 39 L104 43" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>` },
  { slug:"sticky", cat:"scroll", zh:"吸顶 / 粘性", en:"sticky",
    desc:"滚动时某个区块固定在顶部，不跟着滚走。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="14" y="8" width="92" height="10" rx="2" fill="#7d8b6e" opacity="0.8"/>
      <g stroke="#d4cdbf" fill="#ebe7dd"><rect x="14" y="22" width="92" height="8" rx="2"/><rect x="14" y="34" width="92" height="8" rx="2"/><rect x="14" y="46" width="92" height="8" rx="2"/></g></svg>` },

  // —— 反馈 / 提示 ——
  { slug:"toast", cat:"feedback", zh:"Toast 提示", en:"toast",
    desc:"屏幕上短暂浮出一条小字提示，过几秒自己消失。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="14" y="10" width="92" height="44" rx="2" fill="#ebe7dd" stroke="#d4cdbf"/>
      <g class="anim-fade"><rect x="34" y="24" width="52" height="14" rx="7" fill="#3a3631"/><circle cx="42" cy="31" r="2" fill="#7d8b6e"/><rect x="48" y="29" width="28" height="4" rx="2" fill="#a89c8e"/></g></svg>` },
  { slug:"modal", cat:"feedback", zh:"模态框", en:"modal / dialog",
    desc:"弹出挡住整个页面的对话框，必须先处理它才能继续。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="8" y="6" width="104" height="48" rx="2" fill="#3a3631" opacity="0.25"/>
      <rect x="30" y="16" width="60" height="30" rx="3" fill="#f4f1ea" stroke="#7d8b6e" stroke-width="1.5"/>
      <rect x="36" y="22" width="30" height="4" rx="1" fill="#3a3631"/><rect x="36" y="30" width="48" height="3" rx="1" fill="#a89c8e"/>
      <rect x="64" y="38" width="20" height="5" rx="2" fill="#7d8b6e"/></svg>` },
  { slug:"loading-spinner", cat:"feedback", zh:"加载转圈", en:"loading spinner",
    desc:"等待时转圈的图标，告诉用户'正在处理'。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><g class="anim-spin"><circle cx="60" cy="30" r="14" fill="none" stroke="#d4cdbf" stroke-width="3"/>
      <path d="M60 16 A14 14 0 0 1 74 30" fill="none" stroke="#7d8b6e" stroke-width="3" stroke-linecap="round"/></g></svg>` },
  { slug:"progress-bar", cat:"feedback", zh:"进度条", en:"progress bar",
    desc:"显示一个任务完成了多少（比如下载到 60%）。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="14" y="26" width="92" height="10" rx="5" fill="#ebe7dd" stroke="#d4cdbf"/>
      <rect x="14" y="26" width="55" height="10" rx="5" fill="#7d8b6e"/></svg>` },
  { slug:"confirm-dialog", cat:"feedback", zh:"确认框", en:"confirm dialog",
    desc:"'确定要删除吗？'这种带确定/取消的小框，拦住危险操作。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="8" y="8" width="104" height="44" rx="2" fill="#3a3631" opacity="0.18"/>
      <rect x="30" y="16" width="60" height="28" rx="3" fill="#f4f1ea" stroke="#b08968" stroke-width="1.5"/>
      <rect x="36" y="22" width="36" height="3" rx="1" fill="#3a3631"/>
      <rect x="40" y="34" width="16" height="6" rx="2" fill="#d4cdbf"/><rect x="64" y="34" width="16" height="6" rx="2" fill="#b08968"/></svg>` },

  // —— 表单 / 输入 ——
  { slug:"input-validation", cat:"form", zh:"输入校验", en:"input validation",
    desc:"填错时当场拦下，红字告诉你哪里不对。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="14" y="14" width="92" height="18" rx="2" fill="#f4f1ea" stroke="#b08968" stroke-width="1.5"/>
      <rect x="18" y="20" width="40" height="3" rx="1" fill="#a89c8e"/>
      <text x="18" y="44" font-size="7" fill="#b85c4a" font-family="sans-serif">✕ 邮箱格式不对</text></svg>` },
  { slug:"select", cat:"form", zh:"下拉选择器", en:"select / dropdown",
    desc:"点一下弹出一列选项，选一个，常见于'选择省份'。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="14" y="14" width="92" height="16" rx="2" fill="#f4f1ea" stroke="#d4cdbf" stroke-width="1.5"/>
      <rect x="18" y="20" width="30" height="3" rx="1" fill="#a89c8e"/><path d="M98 21 l-4 5 l-4 -5" fill="none" stroke="#7d8b6e" stroke-width="1.5" stroke-linejoin="round"/>
      <g fill="#ebe7dd" stroke="#d4cdbf"><rect x="14" y="32" width="92" height="8" rx="2"/><rect x="14" y="42" width="92" height="8" rx="2"/></g></svg>` },
  { slug:"switch", cat:"form", zh:"开关", en:"switch / toggle",
    desc:"拨一下开/关的开关，像手机里的'开启通知'。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="34" y="24" width="52" height="14" rx="7" fill="#7d8b6e"/>
      <circle cx="78" cy="31" r="6" fill="#f4f1ea"/></svg>` },
  { slug:"date-picker", cat:"form", zh:"日期选择器", en:"date picker",
    desc:"点一下弹出日历，直接选某一天。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="30" y="10" width="60" height="44" rx="2" fill="#f4f1ea" stroke="#7d8b6e" stroke-width="1.5"/>
      <g stroke="#d4cdbf"><line x1="30" y1="22" x2="90" y2="22"/><line x1="30" y1="34" x2="90" y2="34"/></g>
      <g fill="#7d8b6e"><circle cx="50" cy="40" r="3"/></g></svg>` },
  { slug:"autocomplete", cat:"form", zh:"自动补全", en:"autocomplete",
    desc:"输入时自动弹出联想词，比如搜'北'弹出'北京'。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="14" y="14" width="92" height="14" rx="2" fill="#f4f1ea" stroke="#d4cdbf" stroke-width="1.5"/>
      <rect x="18" y="20" width="16" height="3" rx="1" fill="#3a3631"/>
      <g fill="#ebe7dd" stroke="#7d8b6e"><rect x="14" y="30" width="92" height="9" rx="2"/><rect x="14" y="41" width="92" height="9" rx="2"/></g>
      <rect x="18" y="33" width="20" height="3" rx="1" fill="#7d8b6e"/></svg>` },
  { slug:"tag-input", cat:"form", zh:"标签输入", en:"tag input",
    desc:"输入回车变成一个个标签，像给文章加关键词。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="14" y="22" width="92" height="20" rx="2" fill="#f4f1ea" stroke="#d4cdbf" stroke-width="1.5"/>
      <g fill="#7d8b6e" opacity="0.7"><rect x="18" y="28" width="22" height="8" rx="4"/><rect x="44" y="28" width="26" height="8" rx="4"/></g>
      <rect x="74" y="30" width="1.5" height="5" fill="#3a3631"/></svg>` },

  // —— 导航 / 结构 ——
  { slug:"tabs", cat:"nav", zh:"标签页", en:"tabs",
    desc:"顶部几个标签，点哪个就显示哪块内容。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><g fill="#ebe7dd" stroke="#d4cdbf"><rect x="14" y="14" width="24" height="10" rx="2"/><rect x="40" y="14" width="24" height="10" rx="2"/></g>
      <rect x="14" y="24" width="76" height="2" fill="#7d8b6e"/><rect x="14" y="28" width="76" height="24" rx="2" fill="#ebe7dd" stroke="#d4cdbf"/></svg>` },
  { slug:"breadcrumb", cat:"nav", zh:"面包屑", en:"breadcrumb",
    desc:"'首页 > 分类 > 详情'这种显示当前位置的路径。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><g fill="#a89c8e"><rect x="14" y="28" width="20" height="4" rx="2"/><rect x="42" y="28" width="20" height="4" rx="2"/><rect x="70" y="28" width="28" height="4" rx="2" fill="#3a3631"/></g>
      <g stroke="#c9a89b" stroke-width="1.2" fill="none"><path d="M37 30 l4 0 M65 30 l4 0"/></g></svg>` },
  { slug:"drawer", cat:"nav", zh:"抽屉菜单", en:"drawer / sidebar",
    desc:"点一下从屏幕侧边滑出来的菜单，盖在主页面上。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="14" y="8" width="92" height="44" rx="2" fill="#3a3631" opacity="0.2"/>
      <rect x="14" y="8" width="40" height="44" rx="2" fill="#f4f1ea" stroke="#7d8b6e" stroke-width="1.5"/>
      <g fill="#a89c8e"><rect x="20" y="16" width="28" height="3" rx="1"/><rect x="20" y="24" width="28" height="3" rx="1"/><rect x="20" y="32" width="28" height="3" rx="1"/></g></svg>` },
  { slug:"bottom-nav", cat:"nav", zh:"底部导航", en:"bottom nav",
    desc:"手机 App 底部那几个图标 tab（首页/发现/我的）。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="14" y="8" width="92" height="40" rx="2" fill="#ebe7dd" stroke="#d4cdbf"/>
      <g fill="#7d8b6e"><circle cx="38" cy="44" r="3"/></g>
      <g fill="#a89c8e"><circle cx="60" cy="44" r="3"/><circle cx="82" cy="44" r="3"/></g>
      <line x1="14" y1="38" x2="106" y2="38" stroke="#d4cdbf"/></svg>` },
  { slug:"accordion", cat:"nav", zh:"手风琴", en:"accordion",
    desc:"点开一个、收起其他的折叠面板，像 FAQ 问答列表。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><g stroke="#d4cdbf" fill="#ebe7dd"><rect x="14" y="10" width="92" height="10" rx="2"/><rect x="14" y="40" width="92" height="10" rx="2"/></g>
      <rect x="14" y="22" width="92" height="16" rx="2" fill="#f4f1ea" stroke="#7d8b6e" stroke-width="1.5"/>
      <path d="M20 28 l4 4 l4 -4 M20 34 l4 -4 l4 4" stroke="#7d8b6e" stroke-width="1.2" fill="none"/></svg>` },

  // —— 视觉 / 风格 ——
  { slug:"card-shadow", cat:"visual", zh:"卡片阴影", en:"card shadow",
    desc:"给方块加投影，让它有'浮起来'的层次感。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="30" y="14" width="60" height="32" rx="3" fill="#f4f1ea" stroke="#7d8b6e" stroke-width="1.5"/>
      <rect x="34" y="18" width="52" height="32" rx="3" fill="#3a3631" opacity="0.12"/></svg>` },
  { slug:"frosted-glass", cat:"visual", zh:"毛玻璃", en:"frosted glass",
    desc:"半透明 + 背景模糊的玻璃质感，常用于顶栏浮层。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><circle cx="30" cy="20" r="14" fill="#c9a89b"/><circle cx="80" cy="36" r="18" fill="#8a9aa8" opacity="0.7"/>
      <rect x="20" y="22" width="80" height="16" rx="3" fill="#f4f1ea" opacity="0.6" stroke="#fff"/></svg>` },
  { slug:"gradient", cat:"visual", zh:"渐变", en:"gradient",
    desc:"颜色从一种平滑过渡到另一种，不是纯色块。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><defs><linearGradient id="g1" x1="0" x2="1"><stop offset="0" stop-color="#c9a89b"/><stop offset="1" stop-color="#7d8b6e"/></linearGradient></defs>
      <rect x="14" y="14" width="92" height="32" rx="3" fill="url(#g1)"/></svg>` },
  { slug:"hover-effect", cat:"visual", zh:"悬浮效果", en:"hover effect",
    desc:"鼠标移到卡片上，它轻轻浮起、出现阴影（桌面端）。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="20" y="22" width="36" height="24" rx="2" fill="#ebe7dd" stroke="#d4cdbf"/>
      <rect x="64" y="16" width="36" height="24" rx="2" fill="#f4f1ea" stroke="#7d8b6e" stroke-width="1.5"/>
      <rect x="68" y="20" width="36" height="24" rx="2" fill="#3a3631" opacity="0.12"/>
      <path d="M56 34 l6 0 M60 31 l4 4 l-4 4" stroke="#7d8b6e" stroke-width="1.2" fill="none" stroke-linecap="round"/></svg>` },

  // —— 交互 / 操作 ——
  { slug:"drag-reorder", cat:"action", zh:"拖拽排序", en:"drag-to-reorder",
    desc:"按住一项拖到新位置，列表顺序就变了。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><g stroke="#d4cdbf" fill="#ebe7dd"><rect x="14" y="10" width="80" height="10" rx="2"/><rect x="14" y="38" width="80" height="10" rx="2"/></g>
      <g class="anim-rise"><rect x="22" y="24" width="72" height="12" rx="2" fill="#f4f1ea" stroke="#7d8b6e" stroke-width="1.5"/>
      <g fill="#7d8b6e"><circle cx="28" cy="30" r="1"/><circle cx="28" cy="33" r="1"/><circle cx="32" cy="30" r="1"/><circle cx="32" cy="33" r="1"/></g></g></svg>` },
  { slug:"context-menu", cat:"action", zh:"右键菜单", en:"context menu",
    desc:"右键点一下弹出的操作菜单（复制/粘贴/删除）。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="20" y="8" width="60" height="44" rx="2" fill="#ebe7dd" stroke="#d4cdbf"/>
      <g fill="#f4f1ea" stroke="#7d8b6e" stroke-width="1.5"><rect x="50" y="18" width="50" height="30" rx="2"/></g>
      <g fill="#a89c8e"><rect x="54" y="24" width="30" height="2.5"/><rect x="54" y="30" width="30" height="2.5"/><rect x="54" y="36" width="30" height="2.5"/></g></svg>` },
  { slug:"copy-clipboard", cat:"action", zh:"复制到剪贴板", en:"copy-to-clipboard",
    desc:"点一个按钮，就把指定文字复制走了。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="24" y="14" width="40" height="34" rx="2" fill="#ebe7dd" stroke="#d4cdbf"/>
      <rect x="32" y="10" width="40" height="8" rx="2" fill="#f4f1ea" stroke="#7d8b6e" stroke-width="1.5"/>
      <rect x="72" y="30" width="32" height="14" rx="2" fill="#7d8b6e"/><rect x="80" y="36" width="16" height="2" fill="#fff"/></svg>` },
  { slug:"lightbox", cat:"action", zh:"灯箱预览", en:"lightbox",
    desc:"点小图，弹出大图占满屏幕，点空白关闭。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="0" y="0" width="120" height="60" fill="#3a3631" opacity="0.3"/>
      <rect x="36" y="8" width="48" height="44" rx="2" fill="#f4f1ea" stroke="#7d8b6e" stroke-width="1.5"/>
      <circle cx="60" cy="30" r="10" fill="#c9a89b"/><path d="M44 12 l4 4 M76 12 l-4 4 M44 48 l4 -4 M76 48 l-4 -4" stroke="#f4f1ea" stroke-width="1.5"/></svg>` },

  /* ============ 第二批新增 20 条（→ 50 条）============ */
  // —— 滚动 / 列表（+2）——
  { slug:"pagination", cat:"scroll", zh:"分页", en:"pagination",
    desc:"底部有'1 2 3 … 下一页'按钮，要点才翻页。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><g fill="#ebe7dd" stroke="#d4cdbf"><rect x="14" y="26" width="14" height="14" rx="2"/><rect x="32" y="26" width="14" height="14" rx="2"/></g>
      <rect x="50" y="26" width="14" height="14" rx="2" fill="#7d8b6e"/><text x="57" y="36" font-size="9" fill="#fff" font-family="sans-serif">3</text>
      <g fill="#ebe7dd" stroke="#d4cdbf"><rect x="68" y="26" width="14" height="14" rx="2"/><rect x="86" y="26" width="14" height="14" rx="2"/></g></svg>` },
  { slug:"empty-state", cat:"scroll", zh:"空状态", en:"empty state",
    desc:"列表没数据时显示的'暂无内容'插画提示。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="14" y="8" width="92" height="44" rx="3" fill="#ebe7dd" stroke="#d4cdbf" stroke-dasharray="4 3"/>
      <rect x="46" y="20" width="28" height="14" rx="2" fill="#c9a89b" opacity="0.6"/>
      <rect x="40" y="38" width="40" height="3" rx="1" fill="#a89c8e"/></svg>` },

  // —— 反馈 / 提示（+5）——
  { slug:"badge", cat:"feedback", zh:"徽标", en:"badge",
    desc:"图标右上角的小红点，表示'有新的'。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="40" y="20" width="24" height="24" rx="4" fill="#8a9aa8"/>
      <circle cx="66" cy="20" r="5" fill="#b85c4a"/></svg>` },
  { slug:"badge-count", cat:"feedback", zh:"数字徽标", en:"badge count",
    desc:"图标右上角的数字，表示有几条未读。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="40" y="20" width="24" height="24" rx="4" fill="#8a9aa8"/>
      <circle cx="66" cy="20" r="8" fill="#b85c4a"/><text x="66" y="23" font-size="9" fill="#fff" text-anchor="middle" font-family="sans-serif">9</text></svg>` },
  { slug:"tooltip", cat:"feedback", zh:"工具提示", en:"tooltip",
    desc:"鼠标悬停时弹出的小气泡说明。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="36" y="34" width="48" height="10" rx="3" fill="#3a3631"/>
      <path d="M56 34 l4 -6 l4 6" fill="#3a3631"/>
      <rect x="44" y="38" width="32" height="2" fill="#a89c8e"/></svg>` },
  { slug:"steps", cat:"feedback", zh:"步骤条", en:"steps",
    desc:"显示'第几步/共几步'的进度导航（如注册流程）。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><circle cx="24" cy="30" r="7" fill="#7d8b6e"/><path d="M31 30 l28 0" stroke="#7d8b6e" stroke-width="2"/>
      <circle cx="60" cy="30" r="7" fill="#7d8b6e"/><path d="M67 30 l28 0" stroke="#d4cdbf" stroke-width="2"/>
      <circle cx="96" cy="30" r="7" fill="none" stroke="#d4cdbf" stroke-width="2"/></svg>` },
  { slug:"btn-loading", cat:"feedback", zh:"按钮加载", en:"button loading",
    desc:"点按钮后，按钮变成转圈+禁用，表示正在处理。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="34" y="22" width="52" height="18" rx="3" fill="#7d8b6e"/>
      <g class="anim-spin"><circle cx="46" cy="31" r="4" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="6 4"/></g>
      <rect x="56" y="29" width="20" height="3" rx="1" fill="#fff"/></svg>` },

  // —— 表单 / 输入（+7）——
  { slug:"placeholder", cat:"form", zh:"占位符", en:"placeholder",
    desc:"输入框里灰色的提示文字，输入就消失。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="14" y="22" width="92" height="18" rx="2" fill="#f4f1ea" stroke="#d4cdbf" stroke-width="1.5"/>
      <rect x="20" y="29" width="48" height="3" rx="1" fill="#c9a89b" opacity="0.7"/></svg>` },
  { slug:"search-box", cat:"form", zh:"搜索框", en:"search box",
    desc:"带放大镜图标的输入框，专门用来搜索。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="14" y="22" width="92" height="18" rx="9" fill="#f4f1ea" stroke="#d4cdbf" stroke-width="1.5"/>
      <circle cx="26" cy="31" r="3" fill="none" stroke="#7d8b6e" stroke-width="1.5"/><path d="M28 33 l3 3" stroke="#7d8b6e" stroke-width="1.5"/>
      <rect x="40" y="29" width="40" height="3" rx="1" fill="#a89c8e"/></svg>` },
  { slug:"range-slider", cat:"form", zh:"范围滑块", en:"range slider",
    desc:"拖动圆点选一个数值范围（如价格 100-500）。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><path d="M18 30 l84 0" stroke="#d4cdbf" stroke-width="3" stroke-linecap="round"/>
      <path d="M38 30 l32 0" stroke="#7d8b6e" stroke-width="3" stroke-linecap="round"/>
      <circle cx="38" cy="30" r="6" fill="#f4f1ea" stroke="#7d8b6e" stroke-width="2"/><circle cx="70" cy="30" r="6" fill="#f4f1ea" stroke="#7d8b6e" stroke-width="2"/></svg>` },
  { slug:"radio", cat:"form", zh:"单选", en:"radio",
    desc:"几个选项里只能选一个（圆圈，选中是实心点）。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><circle cx="26" cy="30" r="7" fill="none" stroke="#7d8b6e" stroke-width="1.8"/><circle cx="26" cy="30" r="3" fill="#7d8b6e"/>
      <rect x="40" y="28" width="28" height="3" rx="1" fill="#a89c8e"/>
      <circle cx="80" cy="30" r="7" fill="none" stroke="#d4cdbf" stroke-width="1.8"/><rect x="94" y="28" width="20" height="3" rx="1" fill="#c9a89b"/></svg>` },
  { slug:"checkbox", cat:"form", zh:"复选框", en:"checkbox",
    desc:"可以勾选多个的方框（打勾表示选中）。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="20" y="22" width="14" height="14" rx="2" fill="#7d8b6e"/><path d="M24 29 l3 3 l5 -6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="40" y="28" width="28" height="3" rx="1" fill="#a89c8e"/>
      <rect x="78" y="22" width="14" height="14" rx="2" fill="none" stroke="#d4cdbf" stroke-width="1.8"/><rect x="98" y="28" width="20" height="3" rx="1" fill="#c9a89b"/></svg>` },
  { slug:"input-number", cat:"form", zh:"计数器", en:"input number",
    desc:"带 +/- 按钮的数字输入框，用来选数量。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="30" y="22" width="60" height="18" rx="2" fill="#f4f1ea" stroke="#d4cdbf" stroke-width="1.5"/>
      <rect x="30" y="22" width="16" height="18" fill="#ebe7dd" stroke="#d4cdbf"/><path d="M38 30 l-4 0 m2 -2 l0 4" stroke="#3a3631" stroke-width="1.5"/>
      <text x="60" y="35" font-size="10" fill="#3a3631" text-anchor="middle" font-family="sans-serif">2</text>
      <rect x="74" y="22" width="16" height="18" fill="#ebe7dd" stroke="#d4cdbf"/><path d="M82 30 l4 0 m-2 -2 l0 4" stroke="#3a3631" stroke-width="1.5"/></svg>` },
  { slug:"file-upload", cat:"form", zh:"文件上传", en:"file upload",
    desc:"拖拽或点击选择文件的上传区域。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="14" y="10" width="92" height="40" rx="3" fill="#f4f1ea" stroke="#7d8b6e" stroke-width="1.5" stroke-dasharray="5 3"/>
      <path d="M60 18 l0 14 m-6 -8 l6 -6 l6 6" stroke="#7d8b6e" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="40" y="36" width="40" height="3" rx="1" fill="#a89c8e"/></svg>` },

  // —— 导航 / 结构（+4）——
  { slug:"carousel", cat:"nav", zh:"轮播", en:"carousel",
    desc:"图片/卡片自动或手动左右切换的横排（banner 常用）。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="20" y="14" width="80" height="32" rx="2" fill="#c9a89b"/>
      <path d="M14 30 l-4 0 m2 -2 l-2 2 l2 2 M106 30 l4 0 m-2 -2 l2 2 l-2 2" stroke="#7d8b6e" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <g fill="#7d8b6e"><circle cx="56" cy="50" r="2"/><circle cx="62" cy="50" r="2" opacity="0.4"/><circle cx="68" cy="50" r="2" opacity="0.4"/></g></svg>` },
  { slug:"dropdown-menu", cat:"nav", zh:"下拉菜单", en:"dropdown menu",
    desc:"点按钮，下方弹出一列操作选项。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="34" y="14" width="52" height="14" rx="2" fill="#7d8b6e"/>
      <path d="M76 20 l-4 4 l-4 -4" stroke="#fff" stroke-width="1.5" fill="none"/>
      <g fill="#ebe7dd" stroke="#d4cdbf"><rect x="34" y="30" width="52" height="8" rx="1"/><rect x="34" y="40" width="52" height="8" rx="1"/></g></svg>` },
  { slug:"side-nav", cat:"nav", zh:"侧边导航", en:"side navigation",
    desc:"页面左侧常驻的垂直导航菜单（后台常见）。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="14" y="8" width="26" height="44" rx="2" fill="#3a3631" opacity="0.85"/>
      <g fill="#a89c8e"><rect x="18" y="14" width="18" height="3" rx="1"/><rect x="18" y="22" width="18" height="3" rx="1" fill="#7d8b6e"/></g>
      <rect x="44" y="8" width="62" height="44" rx="2" fill="#ebe7dd" stroke="#d4cdbf"/></svg>` },
  { slug:"split-pane", cat:"nav", zh:"分屏面板", en:"split pane",
    desc:"左右两块区域，中间可拖动调整宽度。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="14" y="8" width="40" height="44" rx="2" fill="#ebe7dd" stroke="#d4cdbf"/>
      <rect x="56" y="8" width="4" height="44" fill="#7d8b6e"/><circle cx="58" cy="30" r="2" fill="#3a3631"/>
      <rect x="62" y="8" width="44" height="44" rx="2" fill="#f4f1ea" stroke="#d4cdbf"/></svg>` },

  // —— 视觉 / 风格（+3）——
  { slug:"border-radius", cat:"visual", zh:"圆角", en:"border radius",
    desc:"方块四角变圆润，不像直角那么硬。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="20" y="14" width="36" height="32" fill="#ebe7dd" stroke="#d4cdbf"/>
      <rect x="64" y="14" width="36" height="32" rx="8" fill="#7d8b6e" opacity="0.8"/></svg>` },
  { slug:"spacing", cat:"visual", zh:"间距", en:"spacing",
    desc:"元素之间留白的距离，影响呼吸感。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="20" y="22" width="20" height="16" rx="2" fill="#7d8b6e" opacity="0.7"/>
      <rect x="50" y="22" width="20" height="16" rx="2" fill="#7d8b6e" opacity="0.7"/>
      <rect x="80" y="22" width="20" height="16" rx="2" fill="#7d8b6e" opacity="0.7"/>
      <path d="M40 44 l10 0" stroke="#b08968" stroke-width="1" stroke-dasharray="2 1"/></svg>` },
  { slug:"avatar", cat:"visual", zh:"头像", en:"avatar",
    desc:"用户头像——圆形或方形的图片占位。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><circle cx="60" cy="30" r="16" fill="#c9a89b" stroke="#7d8b6e" stroke-width="1.5"/>
      <circle cx="60" cy="26" r="5" fill="#f4f1ea"/><path d="M50 40 Q60 32 70 40" fill="#f4f1ea"/></svg>` },

  /* ============ 第三批：设计风格 8 条 ============ */
  { slug:"flat-design", cat:"visual", zh:"扁平化", en:"flat design",
    desc:"去掉阴影和质感，纯色块+简单图标，干净利落。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="20" y="14" width="34" height="32" rx="2" fill="#7d8b6e"/>
      <rect x="66" y="14" width="34" height="32" rx="2" fill="#c9a89b"/>
      <circle cx="37" cy="30" r="7" fill="#f4f1ea"/><rect x="74" y="26" width="18" height="8" rx="1" fill="#f4f1ea"/></svg>` },
  { slug:"skeuomorphism", cat:"visual", zh:"拟物", en:"skeuomorphism",
    desc:"模仿真实材质（皮革/金属/纸张），有质感有细节。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="20" y="14" width="80" height="32" rx="4" fill="#b08968"/>
      <rect x="24" y="18" width="72" height="24" rx="2" fill="#a89c8e" opacity="0.5"/>
      <circle cx="60" cy="30" r="8" fill="#3a3631" opacity="0.3"/><circle cx="60" cy="30" r="5" fill="#f4f1ea"/></svg>` },
  { slug:"neumorphism", cat:"visual", zh:"新拟态", en:"neumorphism",
    desc:"元素从背景'凸出'或'凹下'，柔和的双向阴影。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="14" y="8" width="92" height="44" rx="4" fill="#ebe7dd"/>
      <circle cx="60" cy="30" r="14" fill="#ebe7dd" stroke="#d4cdbf" stroke-width="6" opacity="0.7"/></svg>` },
  { slug:"minimalism", cat:"visual", zh:"极简", en:"minimalism",
    desc:"大量留白，只保留最核心元素，少即是多。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="14" y="8" width="92" height="44" fill="#f4f1ea"/>
      <rect x="40" y="26" width="40" height="3" rx="1" fill="#3a3631"/>
      <rect x="48" y="34" width="24" height="2" rx="1" fill="#a89c8e"/></svg>` },
  { slug:"dark-mode", cat:"visual", zh:"暗色模式", en:"dark mode",
    desc:"深色背景+浅色文字，护眼、省电、有科技感。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="14" y="8" width="92" height="44" rx="3" fill="#3a3631"/>
      <rect x="22" y="18" width="30" height="3" rx="1" fill="#f4f1ea"/>
      <rect x="22" y="26" width="50" height="2" rx="1" fill="#a89c8e"/>
      <rect x="22" y="32" width="44" height="2" rx="1" fill="#a89c8e"/>
      <circle cx="90" cy="38" r="6" fill="#7d8b6e"/></svg>` },
  { slug:"editorial", cat:"visual", zh:"杂志风", en:"editorial",
    desc:"像杂志排版，大标题+分栏+图文混排，有阅读节奏。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="14" y="10" width="50" height="6" rx="1" fill="#3a3631"/>
      <rect x="14" y="20" width="44" height="2" rx="1" fill="#a89c8e"/><rect x="14" y="25" width="44" height="2" rx="1" fill="#a89c8e"/>
      <rect x="70" y="10" width="36" height="32" rx="2" fill="#c9a89b"/></svg>` },
  { slug:"card-layout", cat:"visual", zh:"卡片式布局", en:"card layout",
    desc:"内容切成一个个独立卡片，整齐排列、各自独立。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><g fill="#f4f1ea" stroke="#d4cdbf"><rect x="14" y="12" width="28" height="36" rx="2"/><rect x="46" y="12" width="28" height="36" rx="2"/><rect x="78" y="12" width="28" height="36" rx="2"/></g>
      <rect x="18" y="16" width="20" height="8" rx="1" fill="#7d8b6e" opacity="0.7"/></svg>` },
  { slug:"brutalism", cat:"visual", zh:"粗野主义", en:"brutalism",
    desc:"故意粗粝、高对比、打破网格，强烈视觉冲击。", made:true,
    thumb:`<svg viewBox="0 0 120 60"><rect x="14" y="8" width="50" height="44" fill="#3a3631"/>
      <rect x="64" y="20" width="42" height="20" fill="#b85c4a"/>
      <rect x="20" y="16" width="30" height="10" fill="#f4f1ea"/></svg>` },
];

/* ---------- 渲染 ---------- */
const $tabs = document.getElementById("tabs");
const $grid = document.getElementById("grid");
const $search = document.getElementById("search-input");

let activeCat = "all";
let keyword = "";

function renderTabs() {
  $tabs.innerHTML = CATEGORIES.map(cat => {
    const count = cat.id === "all"
      ? ENTRIES.length
      : ENTRIES.filter(e => e.cat === cat.id).length;
    return `<button class="tab ${cat.id === activeCat ? "is-active" : ""}" data-cat="${cat.id}" type="button">
      ${cat.name}<span class="tab-count">${count}</span>
    </button>`;
  }).join("");
}

function renderGrid() {
  const list = ENTRIES.filter(e => {
    const catOk = activeCat === "all" || e.cat === activeCat;
    const kw = keyword.trim().toLowerCase();
    const kwOk = !kw || e.zh.toLowerCase().includes(kw) || e.en.toLowerCase().includes(kw) || e.desc.toLowerCase().includes(kw);
    return catOk && kwOk;
  });

  if (list.length === 0) {
    $grid.innerHTML = `<div class="empty">没找到匹配的效果。换个词试试，比如"滚动""弹窗"。</div>`;
    return;
  }

  $grid.innerHTML = list.map(e => {
    const catName = (CATEGORIES.find(c => c.id === e.cat) || {}).name || "";
    if (e.made) {
      return `<a class="card" href="./entries/${e.slug}.html">
        <div class="card-thumb">${e.thumb}</div>
        <div class="card-tag">${catName}</div>
        <h3 class="card-title">${e.zh}</h3>
        <div class="card-en">${e.en}</div>
        <p class="card-desc">${e.desc}</p>
      </a>`;
    }
    return `<div class="card" style="opacity:0.5;cursor:not-allowed" title="这条详情页还在制作中">
      <div class="card-thumb">${e.thumb}</div>
      <div class="card-tag">${catName}</div>
      <h3 class="card-title">${e.zh}</h3>
      <div class="card-en">${e.en}</div>
      <p class="card-desc">${e.desc}<br/><span style="color:var(--ink-3);font-size:11px">（详情页制作中）</span></p>
    </div>`;
  }).join("");
}

$tabs.addEventListener("click", (ev) => {
  const btn = ev.target.closest(".tab");
  if (!btn) return;
  activeCat = btn.dataset.cat;
  renderTabs();
  renderGrid();
});

$search.addEventListener("input", (ev) => {
  keyword = ev.target.value;
  renderGrid();
});

renderTabs();
renderGrid();
