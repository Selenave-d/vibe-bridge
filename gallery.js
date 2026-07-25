/* ============================================================
   vibe-bridge 图鉴 · 总览页引擎
   ⚠️ 本文件由 build.mjs 从 data/entries.json 自动生成，请勿手改。
   改条目请编辑 data/entries.json 后运行 node build.mjs。
   纯静态，无依赖。数据驱动。
   ============================================================ */

/* 一级：大类 */
const DOMAINS = [
  {
    "id": "all",
    "name": "全部",
    "sub": "all",
    "desc": "图鉴全部内容——前端效果、后端术语、设计风格、技术栈、通用报错"
  },
  {
    "id": "fe",
    "name": "前端效果",
    "sub": "fe",
    "desc": "用户能看到的页面长什么样——滚动、弹窗、表单、按钮这些"
  },
  {
    "id": "be",
    "name": "后端术语",
    "sub": "be",
    "desc": "用户看不到的幕后——数据存哪、怎么传、谁能进来、怎么上线"
  },
  {
    "id": "design",
    "name": "设计风格",
    "sub": "design",
    "desc": "整个网站的气质和风格——扁平、拟物、暗色、杂志风"
  },
  {
    "id": "stack",
    "name": "前端技术栈",
    "sub": "stack",
    "desc": "做网页会用到的现成工具——框架、组件、图表、动画库"
  },
  {
    "id": "common",
    "name": "通用报错",
    "sub": "common",
    "desc": "哪都会碰到的——报错、bug、控制台、日志"
  }
];

/* 二级：子类。domain 指它属于哪个大类 */
const CATEGORIES = [
  {
    "id": "scroll",
    "domain": "fe",
    "name": "滚动 / 列表",
    "desc": "列表怎么滚动——刷不完的流、下拉刷新、加载更多"
  },
  {
    "id": "feedback",
    "domain": "fe",
    "name": "反馈 / 提示",
    "desc": "操作后给反馈——提示、弹窗、加载中、进度"
  },
  {
    "id": "form",
    "domain": "fe",
    "name": "表单 / 输入",
    "desc": "填东西的地方——输入框、选择器、开关、日历"
  },
  {
    "id": "nav",
    "domain": "fe",
    "name": "导航 / 结构",
    "desc": "页面怎么组织——标签页、菜单、面包屑、分屏"
  },
  {
    "id": "visual",
    "domain": "fe",
    "name": "视觉 / 细节",
    "desc": "看起来怎么样——阴影、圆角、间距、头像"
  },
  {
    "id": "action",
    "domain": "fe",
    "name": "交互 / 操作",
    "desc": "直接动手操作——拖拽、右键、复制、点开大图"
  },
  {
    "id": "api",
    "domain": "be",
    "name": "接口 / 通信",
    "desc": "前后端怎么传话——你要的数据怎么从服务器拿过来"
  },
  {
    "id": "data",
    "domain": "be",
    "name": "数据存储",
    "desc": "数据存哪儿——数据库、表、字段、缓存"
  },
  {
    "id": "auth",
    "domain": "be",
    "name": "鉴权 / 安全",
    "desc": "谁能进来——登录、记住我、权限、安全"
  },
  {
    "id": "ops",
    "domain": "be",
    "name": "运行 / 部署",
    "desc": "怎么上线——服务器、部署、域名、定时任务"
  },
  {
    "id": "design",
    "domain": "design",
    "name": "整体风格",
    "desc": "整体长什么气质——扁平、拟物、暗色、杂志风"
  },
  {
    "id": "common",
    "domain": "common",
    "name": "通用 / 报错",
    "desc": "到处都会遇到的——报错、bug、控制台、日志"
  },
  {
    "id": "stackframe",
    "domain": "stack",
    "name": "框架基础",
    "desc": "搭项目用什么底子——用什么框架、怎么把项目跑起来"
  },
  {
    "id": "stackui",
    "domain": "stack",
    "name": "UI 组件库",
    "desc": "拿来就能用的现成零件——按钮、表格、弹窗整套做好了的"
  },
  {
    "id": "stackcss",
    "domain": "stack",
    "name": "样式方案",
    "desc": "决定页面长什么样——颜色、大小、排版怎么写"
  },
  {
    "id": "stackchart",
    "domain": "stack",
    "name": "数据可视化",
    "desc": "把数字画成图——柱状图、饼图、折线图"
  },
  {
    "id": "stackanim",
    "domain": "stack",
    "name": "动画 / 动效",
    "desc": "让东西动起来——滑入、弹跳、播放设计师做的动画"
  },
  {
    "id": "stack3d",
    "domain": "stack",
    "name": "3D / WebGL",
    "desc": "网页里能转着看的立体东西——像商品 360° 展示"
  },
  {
    "id": "stackutil",
    "domain": "stack",
    "name": "工具库",
    "desc": "干活的小帮手——发请求、处理日期、检查数据对不对"
  }
];

/* 大类配色：用于卡片 tag 区分 */
const DOMAIN_TAG = {
  "fe": "var(--c-clay)",
  "be": "var(--c-haze)",
  "design": "var(--c-rose)",
  "stack": "var(--c-sage)",
  "common": "var(--c-stone)"
};

/* 条目数据（详情页大字段已剥离，详见 data/entries.json）*/
const ENTRIES = [
  {
    "slug": "infinite-scroll",
    "domain": "fe",
    "cat": "scroll",
    "zh": "无限滚动",
    "en": "infinite scroll",
    "desc": "列表滑到底部，自动加载下一批，不用点'下一页'。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g stroke=\"#6f835a\" stroke-width=\"1.5\" fill=\"#ece6d6\">\n      <rect x=\"14\" y=\"8\" width=\"92\" height=\"10\" rx=\"2\"/><rect x=\"14\" y=\"22\" width=\"92\" height=\"10\" rx=\"2\"/>\n      <rect x=\"14\" y=\"36\" width=\"92\" height=\"10\" rx=\"2\" class=\"anim-fade\"/></g>\n      <path d=\"M60 52 l0 -6 m-4 3 l4 4 l4 -4\" stroke=\"#b07e56\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\"/></svg>"
  },
  {
    "slug": "pull-to-refresh",
    "domain": "fe",
    "cat": "scroll",
    "zh": "下拉刷新",
    "en": "pull-to-refresh",
    "desc": "在顶部往下拽，松手自动刷新当前内容（移动端常见）。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><path d=\"M20 14 Q60 14 100 14\" stroke=\"#dbd3c0\" stroke-width=\"1.5\" fill=\"none\" stroke-dasharray=\"3 3\"/>\n      <g class=\"anim-pull\"><path d=\"M44 20 L60 8 L76 20 Z\" fill=\"none\" stroke=\"#6f835a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></g>\n      <rect x=\"20\" y=\"30\" width=\"80\" height=\"8\" rx=\"2\" fill=\"#ece6d6\" stroke=\"#dbd3c0\" stroke-width=\"1\"/>\n      <rect x=\"20\" y=\"42\" width=\"80\" height=\"8\" rx=\"2\" fill=\"#ece6d6\" stroke=\"#dbd3c0\" stroke-width=\"1\"/></svg>"
  },
  {
    "slug": "skeleton",
    "domain": "fe",
    "cat": "scroll",
    "zh": "骨架屏",
    "en": "skeleton",
    "desc": "内容还在加载时，先显示灰色的、跟内容长得一样的占位块。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g fill=\"#dbd3c0\">\n      <rect x=\"14\" y=\"10\" width=\"40\" height=\"6\" rx=\"2\"/><rect x=\"14\" y=\"22\" width=\"92\" height=\"4\" rx=\"2\"/>\n      <rect x=\"14\" y=\"30\" width=\"80\" height=\"4\" rx=\"2\"/><rect x=\"14\" y=\"42\" width=\"60\" height=\"4\" rx=\"2\" class=\"anim-fade\"/></g></svg>"
  },
  {
    "slug": "virtual-list",
    "domain": "fe",
    "cat": "scroll",
    "zh": "虚拟列表",
    "en": "virtual list",
    "desc": "超长列表的性能优化——只渲染看得见的那几条。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"40\" y=\"6\" width=\"40\" height=\"48\" rx=\"2\" fill=\"none\" stroke=\"#7d90a3\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/>\n      <g fill=\"#ece6d6\" stroke=\"#dbd3c0\"><rect x=\"44\" y=\"10\" width=\"32\" height=\"10\" rx=\"2\"/><rect x=\"44\" y=\"22\" width=\"32\" height=\"10\" rx=\"2\"/><rect x=\"44\" y=\"34\" width=\"32\" height=\"10\" rx=\"2\"/></g></svg>"
  },
  {
    "slug": "back-to-top",
    "domain": "fe",
    "cat": "scroll",
    "zh": "返回顶部",
    "en": "back-to-top",
    "desc": "页面滑下去后，右下角浮出一个'回顶部'按钮。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"6\" width=\"70\" height=\"48\" rx=\"2\" fill=\"#ece6d6\" stroke=\"#dbd3c0\"/>\n      <circle cx=\"100\" cy=\"44\" r=\"12\" fill=\"#6f835a\"/><path d=\"M100 49 L100 39 M96 43 L100 39 L104 43\" stroke=\"#fff\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"
  },
  {
    "slug": "sticky",
    "domain": "fe",
    "cat": "scroll",
    "zh": "吸顶 / 粘性",
    "en": "sticky",
    "desc": "滚动时某个区块固定在顶部，不跟着滚走。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"8\" width=\"92\" height=\"10\" rx=\"2\" fill=\"#6f835a\" opacity=\"0.8\"/>\n      <g stroke=\"#dbd3c0\" fill=\"#ece6d6\"><rect x=\"14\" y=\"22\" width=\"92\" height=\"8\" rx=\"2\"/><rect x=\"14\" y=\"34\" width=\"92\" height=\"8\" rx=\"2\"/><rect x=\"14\" y=\"46\" width=\"92\" height=\"8\" rx=\"2\"/></g></svg>"
  },
  {
    "slug": "toast",
    "domain": "fe",
    "cat": "feedback",
    "zh": "Toast 提示",
    "en": "toast",
    "desc": "屏幕上短暂浮出一条小字提示，过几秒自己消失。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"10\" width=\"92\" height=\"44\" rx=\"2\" fill=\"#ece6d6\" stroke=\"#dbd3c0\"/>\n      <g class=\"anim-fade\"><rect x=\"34\" y=\"24\" width=\"52\" height=\"14\" rx=\"7\" fill=\"#332f28\"/><circle cx=\"42\" cy=\"31\" r=\"2\" fill=\"#6f835a\"/><rect x=\"48\" y=\"29\" width=\"28\" height=\"4\" rx=\"2\" fill=\"#a4937f\"/></g></svg>"
  },
  {
    "slug": "modal",
    "domain": "fe",
    "cat": "feedback",
    "zh": "模态框",
    "en": "modal / dialog",
    "desc": "弹出挡住整个页面的对话框，必须先处理它才能继续。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"8\" y=\"6\" width=\"104\" height=\"48\" rx=\"2\" fill=\"#332f28\" opacity=\"0.25\"/>\n      <rect x=\"30\" y=\"16\" width=\"60\" height=\"30\" rx=\"3\" fill=\"#f6f2e8\" stroke=\"#6f835a\" stroke-width=\"1.5\"/>\n      <rect x=\"36\" y=\"22\" width=\"30\" height=\"4\" rx=\"1\" fill=\"#332f28\"/><rect x=\"36\" y=\"30\" width=\"48\" height=\"3\" rx=\"1\" fill=\"#a4937f\"/>\n      <rect x=\"64\" y=\"38\" width=\"20\" height=\"5\" rx=\"2\" fill=\"#6f835a\"/></svg>"
  },
  {
    "slug": "loading-spinner",
    "domain": "fe",
    "cat": "feedback",
    "zh": "加载转圈",
    "en": "loading spinner",
    "desc": "等待时转圈的图标，告诉用户'正在处理'。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g class=\"anim-spin\"><circle cx=\"60\" cy=\"30\" r=\"14\" fill=\"none\" stroke=\"#dbd3c0\" stroke-width=\"3\"/>\n      <path d=\"M60 16 A14 14 0 0 1 74 30\" fill=\"none\" stroke=\"#6f835a\" stroke-width=\"3\" stroke-linecap=\"round\"/></g></svg>"
  },
  {
    "slug": "progress-bar",
    "domain": "fe",
    "cat": "feedback",
    "zh": "进度条",
    "en": "progress bar",
    "desc": "显示一个任务完成了多少（比如下载到 60%）。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"26\" width=\"92\" height=\"10\" rx=\"5\" fill=\"#ece6d6\" stroke=\"#dbd3c0\"/>\n      <rect x=\"14\" y=\"26\" width=\"55\" height=\"10\" rx=\"5\" fill=\"#6f835a\"/></svg>"
  },
  {
    "slug": "confirm-dialog",
    "domain": "fe",
    "cat": "feedback",
    "zh": "确认框",
    "en": "confirm dialog",
    "desc": "'确定要删除吗？'这种带确定/取消的小框，拦住危险操作。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"8\" y=\"8\" width=\"104\" height=\"44\" rx=\"2\" fill=\"#332f28\" opacity=\"0.18\"/>\n      <rect x=\"30\" y=\"16\" width=\"60\" height=\"28\" rx=\"3\" fill=\"#f6f2e8\" stroke=\"#b07e56\" stroke-width=\"1.5\"/>\n      <rect x=\"36\" y=\"22\" width=\"36\" height=\"3\" rx=\"1\" fill=\"#332f28\"/>\n      <rect x=\"40\" y=\"34\" width=\"16\" height=\"6\" rx=\"2\" fill=\"#dbd3c0\"/><rect x=\"64\" y=\"34\" width=\"16\" height=\"6\" rx=\"2\" fill=\"#b07e56\"/></svg>"
  },
  {
    "slug": "input-validation",
    "domain": "fe",
    "cat": "form",
    "zh": "输入校验",
    "en": "input validation",
    "desc": "填错时当场拦下，红字告诉你哪里不对。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"14\" width=\"92\" height=\"18\" rx=\"2\" fill=\"#f6f2e8\" stroke=\"#b07e56\" stroke-width=\"1.5\"/>\n      <rect x=\"18\" y=\"20\" width=\"40\" height=\"3\" rx=\"1\" fill=\"#a4937f\"/>\n      <text x=\"18\" y=\"44\" font-size=\"7\" fill=\"#b8442c\" font-family=\"sans-serif\">✕ 邮箱格式不对</text></svg>"
  },
  {
    "slug": "select",
    "domain": "fe",
    "cat": "form",
    "zh": "下拉选择器",
    "en": "select / dropdown",
    "desc": "点一下弹出一列选项，选一个，常见于'选择省份'。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"14\" width=\"92\" height=\"16\" rx=\"2\" fill=\"#f6f2e8\" stroke=\"#dbd3c0\" stroke-width=\"1.5\"/>\n      <rect x=\"18\" y=\"20\" width=\"30\" height=\"3\" rx=\"1\" fill=\"#a4937f\"/><path d=\"M98 21 l-4 5 l-4 -5\" fill=\"none\" stroke=\"#6f835a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n      <g fill=\"#ece6d6\" stroke=\"#dbd3c0\"><rect x=\"14\" y=\"32\" width=\"92\" height=\"8\" rx=\"2\"/><rect x=\"14\" y=\"42\" width=\"92\" height=\"8\" rx=\"2\"/></g></svg>"
  },
  {
    "slug": "switch",
    "domain": "fe",
    "cat": "form",
    "zh": "开关",
    "en": "switch / toggle",
    "desc": "拨一下开/关的开关，像手机里的'开启通知'。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"34\" y=\"24\" width=\"52\" height=\"14\" rx=\"7\" fill=\"#6f835a\"/>\n      <circle cx=\"78\" cy=\"31\" r=\"6\" fill=\"#f6f2e8\"/></svg>"
  },
  {
    "slug": "date-picker",
    "domain": "fe",
    "cat": "form",
    "zh": "日期选择器",
    "en": "date picker",
    "desc": "点一下弹出日历，直接选某一天。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"30\" y=\"10\" width=\"60\" height=\"44\" rx=\"2\" fill=\"#f6f2e8\" stroke=\"#6f835a\" stroke-width=\"1.5\"/>\n      <g stroke=\"#dbd3c0\"><line x1=\"30\" y1=\"22\" x2=\"90\" y2=\"22\"/><line x1=\"30\" y1=\"34\" x2=\"90\" y2=\"34\"/></g>\n      <g fill=\"#6f835a\"><circle cx=\"50\" cy=\"40\" r=\"3\"/></g></svg>"
  },
  {
    "slug": "autocomplete",
    "domain": "fe",
    "cat": "form",
    "zh": "自动补全",
    "en": "autocomplete",
    "desc": "输入时自动弹出联想词，比如搜'北'弹出'北京'。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"14\" width=\"92\" height=\"14\" rx=\"2\" fill=\"#f6f2e8\" stroke=\"#dbd3c0\" stroke-width=\"1.5\"/>\n      <rect x=\"18\" y=\"20\" width=\"16\" height=\"3\" rx=\"1\" fill=\"#332f28\"/>\n      <g fill=\"#ece6d6\" stroke=\"#6f835a\"><rect x=\"14\" y=\"30\" width=\"92\" height=\"9\" rx=\"2\"/><rect x=\"14\" y=\"41\" width=\"92\" height=\"9\" rx=\"2\"/></g>\n      <rect x=\"18\" y=\"33\" width=\"20\" height=\"3\" rx=\"1\" fill=\"#6f835a\"/></svg>"
  },
  {
    "slug": "tag-input",
    "domain": "fe",
    "cat": "form",
    "zh": "标签输入",
    "en": "tag input",
    "desc": "输入回车变成一个个标签，像给文章加关键词。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"22\" width=\"92\" height=\"20\" rx=\"2\" fill=\"#f6f2e8\" stroke=\"#dbd3c0\" stroke-width=\"1.5\"/>\n      <g fill=\"#6f835a\" opacity=\"0.7\"><rect x=\"18\" y=\"28\" width=\"22\" height=\"8\" rx=\"4\"/><rect x=\"44\" y=\"28\" width=\"26\" height=\"8\" rx=\"4\"/></g>\n      <rect x=\"74\" y=\"30\" width=\"1.5\" height=\"5\" fill=\"#332f28\"/></svg>"
  },
  {
    "slug": "tabs",
    "domain": "fe",
    "cat": "nav",
    "zh": "标签页",
    "en": "tabs",
    "desc": "顶部几个标签，点哪个就显示哪块内容。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g fill=\"#ece6d6\" stroke=\"#dbd3c0\"><rect x=\"14\" y=\"14\" width=\"24\" height=\"10\" rx=\"2\"/><rect x=\"40\" y=\"14\" width=\"24\" height=\"10\" rx=\"2\"/></g>\n      <rect x=\"14\" y=\"24\" width=\"76\" height=\"2\" fill=\"#6f835a\"/><rect x=\"14\" y=\"28\" width=\"76\" height=\"24\" rx=\"2\" fill=\"#ece6d6\" stroke=\"#dbd3c0\"/></svg>"
  },
  {
    "slug": "breadcrumb",
    "domain": "fe",
    "cat": "nav",
    "zh": "面包屑",
    "en": "breadcrumb",
    "desc": "'首页 > 分类 > 详情'这种显示当前位置的路径。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g fill=\"#a4937f\"><rect x=\"14\" y=\"28\" width=\"20\" height=\"4\" rx=\"2\"/><rect x=\"42\" y=\"28\" width=\"20\" height=\"4\" rx=\"2\"/><rect x=\"70\" y=\"28\" width=\"28\" height=\"4\" rx=\"2\" fill=\"#332f28\"/></g>\n      <g stroke=\"#c49889\" stroke-width=\"1.2\" fill=\"none\"><path d=\"M37 30 l4 0 M65 30 l4 0\"/></g></svg>"
  },
  {
    "slug": "drawer",
    "domain": "fe",
    "cat": "nav",
    "zh": "抽屉菜单",
    "en": "drawer / sidebar",
    "desc": "点一下从屏幕侧边滑出来的菜单，盖在主页面上。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"8\" width=\"92\" height=\"44\" rx=\"2\" fill=\"#332f28\" opacity=\"0.2\"/>\n      <rect x=\"14\" y=\"8\" width=\"40\" height=\"44\" rx=\"2\" fill=\"#f6f2e8\" stroke=\"#6f835a\" stroke-width=\"1.5\"/>\n      <g fill=\"#a4937f\"><rect x=\"20\" y=\"16\" width=\"28\" height=\"3\" rx=\"1\"/><rect x=\"20\" y=\"24\" width=\"28\" height=\"3\" rx=\"1\"/><rect x=\"20\" y=\"32\" width=\"28\" height=\"3\" rx=\"1\"/></g></svg>"
  },
  {
    "slug": "bottom-nav",
    "domain": "fe",
    "cat": "nav",
    "zh": "底部导航",
    "en": "bottom nav",
    "desc": "手机 App 底部那几个图标 tab（首页/发现/我的）。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"8\" width=\"92\" height=\"40\" rx=\"2\" fill=\"#ece6d6\" stroke=\"#dbd3c0\"/>\n      <g fill=\"#6f835a\"><circle cx=\"38\" cy=\"44\" r=\"3\"/></g>\n      <g fill=\"#a4937f\"><circle cx=\"60\" cy=\"44\" r=\"3\"/><circle cx=\"82\" cy=\"44\" r=\"3\"/></g>\n      <line x1=\"14\" y1=\"38\" x2=\"106\" y2=\"38\" stroke=\"#dbd3c0\"/></svg>"
  },
  {
    "slug": "accordion",
    "domain": "fe",
    "cat": "nav",
    "zh": "手风琴",
    "en": "accordion",
    "desc": "点开一个、收起其他的折叠面板，像 FAQ 问答列表。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g stroke=\"#dbd3c0\" fill=\"#ece6d6\"><rect x=\"14\" y=\"10\" width=\"92\" height=\"10\" rx=\"2\"/><rect x=\"14\" y=\"40\" width=\"92\" height=\"10\" rx=\"2\"/></g>\n      <rect x=\"14\" y=\"22\" width=\"92\" height=\"16\" rx=\"2\" fill=\"#f6f2e8\" stroke=\"#6f835a\" stroke-width=\"1.5\"/>\n      <path d=\"M20 28 l4 4 l4 -4 M20 34 l4 -4 l4 4\" stroke=\"#6f835a\" stroke-width=\"1.2\" fill=\"none\"/></svg>"
  },
  {
    "slug": "card-shadow",
    "domain": "fe",
    "cat": "visual",
    "zh": "卡片阴影",
    "en": "card shadow",
    "desc": "给方块加投影，让它有'浮起来'的层次感。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"30\" y=\"14\" width=\"60\" height=\"32\" rx=\"3\" fill=\"#f6f2e8\" stroke=\"#6f835a\" stroke-width=\"1.5\"/>\n      <rect x=\"34\" y=\"18\" width=\"52\" height=\"32\" rx=\"3\" fill=\"#332f28\" opacity=\"0.12\"/></svg>"
  },
  {
    "slug": "gradient",
    "domain": "fe",
    "cat": "visual",
    "zh": "渐变",
    "en": "gradient",
    "desc": "颜色从一种平滑过渡到另一种，不是纯色块。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><defs><linearGradient id=\"g1\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#c49889\"/><stop offset=\"1\" stop-color=\"#6f835a\"/></linearGradient></defs>\n      <rect x=\"14\" y=\"14\" width=\"92\" height=\"32\" rx=\"3\" fill=\"url(#g1)\"/></svg>"
  },
  {
    "slug": "hover-effect",
    "domain": "fe",
    "cat": "visual",
    "zh": "悬浮效果",
    "en": "hover effect",
    "desc": "鼠标移到卡片上，它轻轻浮起、出现阴影（桌面端）。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"20\" y=\"22\" width=\"36\" height=\"24\" rx=\"2\" fill=\"#ece6d6\" stroke=\"#dbd3c0\"/>\n      <rect x=\"64\" y=\"16\" width=\"36\" height=\"24\" rx=\"2\" fill=\"#f6f2e8\" stroke=\"#6f835a\" stroke-width=\"1.5\"/>\n      <rect x=\"68\" y=\"20\" width=\"36\" height=\"24\" rx=\"2\" fill=\"#332f28\" opacity=\"0.12\"/>\n      <path d=\"M56 34 l6 0 M60 31 l4 4 l-4 4\" stroke=\"#6f835a\" stroke-width=\"1.2\" fill=\"none\" stroke-linecap=\"round\"/></svg>"
  },
  {
    "slug": "drag-reorder",
    "domain": "fe",
    "cat": "action",
    "zh": "拖拽排序",
    "en": "drag-to-reorder",
    "desc": "按住一项拖到新位置，列表顺序就变了。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g stroke=\"#dbd3c0\" fill=\"#ece6d6\"><rect x=\"14\" y=\"10\" width=\"80\" height=\"10\" rx=\"2\"/><rect x=\"14\" y=\"38\" width=\"80\" height=\"10\" rx=\"2\"/></g>\n      <g class=\"anim-rise\"><rect x=\"22\" y=\"24\" width=\"72\" height=\"12\" rx=\"2\" fill=\"#f6f2e8\" stroke=\"#6f835a\" stroke-width=\"1.5\"/>\n      <g fill=\"#6f835a\"><circle cx=\"28\" cy=\"30\" r=\"1\"/><circle cx=\"28\" cy=\"33\" r=\"1\"/><circle cx=\"32\" cy=\"30\" r=\"1\"/><circle cx=\"32\" cy=\"33\" r=\"1\"/></g></g></svg>"
  },
  {
    "slug": "context-menu",
    "domain": "fe",
    "cat": "action",
    "zh": "右键菜单",
    "en": "context menu",
    "desc": "右键点一下弹出的操作菜单（复制/粘贴/删除）。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"20\" y=\"8\" width=\"60\" height=\"44\" rx=\"2\" fill=\"#ece6d6\" stroke=\"#dbd3c0\"/>\n      <g fill=\"#f6f2e8\" stroke=\"#6f835a\" stroke-width=\"1.5\"><rect x=\"50\" y=\"18\" width=\"50\" height=\"30\" rx=\"2\"/></g>\n      <g fill=\"#a4937f\"><rect x=\"54\" y=\"24\" width=\"30\" height=\"2.5\"/><rect x=\"54\" y=\"30\" width=\"30\" height=\"2.5\"/><rect x=\"54\" y=\"36\" width=\"30\" height=\"2.5\"/></g></svg>"
  },
  {
    "slug": "copy-clipboard",
    "domain": "fe",
    "cat": "action",
    "zh": "复制到剪贴板",
    "en": "copy-to-clipboard",
    "desc": "点一个按钮，就把指定文字复制走了。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"24\" y=\"14\" width=\"40\" height=\"34\" rx=\"2\" fill=\"#ece6d6\" stroke=\"#dbd3c0\"/>\n      <rect x=\"32\" y=\"10\" width=\"40\" height=\"8\" rx=\"2\" fill=\"#f6f2e8\" stroke=\"#6f835a\" stroke-width=\"1.5\"/>\n      <rect x=\"72\" y=\"30\" width=\"32\" height=\"14\" rx=\"2\" fill=\"#6f835a\"/><rect x=\"80\" y=\"36\" width=\"16\" height=\"2\" fill=\"#fff\"/></svg>"
  },
  {
    "slug": "lightbox",
    "domain": "fe",
    "cat": "action",
    "zh": "灯箱预览",
    "en": "lightbox",
    "desc": "点小图，弹出大图占满屏幕，点空白关闭。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"#332f28\" opacity=\"0.3\"/>\n      <rect x=\"36\" y=\"8\" width=\"48\" height=\"44\" rx=\"2\" fill=\"#f6f2e8\" stroke=\"#6f835a\" stroke-width=\"1.5\"/>\n      <circle cx=\"60\" cy=\"30\" r=\"10\" fill=\"#c49889\"/><path d=\"M44 12 l4 4 M76 12 l-4 4 M44 48 l4 -4 M76 48 l-4 -4\" stroke=\"#f6f2e8\" stroke-width=\"1.5\"/></svg>"
  },
  {
    "slug": "pagination",
    "domain": "fe",
    "cat": "scroll",
    "zh": "分页",
    "en": "pagination",
    "desc": "底部有'1 2 3 … 下一页'按钮，要点才翻页。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g fill=\"#ece6d6\" stroke=\"#dbd3c0\"><rect x=\"14\" y=\"26\" width=\"14\" height=\"14\" rx=\"2\"/><rect x=\"32\" y=\"26\" width=\"14\" height=\"14\" rx=\"2\"/></g>\n      <rect x=\"50\" y=\"26\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#6f835a\"/><text x=\"57\" y=\"36\" font-size=\"9\" fill=\"#fff\" font-family=\"sans-serif\">3</text>\n      <g fill=\"#ece6d6\" stroke=\"#dbd3c0\"><rect x=\"68\" y=\"26\" width=\"14\" height=\"14\" rx=\"2\"/><rect x=\"86\" y=\"26\" width=\"14\" height=\"14\" rx=\"2\"/></g></svg>"
  },
  {
    "slug": "empty-state",
    "domain": "fe",
    "cat": "scroll",
    "zh": "空状态",
    "en": "empty state",
    "desc": "列表没数据时显示的'暂无内容'插画提示。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"8\" width=\"92\" height=\"44\" rx=\"3\" fill=\"#ece6d6\" stroke=\"#dbd3c0\" stroke-dasharray=\"4 3\"/>\n      <rect x=\"46\" y=\"20\" width=\"28\" height=\"14\" rx=\"2\" fill=\"#c49889\" opacity=\"0.6\"/>\n      <rect x=\"40\" y=\"38\" width=\"40\" height=\"3\" rx=\"1\" fill=\"#a4937f\"/></svg>"
  },
  {
    "slug": "badge",
    "domain": "fe",
    "cat": "feedback",
    "zh": "徽标",
    "en": "badge",
    "desc": "图标右上角的小红点，表示'有新的'。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"40\" y=\"20\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#7d90a3\"/>\n      <circle cx=\"66\" cy=\"20\" r=\"5\" fill=\"#b8442c\"/></svg>"
  },
  {
    "slug": "badge-count",
    "domain": "fe",
    "cat": "feedback",
    "zh": "数字徽标",
    "en": "badge count",
    "desc": "图标右上角的数字，表示有几条未读。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"40\" y=\"20\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#7d90a3\"/>\n      <circle cx=\"66\" cy=\"20\" r=\"8\" fill=\"#b8442c\"/><text x=\"66\" y=\"23\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-family=\"sans-serif\">9</text></svg>"
  },
  {
    "slug": "tooltip",
    "domain": "fe",
    "cat": "feedback",
    "zh": "工具提示",
    "en": "tooltip",
    "desc": "鼠标悬停时弹出的小气泡说明。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"36\" y=\"34\" width=\"48\" height=\"10\" rx=\"3\" fill=\"#332f28\"/>\n      <path d=\"M56 34 l4 -6 l4 6\" fill=\"#332f28\"/>\n      <rect x=\"44\" y=\"38\" width=\"32\" height=\"2\" fill=\"#a4937f\"/></svg>"
  },
  {
    "slug": "steps",
    "domain": "fe",
    "cat": "feedback",
    "zh": "步骤条",
    "en": "steps",
    "desc": "显示'第几步/共几步'的进度导航（如注册流程）。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><circle cx=\"24\" cy=\"30\" r=\"7\" fill=\"#6f835a\"/><path d=\"M31 30 l28 0\" stroke=\"#6f835a\" stroke-width=\"2\"/>\n      <circle cx=\"60\" cy=\"30\" r=\"7\" fill=\"#6f835a\"/><path d=\"M67 30 l28 0\" stroke=\"#dbd3c0\" stroke-width=\"2\"/>\n      <circle cx=\"96\" cy=\"30\" r=\"7\" fill=\"none\" stroke=\"#dbd3c0\" stroke-width=\"2\"/></svg>"
  },
  {
    "slug": "btn-loading",
    "domain": "fe",
    "cat": "feedback",
    "zh": "按钮加载",
    "en": "button loading",
    "desc": "点按钮后，按钮变成转圈+禁用，表示正在处理。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"34\" y=\"22\" width=\"52\" height=\"18\" rx=\"3\" fill=\"#6f835a\"/>\n      <g class=\"anim-spin\"><circle cx=\"46\" cy=\"31\" r=\"4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\"/></g>\n      <rect x=\"56\" y=\"29\" width=\"20\" height=\"3\" rx=\"1\" fill=\"#fff\"/></svg>"
  },
  {
    "slug": "placeholder",
    "domain": "fe",
    "cat": "form",
    "zh": "占位符",
    "en": "placeholder",
    "desc": "输入框里灰色的提示文字，输入就消失。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"22\" width=\"92\" height=\"18\" rx=\"2\" fill=\"#f6f2e8\" stroke=\"#dbd3c0\" stroke-width=\"1.5\"/>\n      <rect x=\"20\" y=\"29\" width=\"48\" height=\"3\" rx=\"1\" fill=\"#c49889\" opacity=\"0.7\"/></svg>"
  },
  {
    "slug": "search-box",
    "domain": "fe",
    "cat": "form",
    "zh": "搜索框",
    "en": "search box",
    "desc": "带放大镜图标的输入框，专门用来搜索。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"22\" width=\"92\" height=\"18\" rx=\"9\" fill=\"#f6f2e8\" stroke=\"#dbd3c0\" stroke-width=\"1.5\"/>\n      <circle cx=\"26\" cy=\"31\" r=\"3\" fill=\"none\" stroke=\"#6f835a\" stroke-width=\"1.5\"/><path d=\"M28 33 l3 3\" stroke=\"#6f835a\" stroke-width=\"1.5\"/>\n      <rect x=\"40\" y=\"29\" width=\"40\" height=\"3\" rx=\"1\" fill=\"#a4937f\"/></svg>"
  },
  {
    "slug": "range-slider",
    "domain": "fe",
    "cat": "form",
    "zh": "范围滑块",
    "en": "range slider",
    "desc": "拖动圆点选一个数值范围（如价格 100-500）。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><path d=\"M18 30 l84 0\" stroke=\"#dbd3c0\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n      <path d=\"M38 30 l32 0\" stroke=\"#6f835a\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n      <circle cx=\"38\" cy=\"30\" r=\"6\" fill=\"#f6f2e8\" stroke=\"#6f835a\" stroke-width=\"2\"/><circle cx=\"70\" cy=\"30\" r=\"6\" fill=\"#f6f2e8\" stroke=\"#6f835a\" stroke-width=\"2\"/></svg>"
  },
  {
    "slug": "radio",
    "domain": "fe",
    "cat": "form",
    "zh": "单选",
    "en": "radio",
    "desc": "几个选项里只能选一个（圆圈，选中是实心点）。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><circle cx=\"26\" cy=\"30\" r=\"7\" fill=\"none\" stroke=\"#6f835a\" stroke-width=\"1.8\"/><circle cx=\"26\" cy=\"30\" r=\"3\" fill=\"#6f835a\"/>\n      <rect x=\"40\" y=\"28\" width=\"28\" height=\"3\" rx=\"1\" fill=\"#a4937f\"/>\n      <circle cx=\"80\" cy=\"30\" r=\"7\" fill=\"none\" stroke=\"#dbd3c0\" stroke-width=\"1.8\"/><rect x=\"94\" y=\"28\" width=\"20\" height=\"3\" rx=\"1\" fill=\"#c49889\"/></svg>"
  },
  {
    "slug": "checkbox",
    "domain": "fe",
    "cat": "form",
    "zh": "复选框",
    "en": "checkbox",
    "desc": "可以勾选多个的方框（打勾表示选中）。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"20\" y=\"22\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#6f835a\"/><path d=\"M24 29 l3 3 l5 -6\" stroke=\"#fff\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n      <rect x=\"40\" y=\"28\" width=\"28\" height=\"3\" rx=\"1\" fill=\"#a4937f\"/>\n      <rect x=\"78\" y=\"22\" width=\"14\" height=\"14\" rx=\"2\" fill=\"none\" stroke=\"#dbd3c0\" stroke-width=\"1.8\"/><rect x=\"98\" y=\"28\" width=\"20\" height=\"3\" rx=\"1\" fill=\"#c49889\"/></svg>"
  },
  {
    "slug": "input-number",
    "domain": "fe",
    "cat": "form",
    "zh": "计数器",
    "en": "input number",
    "desc": "带 +/- 按钮的数字输入框，用来选数量。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"30\" y=\"22\" width=\"60\" height=\"18\" rx=\"2\" fill=\"#f6f2e8\" stroke=\"#dbd3c0\" stroke-width=\"1.5\"/>\n      <rect x=\"30\" y=\"22\" width=\"16\" height=\"18\" fill=\"#ece6d6\" stroke=\"#dbd3c0\"/><path d=\"M38 30 l-4 0 m2 -2 l0 4\" stroke=\"#332f28\" stroke-width=\"1.5\"/>\n      <text x=\"60\" y=\"35\" font-size=\"10\" fill=\"#332f28\" text-anchor=\"middle\" font-family=\"sans-serif\">2</text>\n      <rect x=\"74\" y=\"22\" width=\"16\" height=\"18\" fill=\"#ece6d6\" stroke=\"#dbd3c0\"/><path d=\"M82 30 l4 0 m-2 -2 l0 4\" stroke=\"#332f28\" stroke-width=\"1.5\"/></svg>"
  },
  {
    "slug": "file-upload",
    "domain": "fe",
    "cat": "form",
    "zh": "文件上传",
    "en": "file upload",
    "desc": "拖拽或点击选择文件的上传区域。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"10\" width=\"92\" height=\"40\" rx=\"3\" fill=\"#f6f2e8\" stroke=\"#6f835a\" stroke-width=\"1.5\" stroke-dasharray=\"5 3\"/>\n      <path d=\"M60 18 l0 14 m-6 -8 l6 -6 l6 6\" stroke=\"#6f835a\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n      <rect x=\"40\" y=\"36\" width=\"40\" height=\"3\" rx=\"1\" fill=\"#a4937f\"/></svg>"
  },
  {
    "slug": "carousel",
    "domain": "fe",
    "cat": "nav",
    "zh": "轮播",
    "en": "carousel",
    "desc": "图片/卡片自动或手动左右切换的横排（banner 常用）。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"20\" y=\"14\" width=\"80\" height=\"32\" rx=\"2\" fill=\"#c49889\"/>\n      <path d=\"M14 30 l-4 0 m2 -2 l-2 2 l2 2 M106 30 l4 0 m-2 -2 l2 2 l-2 2\" stroke=\"#6f835a\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\"/>\n      <g fill=\"#6f835a\"><circle cx=\"56\" cy=\"50\" r=\"2\"/><circle cx=\"62\" cy=\"50\" r=\"2\" opacity=\"0.4\"/><circle cx=\"68\" cy=\"50\" r=\"2\" opacity=\"0.4\"/></g></svg>"
  },
  {
    "slug": "dropdown-menu",
    "domain": "fe",
    "cat": "nav",
    "zh": "下拉菜单",
    "en": "dropdown menu",
    "desc": "点按钮，下方弹出一列操作选项。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"34\" y=\"14\" width=\"52\" height=\"14\" rx=\"2\" fill=\"#6f835a\"/>\n      <path d=\"M76 20 l-4 4 l-4 -4\" stroke=\"#fff\" stroke-width=\"1.5\" fill=\"none\"/>\n      <g fill=\"#ece6d6\" stroke=\"#dbd3c0\"><rect x=\"34\" y=\"30\" width=\"52\" height=\"8\" rx=\"1\"/><rect x=\"34\" y=\"40\" width=\"52\" height=\"8\" rx=\"1\"/></g></svg>"
  },
  {
    "slug": "side-nav",
    "domain": "fe",
    "cat": "nav",
    "zh": "侧边导航",
    "en": "side navigation",
    "desc": "页面左侧常驻的垂直导航菜单（后台常见）。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"8\" width=\"26\" height=\"44\" rx=\"2\" fill=\"#332f28\" opacity=\"0.85\"/>\n      <g fill=\"#a4937f\"><rect x=\"18\" y=\"14\" width=\"18\" height=\"3\" rx=\"1\"/><rect x=\"18\" y=\"22\" width=\"18\" height=\"3\" rx=\"1\" fill=\"#6f835a\"/></g>\n      <rect x=\"44\" y=\"8\" width=\"62\" height=\"44\" rx=\"2\" fill=\"#ece6d6\" stroke=\"#dbd3c0\"/></svg>"
  },
  {
    "slug": "split-pane",
    "domain": "fe",
    "cat": "nav",
    "zh": "分屏面板",
    "en": "split pane",
    "desc": "左右两块区域，中间可拖动调整宽度。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"8\" width=\"40\" height=\"44\" rx=\"2\" fill=\"#ece6d6\" stroke=\"#dbd3c0\"/>\n      <rect x=\"56\" y=\"8\" width=\"4\" height=\"44\" fill=\"#6f835a\"/><circle cx=\"58\" cy=\"30\" r=\"2\" fill=\"#332f28\"/>\n      <rect x=\"62\" y=\"8\" width=\"44\" height=\"44\" rx=\"2\" fill=\"#f6f2e8\" stroke=\"#dbd3c0\"/></svg>"
  },
  {
    "slug": "border-radius",
    "domain": "fe",
    "cat": "visual",
    "zh": "圆角",
    "en": "border radius",
    "desc": "方块四角变圆润，不像直角那么硬。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"20\" y=\"14\" width=\"36\" height=\"32\" fill=\"#ece6d6\" stroke=\"#dbd3c0\"/>\n      <rect x=\"64\" y=\"14\" width=\"36\" height=\"32\" rx=\"8\" fill=\"#6f835a\" opacity=\"0.8\"/></svg>"
  },
  {
    "slug": "spacing",
    "domain": "fe",
    "cat": "visual",
    "zh": "间距",
    "en": "spacing",
    "desc": "元素之间留白的距离，影响呼吸感。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"20\" y=\"22\" width=\"20\" height=\"16\" rx=\"2\" fill=\"#6f835a\" opacity=\"0.7\"/>\n      <rect x=\"50\" y=\"22\" width=\"20\" height=\"16\" rx=\"2\" fill=\"#6f835a\" opacity=\"0.7\"/>\n      <rect x=\"80\" y=\"22\" width=\"20\" height=\"16\" rx=\"2\" fill=\"#6f835a\" opacity=\"0.7\"/>\n      <path d=\"M40 44 l10 0\" stroke=\"#b07e56\" stroke-width=\"1\" stroke-dasharray=\"2 1\"/></svg>"
  },
  {
    "slug": "avatar",
    "domain": "fe",
    "cat": "visual",
    "zh": "头像",
    "en": "avatar",
    "desc": "用户头像——圆形或方形的图片占位。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><circle cx=\"60\" cy=\"30\" r=\"16\" fill=\"#c49889\" stroke=\"#6f835a\" stroke-width=\"1.5\"/>\n      <circle cx=\"60\" cy=\"26\" r=\"5\" fill=\"#f6f2e8\"/><path d=\"M50 40 Q60 32 70 40\" fill=\"#f6f2e8\"/></svg>"
  },
  {
    "slug": "flat-design",
    "domain": "design",
    "cat": "design",
    "zh": "扁平化",
    "en": "flat design",
    "desc": "去掉阴影和质感，纯色块+简单图标，干净利落。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"12\" width=\"44\" height=\"36\" rx=\"2\" fill=\"#5b8def\"/><rect x=\"62\" y=\"12\" width=\"44\" height=\"36\" rx=\"2\" fill=\"#c9a89b\"/><circle cx=\"36\" cy=\"30\" r=\"9\" fill=\"#fff\"/><rect x=\"72\" y=\"24\" width=\"24\" height=\"4\" fill=\"#fff\"/><rect x=\"72\" y=\"32\" width=\"16\" height=\"4\" fill=\"#fff\" opacity=\"0.7\"/></svg>"
  },
  {
    "slug": "skeuomorphism",
    "domain": "design",
    "cat": "design",
    "zh": "拟物",
    "en": "skeuomorphism",
    "desc": "模仿真实材质（皮革/金属/纸张），有质感有细节。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><defs><linearGradient id=\"sk1\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a87a54\"/><stop offset=\"1\" stop-color=\"#6b4a2e\"/></linearGradient></defs><rect x=\"24\" y=\"18\" width=\"72\" height=\"24\" rx=\"4\" fill=\"url(#sk1)\" stroke=\"#4a3018\" stroke-width=\"1\"/><rect x=\"28\" y=\"21\" width=\"64\" height=\"3\" rx=\"1\" fill=\"#fff\" opacity=\"0.25\"/><text x=\"60\" y=\"34\" font-family=\"Georgia\" font-size=\"11\" fill=\"#f0d8b8\" text-anchor=\"middle\" font-weight=\"bold\">确认</text></svg>"
  },
  {
    "slug": "neumorphism",
    "domain": "design",
    "cat": "design",
    "zh": "新拟态",
    "en": "neumorphism",
    "desc": "元素从背景'凸出'或'凹下'，柔和的双向阴影。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"#e8e6e0\"/><circle cx=\"38\" cy=\"30\" r=\"16\" fill=\"#e8e6e0\" stroke=\"#c5c2ba\" stroke-width=\"6\" opacity=\"0.6\"/><circle cx=\"82\" cy=\"30\" r=\"16\" fill=\"#e8e6e0\" stroke=\"#fbfbf6\" stroke-width=\"6\" opacity=\"0.8\"/></svg>"
  },
  {
    "slug": "minimalism",
    "domain": "design",
    "cat": "design",
    "zh": "极简",
    "en": "minimalism",
    "desc": "大量留白，只保留最核心元素，少即是多。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"#fff\"/><rect x=\"44\" y=\"26\" width=\"32\" height=\"2\" fill=\"#3a3631\"/><circle cx=\"60\" cy=\"36\" r=\"1.5\" fill=\"#9a9389\"/></svg>"
  },
  {
    "slug": "dark-mode",
    "domain": "design",
    "cat": "design",
    "zh": "暗色模式",
    "en": "dark mode",
    "desc": "深色背景+浅色文字，护眼、省电、有科技感。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"#1e1e1e\"/><rect x=\"18\" y=\"16\" width=\"28\" height=\"3\" fill=\"#fff\"/><rect x=\"18\" y=\"24\" width=\"44\" height=\"2\" fill=\"#9a9389\"/><rect x=\"18\" y=\"30\" width=\"38\" height=\"2\" fill=\"#9a9389\"/><circle cx=\"92\" cy=\"38\" r=\"6\" fill=\"#7d8b6e\"/></svg>"
  },
  {
    "slug": "editorial",
    "domain": "design",
    "cat": "design",
    "zh": "杂志风",
    "en": "editorial",
    "desc": "像杂志排版，大标题+分栏+图文混排，有阅读节奏。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"#faf8f3\"/><rect x=\"14\" y=\"10\" width=\"3\" height=\"40\" fill=\"#3a3631\"/><text x=\"22\" y=\"22\" font-family=\"Georgia\" font-size=\"11\" fill=\"#3a3631\" font-weight=\"bold\">Aa</text><rect x=\"22\" y=\"28\" width=\"34\" height=\"1.5\" fill=\"#9a9389\"/><rect x=\"22\" y=\"33\" width=\"28\" height=\"1.5\" fill=\"#c9a89b\"/><rect x=\"64\" y=\"14\" width=\"42\" height=\"28\" fill=\"#c9a89b\"/></svg>"
  },
  {
    "slug": "card-layout",
    "domain": "design",
    "cat": "design",
    "zh": "卡片式布局",
    "en": "card layout",
    "desc": "内容切成一个个独立卡片，整齐排列、各自独立。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g><rect x=\"14\" y=\"12\" width=\"28\" height=\"36\" rx=\"3\" fill=\"#fff\" stroke=\"#e0d8c8\"/><rect x=\"46\" y=\"12\" width=\"28\" height=\"36\" rx=\"3\" fill=\"#fff\" stroke=\"#e0d8c8\"/><rect x=\"78\" y=\"12\" width=\"28\" height=\"36\" rx=\"3\" fill=\"#fff\" stroke=\"#e0d8c8\"/></g><rect x=\"18\" y=\"16\" width=\"20\" height=\"10\" fill=\"#7d8b6e\" opacity=\"0.6\"/><rect x=\"50\" y=\"16\" width=\"20\" height=\"10\" fill=\"#c9a89b\"/><rect x=\"82\" y=\"16\" width=\"20\" height=\"10\" fill=\"#8a9aa8\"/></svg>"
  },
  {
    "slug": "brutalism",
    "domain": "design",
    "cat": "design",
    "zh": "粗野主义",
    "en": "brutalism",
    "desc": "故意粗粝、高对比、打破网格，强烈视觉冲击。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"#fff200\"/><rect x=\"10\" y=\"14\" width=\"48\" height=\"18\" fill=\"#000\"/><rect x=\"42\" y=\"30\" width=\"40\" height=\"14\" fill=\"#ff3c00\" stroke=\"#000\" stroke-width=\"1.5\" transform=\"rotate(-3 62 37)\"/><text x=\"14\" y=\"26\" font-family=\"monospace\" font-size=\"9\" fill=\"#fff200\" font-weight=\"bold\">NO</text></svg>"
  },
  {
    "slug": "api",
    "domain": "be",
    "cat": "api",
    "zh": "API（接口）",
    "en": "API",
    "desc": "程序之间对话的窗口，你的前端通过它向后端要数据。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"10\" y=\"22\" width=\"32\" height=\"20\" rx=\"2\" fill=\"#ece6d6\" stroke=\"#7d90a3\" stroke-width=\"1.5\"/>\n      <rect x=\"78\" y=\"22\" width=\"32\" height=\"20\" rx=\"2\" fill=\"#7d90a3\" opacity=\"0.85\"/>\n      <path d=\"M44 32 l32 0 M70 28 l4 4 l-4 4\" stroke=\"#6f835a\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\"/></svg>"
  },
  {
    "slug": "rest",
    "domain": "be",
    "cat": "api",
    "zh": "REST",
    "en": "REST",
    "desc": "一种组织 API 的常见约定，按'地址 + 动作'把接口分好类。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g fill=\"#ece6d6\" stroke=\"#7d90a3\" stroke-width=\"1.2\"><rect x=\"10\" y=\"14\" width=\"100\" height=\"9\" rx=\"1\"/><rect x=\"10\" y=\"26\" width=\"100\" height=\"9\" rx=\"1\"/><rect x=\"10\" y=\"38\" width=\"100\" height=\"9\" rx=\"1\"/></g>\n      <text x=\"16\" y=\"21\" font-size=\"6\" fill=\"#332f28\" font-family=\"monospace\">GET /users</text>\n      <text x=\"16\" y=\"33\" font-size=\"6\" fill=\"#332f28\" font-family=\"monospace\">POST /users</text>\n      <text x=\"16\" y=\"45\" font-size=\"6\" fill=\"#332f28\" font-family=\"monospace\">DELETE /users/1</text></svg>"
  },
  {
    "slug": "http-methods",
    "domain": "be",
    "cat": "api",
    "zh": "HTTP 方法",
    "en": "GET / POST",
    "desc": "告诉服务器这次想干嘛——GET 拿数据，POST 交数据。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"10\" y=\"20\" width=\"28\" height=\"20\" rx=\"2\" fill=\"#ece6d6\" stroke=\"#7d90a3\" stroke-width=\"1.5\"/>\n      <rect x=\"82\" y=\"20\" width=\"28\" height=\"20\" rx=\"2\" fill=\"#7d90a3\" opacity=\"0.85\"/>\n      <path d=\"M40 26 l40 0 M76 24 l4 4 l-4 4\" stroke=\"#6f835a\" stroke-width=\"1.4\" fill=\"none\"/><text x=\"52\" y=\"22\" font-size=\"6\" fill=\"#6f835a\" font-family=\"monospace\">GET</text>\n      <path d=\"M80 36 l-40 0 M44 34 l-4 4 l4 4\" stroke=\"#b07e56\" stroke-width=\"1.4\" fill=\"none\"/><text x=\"48\" y=\"44\" font-size=\"6\" fill=\"#b07e56\" font-family=\"monospace\">POST</text></svg>"
  },
  {
    "slug": "request-response",
    "domain": "be",
    "cat": "api",
    "zh": "请求 / 响应",
    "en": "request / response",
    "desc": "你发给后端一条消息（请求），后端回你一条（响应）。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"10\" y=\"22\" width=\"28\" height=\"16\" rx=\"2\" fill=\"#ece6d6\" stroke=\"#7d90a3\" stroke-width=\"1.4\"/>\n      <rect x=\"82\" y=\"22\" width=\"28\" height=\"16\" rx=\"2\" fill=\"#7d90a3\" opacity=\"0.85\"/>\n      <path d=\"M40 28 l40 0 M76 26 l4 2 l-4 2\" stroke=\"#6f835a\" stroke-width=\"1.4\" fill=\"none\"/>\n      <path d=\"M80 34 l-40 0 M44 32 l-4 2 l4 2\" stroke=\"#b07e56\" stroke-width=\"1.4\" fill=\"none\"/></svg>"
  },
  {
    "slug": "status-code",
    "domain": "be",
    "cat": "api",
    "zh": "状态码",
    "en": "status code",
    "desc": "响应里带的'结果标签'——2xx 成功，4xx 你错了，5xx 后端崩了。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"10\" y=\"24\" width=\"30\" height=\"14\" rx=\"2\" fill=\"#6f835a\"/><text x=\"25\" y=\"34\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-family=\"monospace\">200</text>\n      <rect x=\"45\" y=\"24\" width=\"30\" height=\"14\" rx=\"2\" fill=\"#b99b60\"/><text x=\"60\" y=\"34\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-family=\"monospace\">404</text>\n      <rect x=\"80\" y=\"24\" width=\"30\" height=\"14\" rx=\"2\" fill=\"#b8442c\"/><text x=\"95\" y=\"34\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-family=\"monospace\">500</text></svg>"
  },
  {
    "slug": "json",
    "domain": "be",
    "cat": "api",
    "zh": "JSON",
    "en": "JSON",
    "desc": "一种数据打包格式，用'键:值'排好，人也能读。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"20\" y=\"12\" width=\"80\" height=\"36\" rx=\"2\" fill=\"#332f28\"/>\n      <text x=\"28\" y=\"24\" font-size=\"6\" fill=\"#6f835a\" font-family=\"monospace\">{ \"name\":</text>\n      <text x=\"28\" y=\"33\" font-size=\"6\" fill=\"#c49889\" font-family=\"monospace\">  \"vibe\",</text>\n      <text x=\"28\" y=\"42\" font-size=\"6\" fill=\"#6f835a\" font-family=\"monospace\">  \"ok\": true }</text></svg>"
  },
  {
    "slug": "cors",
    "domain": "be",
    "cat": "api",
    "zh": "CORS（跨域）",
    "en": "CORS",
    "desc": "浏览器的安全规则——前端访问'另一个地址'的后端，后端得点头同意。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"8\" y=\"18\" width=\"40\" height=\"24\" rx=\"2\" fill=\"#ece6d6\" stroke=\"#7d90a3\" stroke-width=\"1.4\"/>\n      <rect x=\"72\" y=\"18\" width=\"40\" height=\"24\" rx=\"2\" fill=\"#7d90a3\" opacity=\"0.85\"/>\n      <path d=\"M50 30 l20 0\" stroke=\"#dbd3c0\" stroke-width=\"1.4\" stroke-dasharray=\"3 2\"/>\n      <circle cx=\"60\" cy=\"30\" r=\"6\" fill=\"#f6f2e8\" stroke=\"#b07e56\" stroke-width=\"1.4\"/><text x=\"60\" y=\"33\" font-size=\"7\" fill=\"#b07e56\" text-anchor=\"middle\">?</text></svg>"
  },
  {
    "slug": "database",
    "domain": "be",
    "cat": "data",
    "zh": "数据库",
    "en": "database",
    "desc": "存数据的地方，所有用户、内容、记录都在这儿。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g fill=\"#7d90a3\" opacity=\"0.85\"><ellipse cx=\"60\" cy=\"16\" rx=\"26\" ry=\"6\"/>\n      <path d=\"M34 16 l0 28 a26 6 0 0 0 52 0 l0 -28\"/><ellipse cx=\"60\" cy=\"26\" rx=\"26\" ry=\"6\" fill=\"#ece6d6\" stroke=\"#7d90a3\" stroke-width=\"1.2\"/></g>\n      <ellipse cx=\"60\" cy=\"16\" rx=\"26\" ry=\"6\" fill=\"none\" stroke=\"#7d90a3\" stroke-width=\"1.5\"/></svg>"
  },
  {
    "slug": "sql",
    "domain": "be",
    "cat": "data",
    "zh": "SQL",
    "en": "SQL",
    "desc": "跟数据库'说话'用的语言，告诉它存什么、拿什么。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"16\" width=\"92\" height=\"28\" rx=\"2\" fill=\"#332f28\"/>\n      <text x=\"20\" y=\"28\" font-size=\"6\" fill=\"#6f835a\" font-family=\"monospace\">SELECT * FROM</text>\n      <text x=\"20\" y=\"37\" font-size=\"6\" fill=\"#c49889\" font-family=\"monospace\">  users WHERE</text></svg>"
  },
  {
    "slug": "crud",
    "domain": "be",
    "cat": "data",
    "zh": "CRUD（增删改查）",
    "en": "CRUD",
    "desc": "数据的四个基本动作——新建、读取、改、删。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g font-size=\"7\" font-family=\"monospace\" text-anchor=\"middle\"><text x=\"22\" y=\"34\" fill=\"#6f835a\">增</text>\n      <text x=\"46\" y=\"34\" fill=\"#7d90a3\">查</text><text x=\"70\" y=\"34\" fill=\"#b99b60\">改</text><text x=\"94\" y=\"34\" fill=\"#b8442c\">删</text></g>\n      <g stroke=\"#dbd3c0\" stroke-width=\"1\"><line x1=\"22\" y1=\"40\" x2=\"22\" y2=\"44\"/><line x1=\"46\" y1=\"40\" x2=\"46\" y2=\"44\"/><line x1=\"70\" y1=\"40\" x2=\"70\" y2=\"44\"/><line x1=\"94\" y1=\"40\" x2=\"94\" y2=\"44\"/></g></svg>"
  },
  {
    "slug": "table",
    "domain": "be",
    "cat": "data",
    "zh": "表（table）",
    "en": "table",
    "desc": "数据库里的一张表，像 Excel，一行一条记录，一列一个属性。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g stroke=\"#7d90a3\" stroke-width=\"1\" fill=\"#ece6d6\"><rect x=\"20\" y=\"14\" width=\"80\" height=\"32\"/>\n      <line x1=\"20\" y1=\"24\" x2=\"100\" y2=\"24\"/><line x1=\"20\" y1=\"34\" x2=\"100\" y2=\"34\"/>\n      <line x1=\"46\" y1=\"14\" x2=\"46\" y2=\"46\"/><line x1=\"73\" y1=\"14\" x2=\"73\" y2=\"46\"/></g></svg>"
  },
  {
    "slug": "field",
    "domain": "be",
    "cat": "data",
    "zh": "字段",
    "en": "field / column",
    "desc": "表里的一列，比如'用户表'里的'名字''邮箱'。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g stroke=\"#7d90a3\" stroke-width=\"1\"><rect x=\"20\" y=\"14\" width=\"80\" height=\"32\" fill=\"#ece6d6\"/>\n      <rect x=\"46\" y=\"14\" width=\"27\" height=\"32\" fill=\"#c49889\" opacity=\"0.5\"/>\n      <line x1=\"20\" y1=\"24\" x2=\"100\" y2=\"24\"/><line x1=\"20\" y1=\"34\" x2=\"100\" y2=\"34\"/><line x1=\"73\" y1=\"14\" x2=\"73\" y2=\"46\"/></g></svg>"
  },
  {
    "slug": "primary-key",
    "domain": "be",
    "cat": "data",
    "zh": "主键",
    "en": "primary key",
    "desc": "每条记录的唯一编号，像身份证号，绝不重复。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g stroke=\"#7d90a3\" stroke-width=\"1\" fill=\"#ece6d6\"><rect x=\"20\" y=\"14\" width=\"80\" height=\"32\"/>\n      <line x1=\"20\" y1=\"24\" x2=\"100\" y2=\"24\"/><line x1=\"20\" y1=\"34\" x2=\"100\" y2=\"34\"/><line x1=\"40\" y1=\"14\" x2=\"40\" y2=\"46\"/></g>\n      <rect x=\"20\" y=\"14\" width=\"20\" height=\"32\" fill=\"#b07e56\" opacity=\"0.4\"/><text x=\"30\" y=\"34\" font-size=\"7\" fill=\"#b07e56\" text-anchor=\"middle\" font-family=\"monospace\">id</text></svg>"
  },
  {
    "slug": "index-db",
    "domain": "be",
    "cat": "data",
    "zh": "索引",
    "en": "index",
    "desc": "给某个字段建的'快速查找目录'，让查询变快。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"20\" width=\"40\" height=\"20\" rx=\"2\" fill=\"#ece6d6\" stroke=\"#7d90a3\" stroke-width=\"1.4\"/>\n      <rect x=\"66\" y=\"20\" width=\"40\" height=\"20\" rx=\"2\" fill=\"#7d90a3\" opacity=\"0.85\"/>\n      <path d=\"M54 30 l10 0 M60 27 l4 3 l-4 3\" stroke=\"#b07e56\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\"/>\n      <text x=\"78\" y=\"33\" font-size=\"6\" fill=\"#fff\" font-family=\"monospace\">⚡快</text></svg>"
  },
  {
    "slug": "cache",
    "domain": "be",
    "cat": "data",
    "zh": "缓存",
    "en": "cache",
    "desc": "把常用数据临时存一份在更快的地方，下次直接取。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"10\" y=\"20\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#6f835a\" opacity=\"0.8\"/>\n      <rect x=\"76\" y=\"20\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#7d90a3\" opacity=\"0.85\"/>\n      <path d=\"M44 26 l32 0 M72 24 l4 2 l-4 2\" stroke=\"#6f835a\" stroke-width=\"1.3\" fill=\"none\"/>\n      <path d=\"M76 34 l-32 0 M48 32 l-4 2 l4 2\" stroke=\"#b07e56\" stroke-width=\"1.3\" fill=\"none\"/>\n      <text x=\"16\" y=\"33\" font-size=\"6\" fill=\"#fff\" font-family=\"monospace\">快取</text></svg>"
  },
  {
    "slug": "auth",
    "domain": "be",
    "cat": "auth",
    "zh": "鉴权（auth）",
    "en": "auth",
    "desc": "确认'你是谁、你能干嘛'的一整套机制（登录就是入口）。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><circle cx=\"42\" cy=\"24\" r=\"8\" fill=\"none\" stroke=\"#7d90a3\" stroke-width=\"1.6\"/>\n      <path d=\"M34 40 q8 -10 16 0\" fill=\"none\" stroke=\"#7d90a3\" stroke-width=\"1.6\"/>\n      <path d=\"M70 30 l28 0 M92 27 l4 3 l-4 3\" stroke=\"#6f835a\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/>\n      <rect x=\"58\" y=\"22\" width=\"8\" height=\"16\" rx=\"1\" fill=\"#b07e56\"/></svg>"
  },
  {
    "slug": "jwt",
    "domain": "be",
    "cat": "auth",
    "zh": "JWT / token",
    "en": "JWT / token",
    "desc": "一张通行证，登录后服务器发给你，之后每次请求带上它证明你是谁。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><circle cx=\"34\" cy=\"30\" r=\"10\" fill=\"none\" stroke=\"#b07e56\" stroke-width=\"1.6\"/>\n      <circle cx=\"34\" cy=\"30\" r=\"3.5\" fill=\"#b07e56\"/>\n      <path d=\"M44 30 l4 0\" stroke=\"#b07e56\" stroke-width=\"1.6\"/>\n      <rect x=\"52\" y=\"22\" width=\"56\" height=\"16\" rx=\"2\" fill=\"#332f28\"/>\n      <text x=\"58\" y=\"33\" font-size=\"6\" fill=\"#c49889\" font-family=\"monospace\">eyJhbG...</text></svg>"
  },
  {
    "slug": "cookie",
    "domain": "be",
    "cat": "auth",
    "zh": "Cookie",
    "en": "cookie",
    "desc": "浏览器帮你存的一小撮数据，每次访问会自动带上。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><circle cx=\"60\" cy=\"30\" r=\"18\" fill=\"#b07e56\" opacity=\"0.85\"/>\n      <circle cx=\"52\" cy=\"26\" r=\"2\" fill=\"#332f28\"/><circle cx=\"66\" cy=\"28\" r=\"2\" fill=\"#332f28\"/><circle cx=\"58\" cy=\"34\" r=\"2\" fill=\"#332f28\"/></svg>"
  },
  {
    "slug": "session",
    "domain": "be",
    "cat": "auth",
    "zh": "Session（会话）",
    "en": "session",
    "desc": "服务器记着的'你这一个会话'，配合 cookie 用。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"22\" width=\"34\" height=\"16\" rx=\"2\" fill=\"#ece6d6\" stroke=\"#7d90a3\" stroke-width=\"1.4\"/>\n      <rect x=\"72\" y=\"22\" width=\"34\" height=\"16\" rx=\"2\" fill=\"#7d90a3\" opacity=\"0.85\"/>\n      <path d=\"M48 30 l24 0 M66 27 l4 3 l-4 3\" stroke=\"#6f835a\" stroke-width=\"1.4\" fill=\"none\"/>\n      <text x=\"20\" y=\"33\" font-size=\"6\" fill=\"#332f28\" font-family=\"monospace\">浏览器</text><text x=\"78\" y=\"33\" font-size=\"6\" fill=\"#fff\" font-family=\"monospace\">服务器</text></svg>"
  },
  {
    "slug": "https",
    "domain": "be",
    "cat": "auth",
    "zh": "HTTPS",
    "en": "HTTPS",
    "desc": "加了密的网页传输，地址栏那把'锁'。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"30\" y=\"26\" width=\"60\" height=\"20\" rx=\"3\" fill=\"#6f835a\"/>\n      <path d=\"M40 26 l0 -6 a20 8 0 0 1 40 0 l0 6\" fill=\"none\" stroke=\"#6f835a\" stroke-width=\"2.5\"/>\n      <circle cx=\"60\" cy=\"36\" r=\"3\" fill=\"#f6f2e8\"/><rect x=\"59\" y=\"37\" width=\"2\" height=\"5\" fill=\"#f6f2e8\"/></svg>"
  },
  {
    "slug": "hash",
    "domain": "be",
    "cat": "auth",
    "zh": "密码加密（hash）",
    "en": "hash",
    "desc": "把密码变成一串乱码存起来，就算数据库被偷也看不出原密码。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"12\" y=\"24\" width=\"34\" height=\"14\" rx=\"2\" fill=\"#ece6d6\" stroke=\"#7d90a3\" stroke-width=\"1.4\"/>\n      <text x=\"18\" y=\"34\" font-size=\"7\" fill=\"#332f28\" font-family=\"monospace\">123456</text>\n      <path d=\"M48 31 l14 0 M58 28 l4 3 l-4 3\" stroke=\"#b07e56\" stroke-width=\"1.4\" fill=\"none\"/>\n      <rect x=\"64\" y=\"24\" width=\"44\" height=\"14\" rx=\"2\" fill=\"#332f28\"/>\n      <text x=\"69\" y=\"34\" font-size=\"6\" fill=\"#c49889\" font-family=\"monospace\">a1f9c…</text></svg>"
  },
  {
    "slug": "server",
    "domain": "be",
    "cat": "ops",
    "zh": "服务器",
    "en": "server",
    "desc": "一台一直开着、专门跑你后端程序、应答请求的电脑。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g fill=\"#7d90a3\" opacity=\"0.85\"><rect x=\"30\" y=\"14\" width=\"60\" height=\"12\" rx=\"2\"/><rect x=\"30\" y=\"30\" width=\"60\" height=\"12\" rx=\"2\"/></g>\n      <g fill=\"#6f835a\"><circle cx=\"38\" cy=\"20\" r=\"2\"/><circle cx=\"38\" cy=\"36\" r=\"2\"/></g>\n      <g fill=\"#b8442c\"><circle cx=\"80\" cy=\"20\" r=\"1.5\"/><circle cx=\"80\" cy=\"36\" r=\"1.5\"/></g></svg>"
  },
  {
    "slug": "env",
    "domain": "be",
    "cat": "ops",
    "zh": "环境变量",
    "en": "env",
    "desc": "放在代码外面的配置（密钥、地址、开关），不在代码里写死。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"16\" y=\"14\" width=\"88\" height=\"32\" rx=\"2\" fill=\"#332f28\"/>\n      <text x=\"22\" y=\"26\" font-size=\"6\" fill=\"#6f835a\" font-family=\"monospace\">DB_PASSWORD=...</text>\n      <text x=\"22\" y=\"35\" font-size=\"6\" fill=\"#c49889\" font-family=\"monospace\">API_KEY=...</text></svg>"
  },
  {
    "slug": "deploy",
    "domain": "be",
    "cat": "ops",
    "zh": "部署",
    "en": "deploy",
    "desc": "把你的代码搬到线上服务器跑起来，让用户能访问。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"24\" width=\"30\" height=\"14\" rx=\"2\" fill=\"#ece6d6\" stroke=\"#7d90a3\" stroke-width=\"1.4\"/>\n      <path d=\"M46 31 l28 0 M70 28 l4 3 l-4 3\" stroke=\"#6f835a\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\"/>\n      <rect x=\"78\" y=\"20\" width=\"28\" height=\"22\" rx=\"2\" fill=\"#7d90a3\" opacity=\"0.85\"/>\n      <circle cx=\"92\" cy=\"31\" r=\"4\" fill=\"none\" stroke=\"#6f835a\" stroke-width=\"1.4\"/></svg>"
  },
  {
    "slug": "domain-be",
    "domain": "be",
    "cat": "ops",
    "zh": "域名",
    "en": "domain",
    "desc": "一个好记的网址名字，指向你服务器那个真地址。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"20\" y=\"22\" width=\"80\" height=\"18\" rx=\"9\" fill=\"#f6f2e8\" stroke=\"#7d90a3\" stroke-width=\"1.4\"/>\n      <circle cx=\"32\" cy=\"31\" r=\"4\" fill=\"none\" stroke=\"#6f835a\" stroke-width=\"1.4\"/><path d=\"M34 33 l3 3\" stroke=\"#6f835a\" stroke-width=\"1.4\"/>\n      <text x=\"44\" y=\"34\" font-size=\"7\" fill=\"#332f28\" font-family=\"monospace\">vibe.com</text></svg>"
  },
  {
    "slug": "port",
    "domain": "be",
    "cat": "ops",
    "zh": "端口",
    "en": "port",
    "desc": "服务器上区分'不同程序'的编号，像门牌号。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"16\" width=\"92\" height=\"30\" rx=\"2\" fill=\"#ece6d6\" stroke=\"#7d90a3\" stroke-width=\"1.4\"/>\n      <g fill=\"#6f835a\"><rect x=\"22\" y=\"24\" width=\"14\" height=\"14\" rx=\"1\"/></g>\n      <g fill=\"#b8442c\"><rect x=\"40\" y=\"24\" width=\"14\" height=\"14\" rx=\"1\"/></g>\n      <g fill=\"#dbd3c0\"><rect x=\"58\" y=\"24\" width=\"14\" height=\"14\" rx=\"1\"/><rect x=\"76\" y=\"24\" width=\"14\" height=\"14\" rx=\"1\"/></g></svg>"
  },
  {
    "slug": "async-be",
    "domain": "be",
    "cat": "ops",
    "zh": "异步",
    "en": "async",
    "desc": "一件事不卡着等结果，先干别的，结果回来再处理。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><path d=\"M14 40 l20 0 l0 -16 l24 0 l0 16 l20 0 l0 -10 l24 0\" fill=\"none\" stroke=\"#6f835a\" stroke-width=\"1.6\"/>\n      <circle cx=\"34\" cy=\"40\" r=\"2\" fill=\"#b07e56\"/><circle cx=\"58\" cy=\"24\" r=\"2\" fill=\"#b07e56\"/></svg>"
  },
  {
    "slug": "cron",
    "domain": "be",
    "cat": "ops",
    "zh": "定时任务",
    "en": "cron job",
    "desc": "到点自动跑的一段代码，像闹钟。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><circle cx=\"60\" cy=\"30\" r=\"18\" fill=\"none\" stroke=\"#7d90a3\" stroke-width=\"2\"/>\n      <path d=\"M60 30 l0 -10 M60 30 l8 4\" stroke=\"#332f28\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n      <g fill=\"#b8442c\"><circle cx=\"60\" cy=\"12\" r=\"2\"/><circle cx=\"78\" cy=\"30\" r=\"2\"/><circle cx=\"60\" cy=\"48\" r=\"2\"/><circle cx=\"42\" cy=\"30\" r=\"2\"/></g></svg>"
  },
  {
    "slug": "threejs",
    "domain": "stack",
    "cat": "stack3d",
    "zh": "Three.js（3D）",
    "en": "Three.js",
    "desc": "在网页里渲染 3D 场景/模型/动画的库，基于 WebGL。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g stroke=\"#6f835a\" stroke-width=\"1.3\" fill=\"none\">\n      <path d=\"M60 14 L96 34 L60 54 L24 34 Z\"/><path d=\"M60 14 L60 54 M24 34 L96 34\"/></g>\n      <g fill=\"#6f835a\" opacity=\"0.25\"><path d=\"M60 14 L96 34 L60 34 Z\"/></g></svg>"
  },
  {
    "slug": "webgl-model",
    "domain": "stack",
    "cat": "stack3d",
    "zh": "3D 模型展示",
    "en": "3D model viewer",
    "desc": "网页里嵌入可旋转、缩放的 3D 物体（商品展示常见）。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g stroke=\"#7d90a3\" stroke-width=\"1.3\" fill=\"#ece6d6\">\n      <ellipse cx=\"60\" cy=\"40\" rx=\"22\" ry=\"6\"/><path d=\"M38 40 l0 -18 l22 -8 l22 8 l0 18\"/><path d=\"M38 22 l22 8 l22 -8 M60 30 l0 18\"/></g></svg>"
  },
  {
    "slug": "echarts",
    "domain": "stack",
    "cat": "stackchart",
    "zh": "ECharts（图表）",
    "en": "ECharts",
    "desc": "百度开源的图表库，柱图/饼图/地图/关系图都能画。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g fill=\"#6f835a\"><rect x=\"16\" y=\"34\" width=\"12\" height=\"12\"/></g>\n      <g fill=\"#b07e56\"><rect x=\"32\" y=\"26\" width=\"12\" height=\"20\"/></g>\n      <g fill=\"#7d90a3\"><rect x=\"48\" y=\"20\" width=\"12\" height=\"26\"/></g>\n      <path d=\"M70 40 a14 14 0 0 1 14 -12 l0 12 z\" fill=\"#c49889\" opacity=\"0.7\"/></svg>"
  },
  {
    "slug": "d3",
    "domain": "stack",
    "cat": "stackchart",
    "zh": "D3.js",
    "en": "D3.js",
    "desc": "最灵活的数据可视化库，能做任意定制图表，学习曲线陡。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><path d=\"M16 44 Q40 10 60 30 T104 18\" fill=\"none\" stroke=\"#6f835a\" stroke-width=\"2\"/>\n      <g fill=\"#b07e56\"><circle cx=\"16\" cy=\"44\" r=\"2.5\"/><circle cx=\"40\" cy=\"20\" r=\"2.5\"/><circle cx=\"60\" cy=\"30\" r=\"2.5\"/><circle cx=\"84\" cy=\"22\" r=\"2.5\"/><circle cx=\"104\" cy=\"18\" r=\"2.5\"/></g></svg>"
  },
  {
    "slug": "ag-grid",
    "domain": "stack",
    "cat": "stackui",
    "zh": "AG Grid",
    "en": "AG Grid",
    "desc": "功能最全的数据表格库：排序/筛选/分组/虚拟滚动/编辑。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g stroke=\"#7d90a3\" stroke-width=\"1\" fill=\"#ece6d6\"><rect x=\"16\" y=\"14\" width=\"88\" height=\"32\"/>\n      <line x1=\"16\" y1=\"22\" x2=\"104\" y2=\"22\"/><line x1=\"16\" y1=\"30\" x2=\"104\" y2=\"30\"/><line x1=\"16\" y1=\"38\" x2=\"104\" y2=\"38\"/>\n      <line x1=\"44\" y1=\"14\" x2=\"44\" y2=\"46\"/><line x1=\"74\" y1=\"14\" x2=\"74\" y2=\"46\"/></g>\n      <path d=\"M20 18 l4 4 l4 -4\" stroke=\"#6f835a\" stroke-width=\"1.2\" fill=\"none\"/></svg>"
  },
  {
    "slug": "tanstack-table",
    "domain": "stack",
    "cat": "stackui",
    "zh": "TanStack Table",
    "en": "TanStack Table",
    "desc": "headless 表格库（无样式），只给逻辑，样式自己定，配 React/Vue。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g stroke=\"#dbd3c0\" stroke-width=\"1\" fill=\"none\" stroke-dasharray=\"3 2\"><rect x=\"16\" y=\"14\" width=\"88\" height=\"32\"/>\n      <line x1=\"16\" y1=\"24\" x2=\"104\" y2=\"24\"/><line x1=\"16\" y1=\"34\" x2=\"104\" y2=\"34\"/><line x1=\"50\" y1=\"14\" x2=\"50\" y2=\"46\"/></g>\n      <text x=\"60\" y=\"36\" font-size=\"7\" fill=\"#9d9587\" text-anchor=\"middle\" font-family=\"monospace\">无样式</text></svg>"
  },
  {
    "slug": "gsap",
    "domain": "stack",
    "cat": "stackanim",
    "zh": "GSAP",
    "en": "GSAP",
    "desc": "最强的网页动画引擎，复杂时间线/滚动动画/物理动效都靠它。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><circle cx=\"20\" cy=\"30\" r=\"6\" fill=\"#6f835a\"/>\n      <path d=\"M26 30 Q50 6 70 30 T104 30\" fill=\"none\" stroke=\"#b07e56\" stroke-width=\"1.8\" stroke-dasharray=\"3 2\"/>\n      <circle cx=\"104\" cy=\"30\" r=\"6\" fill=\"#c49889\"/></svg>"
  },
  {
    "slug": "lottie",
    "domain": "stack",
    "cat": "stackanim",
    "zh": "Lottie",
    "en": "Lottie",
    "desc": "把 AE 做的动画导成 JSON，网页直接播放，像放矢量视频。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g class=\"anim-spin\"><circle cx=\"60\" cy=\"30\" r=\"14\" fill=\"none\" stroke=\"#6f835a\" stroke-width=\"2\" stroke-dasharray=\"22 8\"/></g>\n      <circle cx=\"60\" cy=\"30\" r=\"5\" fill=\"#b07e56\"/></svg>"
  },
  {
    "slug": "framer-motion",
    "domain": "stack",
    "cat": "stackanim",
    "zh": "Framer Motion",
    "en": "Framer Motion",
    "desc": "React 专用的动画库，声明式写动效，上手最简单。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g class=\"anim-rise\"><rect x=\"44\" y=\"20\" width=\"32\" height=\"20\" rx=\"3\" fill=\"#6f835a\" opacity=\"0.85\"/></g>\n      <rect x=\"44\" y=\"20\" width=\"32\" height=\"20\" rx=\"3\" fill=\"none\" stroke=\"#dbd3c0\" stroke-width=\"1\" stroke-dasharray=\"2 2\"/></svg>"
  },
  {
    "slug": "error",
    "domain": "common",
    "cat": "common",
    "zh": "报错（Error）",
    "en": "error",
    "desc": "程序跑出了问题，吐出一段红字告诉你哪儿炸了。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"14\" width=\"92\" height=\"32\" rx=\"2\" fill=\"#332f28\"/>\n      <text x=\"20\" y=\"26\" font-size=\"6\" fill=\"#b8442c\" font-family=\"monospace\">✕ TypeError:</text>\n      <text x=\"20\" y=\"35\" font-size=\"6\" fill=\"#c49889\" font-family=\"monospace\">  Cannot read 'map'</text>\n      <text x=\"20\" y=\"42\" font-size=\"6\" fill=\"#6f835a\" font-family=\"monospace\">  at line 23</text></svg>"
  },
  {
    "slug": "bug",
    "domain": "common",
    "cat": "common",
    "zh": "Bug",
    "en": "bug",
    "desc": "程序里导致行为不对的毛病，不是崩溃，是'结果不对'。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><ellipse cx=\"60\" cy=\"32\" rx=\"12\" ry=\"9\" fill=\"#7d90a3\"/>\n      <g stroke=\"#332f28\" stroke-width=\"1.3\" fill=\"none\"><path d=\"M50 26 l-8 -6 M70 26 l8 -6 M48 32 l-10 0 M72 32 l10 0 M50 38 l-8 6 M70 38 l8 6\"/></g>\n      <g stroke=\"#332f28\" stroke-width=\"1.3\"><line x1=\"54\" y1=\"22\" x2=\"52\" y2=\"16\"/><line x1=\"66\" y1=\"22\" x2=\"68\" y2=\"16\"/></g></svg>"
  },
  {
    "slug": "console",
    "domain": "common",
    "cat": "common",
    "zh": "控制台（Console）",
    "en": "console",
    "desc": "按 F12 弹出的开发者面板，报错、日志都打在这里。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"12\" width=\"92\" height=\"36\" rx=\"2\" fill=\"#332f28\"/>\n      <rect x=\"14\" y=\"12\" width=\"92\" height=\"8\" fill=\"#6a6255\"/><circle cx=\"20\" cy=\"16\" r=\"1.5\" fill=\"#b8442c\"/><circle cx=\"25\" cy=\"16\" r=\"1.5\" fill=\"#b99b60\"/><circle cx=\"30\" cy=\"16\" r=\"1.5\" fill=\"#6f835a\"/>\n      <text x=\"20\" y=\"32\" font-size=\"6\" fill=\"#6f835a\" font-family=\"monospace\">&gt; console.log()</text>\n      <text x=\"20\" y=\"41\" font-size=\"6\" fill=\"#c49889\" font-family=\"monospace\">  undefined</text></svg>"
  },
  {
    "slug": "env-common",
    "domain": "common",
    "cat": "common",
    "zh": "开发 / 生产环境",
    "en": "dev / prod",
    "desc": "同一套代码跑在不同地方：开发环境给你改，生产环境给用户用。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"12\" y=\"22\" width=\"40\" height=\"18\" rx=\"2\" fill=\"#6f835a\" opacity=\"0.8\"/><text x=\"22\" y=\"34\" font-size=\"7\" fill=\"#fff\" font-family=\"monospace\">dev</text>\n      <rect x=\"68\" y=\"22\" width=\"40\" height=\"18\" rx=\"2\" fill=\"#b8442c\" opacity=\"0.8\"/><text x=\"76\" y=\"34\" font-size=\"7\" fill=\"#fff\" font-family=\"monospace\">prod</text>\n      <path d=\"M54 31 l12 0 M62 28 l4 3 l-4 3\" stroke=\"#7d90a3\" stroke-width=\"1.4\" fill=\"none\"/></svg>"
  },
  {
    "slug": "log",
    "domain": "common",
    "cat": "common",
    "zh": "日志（Log）",
    "en": "log",
    "desc": "程序自己记的'流水账'，出问题时靠它查发生了什么。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g stroke=\"#dbd3c0\" stroke-width=\"1\" fill=\"#ece6d6\"><rect x=\"16\" y=\"14\" width=\"88\" height=\"6\" rx=\"1\"/><rect x=\"16\" y=\"22\" width=\"88\" height=\"6\" rx=\"1\"/><rect x=\"16\" y=\"30\" width=\"88\" height=\"6\" rx=\"1\"/><rect x=\"16\" y=\"38\" width=\"88\" height=\"6\" rx=\"1\"/></g>\n      <rect x=\"16\" y=\"22\" width=\"88\" height=\"6\" fill=\"#c49889\" opacity=\"0.5\"/></svg>"
  },
  {
    "slug": "version-control",
    "domain": "common",
    "cat": "common",
    "zh": "版本控制（Git）",
    "en": "git",
    "desc": "给代码拍快照、能随时回到之前样子的存档系统。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><g stroke=\"#7d90a3\" stroke-width=\"1.4\" fill=\"none\"><path d=\"M20 30 l80 0\"/></g>\n      <g fill=\"#6f835a\"><circle cx=\"24\" cy=\"30\" r=\"5\"/><circle cx=\"60\" cy=\"30\" r=\"5\"/></g>\n      <circle cx=\"96\" cy=\"30\" r=\"5\" fill=\"#ece6d6\" stroke=\"#7d90a3\" stroke-width=\"1.4\"/></svg>"
  },
  {
    "slug": "tailwind",
    "domain": "stack",
    "cat": "stackcss",
    "zh": "Tailwind CSS",
    "en": "Tailwind CSS",
    "desc": "用预设的工具类（flex/p-4/text-sm）直接写样式，不用自己起 CSS 类名。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"14\" width=\"92\" height=\"32\" rx=\"4\" fill=\"#7d8b6e\"/><rect x=\"20\" y=\"22\" width=\"30\" height=\"4\" rx=\"1\" fill=\"#fff\"/><rect x=\"20\" y=\"30\" width=\"50\" height=\"3\" rx=\"1\" fill=\"#fff\" opacity=\"0.6\"/></svg>"
  },
  {
    "slug": "styled-components",
    "domain": "stack",
    "cat": "stackcss",
    "zh": "styled-components",
    "en": "styled-components",
    "desc": "在 JS 里写 CSS，样式跟着组件走，天然隔离不会冲突。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"14\" width=\"92\" height=\"32\" rx=\"4\" fill=\"#8a9aa8\"/><rect x=\"20\" y=\"22\" width=\"30\" height=\"4\" rx=\"1\" fill=\"#fff\"/><rect x=\"20\" y=\"30\" width=\"50\" height=\"3\" rx=\"1\" fill=\"#fff\" opacity=\"0.6\"/></svg>"
  },
  {
    "slug": "sass",
    "domain": "stack",
    "cat": "stackcss",
    "zh": "Sass / SCSS",
    "en": "Sass",
    "desc": "CSS 的增强版，支持变量、嵌套、混入，写完编译成普通 CSS。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"14\" width=\"92\" height=\"32\" rx=\"4\" fill=\"#b08968\"/><rect x=\"20\" y=\"22\" width=\"30\" height=\"4\" rx=\"1\" fill=\"#fff\"/><rect x=\"20\" y=\"30\" width=\"50\" height=\"3\" rx=\"1\" fill=\"#fff\" opacity=\"0.6\"/></svg>"
  },
  {
    "slug": "react",
    "domain": "stack",
    "cat": "stackframe",
    "zh": "React",
    "en": "React",
    "desc": "最流行的前端框架，用组件拼页面，数据变了界面自动更新。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"14\" width=\"92\" height=\"32\" rx=\"4\" fill=\"#8a9aa8\"/><rect x=\"20\" y=\"22\" width=\"30\" height=\"4\" rx=\"1\" fill=\"#7d8b6e\"/><rect x=\"20\" y=\"30\" width=\"50\" height=\"3\" rx=\"1\" fill=\"#7d8b6e\" opacity=\"0.6\"/></svg>"
  },
  {
    "slug": "ant-design",
    "domain": "stack",
    "cat": "stackui",
    "zh": "Ant Design",
    "en": "Ant Design",
    "desc": "蚂蚁金服的企业级 UI 组件库，表格/表单/导航等现成组件，开箱即用。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"14\" width=\"92\" height=\"32\" rx=\"4\" fill=\"#7d8b6e\"/><rect x=\"20\" y=\"22\" width=\"30\" height=\"4\" rx=\"1\" fill=\"#fff\"/><rect x=\"20\" y=\"30\" width=\"50\" height=\"3\" rx=\"1\" fill=\"#fff\" opacity=\"0.6\"/></svg>"
  },
  {
    "slug": "shadcn",
    "domain": "stack",
    "cat": "stackui",
    "zh": "shadcn/ui",
    "en": "shadcn/ui",
    "desc": "复制粘贴到自己项目的组件集合，代码归你，可随意改。基于 Tailwind。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"14\" width=\"92\" height=\"32\" rx=\"4\" fill=\"#3a3631\"/><rect x=\"20\" y=\"22\" width=\"30\" height=\"4\" rx=\"1\" fill=\"#7d8b6e\"/><rect x=\"20\" y=\"30\" width=\"50\" height=\"3\" rx=\"1\" fill=\"#7d8b6e\" opacity=\"0.6\"/></svg>"
  },
  {
    "slug": "dayjs",
    "domain": "stack",
    "cat": "stackutil",
    "zh": "Day.js",
    "en": "Day.js",
    "desc": "轻量的日期处理库，格式化、计算、比较日期，API 和 moment 一样但只有 2KB。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"14\" width=\"92\" height=\"32\" rx=\"4\" fill=\"#b08968\"/><rect x=\"20\" y=\"22\" width=\"30\" height=\"4\" rx=\"1\" fill=\"#fff\"/><rect x=\"20\" y=\"30\" width=\"50\" height=\"3\" rx=\"1\" fill=\"#fff\" opacity=\"0.6\"/></svg>"
  },
  {
    "slug": "zod",
    "domain": "stack",
    "cat": "stackutil",
    "zh": "Zod",
    "en": "Zod",
    "desc": "数据校验库，定义数据该长什么样，自动验证并给出类型。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"14\" width=\"92\" height=\"32\" rx=\"4\" fill=\"#7d8b6e\"/><rect x=\"20\" y=\"22\" width=\"30\" height=\"4\" rx=\"1\" fill=\"#fff\"/><rect x=\"20\" y=\"30\" width=\"50\" height=\"3\" rx=\"1\" fill=\"#fff\" opacity=\"0.6\"/></svg>"
  },
  {
    "slug": "lodash",
    "domain": "stack",
    "cat": "stackutil",
    "zh": "Lodash",
    "en": "Lodash",
    "desc": "实用工具函数库，深拷贝、防抖节流、数组对象操作等，不用自己造轮子。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"14\" width=\"92\" height=\"32\" rx=\"4\" fill=\"#8a9aa8\"/><rect x=\"20\" y=\"22\" width=\"30\" height=\"4\" rx=\"1\" fill=\"#fff\"/><rect x=\"20\" y=\"30\" width=\"50\" height=\"3\" rx=\"1\" fill=\"#fff\" opacity=\"0.6\"/></svg>"
  },
  {
    "slug": "vite",
    "domain": "stack",
    "cat": "stackframe",
    "zh": "Vite",
    "en": "Vite",
    "desc": "新一代前端构建工具，开发时秒启动、改代码即刷新，现在新项目默认用它。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"14\" width=\"92\" height=\"32\" rx=\"4\" fill=\"#b08968\"/><rect x=\"20\" y=\"22\" width=\"30\" height=\"4\" rx=\"1\" fill=\"#fff\"/><rect x=\"20\" y=\"30\" width=\"50\" height=\"3\" rx=\"1\" fill=\"#fff\" opacity=\"0.6\"/></svg>"
  },
  {
    "slug": "zustand",
    "domain": "stack",
    "cat": "stackutil",
    "zh": "Zustand",
    "en": "Zustand",
    "desc": "极简的 React 状态管理库，比 Redux 简单得多，几行代码搞定全局状态。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"14\" width=\"92\" height=\"32\" rx=\"4\" fill=\"#7d8b6e\"/><rect x=\"20\" y=\"22\" width=\"30\" height=\"4\" rx=\"1\" fill=\"#fff\"/><rect x=\"20\" y=\"30\" width=\"50\" height=\"3\" rx=\"1\" fill=\"#fff\" opacity=\"0.6\"/></svg>"
  },
  {
    "slug": "axios",
    "domain": "stack",
    "cat": "stackutil",
    "zh": "Axios",
    "en": "Axios",
    "desc": "HTTP 请求库，比原生 fetch 好用：自动 JSON、拦截器、超时、错误处理。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"14\" y=\"14\" width=\"92\" height=\"32\" rx=\"4\" fill=\"#b08968\"/><rect x=\"20\" y=\"22\" width=\"30\" height=\"4\" rx=\"1\" fill=\"#fff\"/><rect x=\"20\" y=\"30\" width=\"50\" height=\"3\" rx=\"1\" fill=\"#fff\" opacity=\"0.6\"/></svg>"
  },
  {
    "slug": "glassmorphism",
    "domain": "design",
    "cat": "design",
    "zh": "玻璃拟物（毛玻璃）",
    "en": "Glassmorphism",
    "desc": "半透明+背景模糊的玻璃质感，iOS 7 后流行，常用于浮层和卡片。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><defs><linearGradient id=\"gl1\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c9a89b\"/><stop offset=\"0.5\" stop-color=\"#8a9aa8\"/><stop offset=\"1\" stop-color=\"#7d8b6e\"/></linearGradient></defs><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"url(#gl1)\"/><rect x=\"34\" y=\"18\" width=\"52\" height=\"24\" rx=\"6\" fill=\"#fff\" opacity=\"0.3\" stroke=\"#fff\" stroke-width=\"1\" opacity=\"0.6\"/><rect x=\"40\" y=\"24\" width=\"24\" height=\"3\" rx=\"1\" fill=\"#fff\"/><rect x=\"40\" y=\"31\" width=\"36\" height=\"2\" fill=\"#fff\" opacity=\"0.7\"/></svg>"
  },
  {
    "slug": "claymorphism",
    "domain": "design",
    "cat": "design",
    "zh": "黏土拟物",
    "en": "Claymorphism",
    "desc": "软糯橡皮泥质感，圆胖+柔和阴影，像 3D 黏土做的小组件。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"#f0e6d8\"/><rect x=\"30\" y=\"18\" width=\"60\" height=\"24\" rx=\"12\" fill=\"#c9a89b\" stroke=\"#a8867a\" stroke-width=\"1\"/><rect x=\"30\" y=\"18\" width=\"60\" height=\"6\" rx=\"3\" fill=\"#fff\" opacity=\"0.4\"/><text x=\"60\" y=\"34\" font-family=\"sans-serif\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">橡皮泥</text></svg>"
  },
  {
    "slug": "3d-glass",
    "domain": "design",
    "cat": "design",
    "zh": "3D 玻璃（Apple 风）",
    "en": "3D Glass",
    "desc": "苹果 Vision/Tahoe 那种立体半透明玻璃块，有真实折射和层次感。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><defs><linearGradient id=\"dg1\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#5b4a8a\"/><stop offset=\"0.5\" stop-color=\"#c9648a\"/><stop offset=\"1\" stop-color=\"#4a8ac9\"/></linearGradient></defs><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"url(#dg1)\"/><rect x=\"36\" y=\"16\" width=\"48\" height=\"28\" rx=\"10\" fill=\"#fff\" opacity=\"0.2\" stroke=\"#fff\" stroke-width=\"1.2\" opacity=\"0.7\"/><rect x=\"40\" y=\"20\" width=\"3\" height=\"20\" fill=\"#fff\" opacity=\"0.5\"/></svg>"
  },
  {
    "slug": "neon-cyberpunk",
    "domain": "design",
    "cat": "design",
    "zh": "霓虹赛博朋克",
    "en": "Neon / Cyberpunk",
    "desc": "深色背景+荧光霓虹发光线条，赛博朋克未来感，游戏和科技产品常用。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"#0a0a1a\"/><text x=\"60\" y=\"30\" font-family=\"monospace\" font-size=\"13\" fill=\"#0ff\" text-anchor=\"middle\" font-weight=\"bold\" style=\"filter:drop-shadow(0 0 3px #0ff)\">CYBER</text><line x1=\"20\" y1=\"42\" x2=\"100\" y2=\"42\" stroke=\"#f0f\" stroke-width=\"1.5\" opacity=\"0.7\"/><line x1=\"30\" y1=\"48\" x2=\"90\" y2=\"48\" stroke=\"#0ff\" stroke-width=\"1\" opacity=\"0.5\"/></svg>"
  },
  {
    "slug": "aurora-gradient",
    "domain": "design",
    "cat": "design",
    "zh": "极光渐变",
    "en": "Aurora / Mesh Gradient",
    "desc": "多色柔和流动的渐变网格，像极光一样，苹果和 Stripe 官网常用作背景。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><defs><radialGradient id=\"au1\" cx=\"0.2\" cy=\"0.3\"><stop offset=\"0\" stop-color=\"#ff6b9d\"/><stop offset=\"1\" stop-color=\"#ff6b9d\" stop-opacity=\"0\"/></radialGradient><radialGradient id=\"au2\" cx=\"0.8\" cy=\"0.5\"><stop offset=\"0\" stop-color=\"#4ecdc4\"/><stop offset=\"1\" stop-color=\"#4ecdc4\" stop-opacity=\"0\"/></radialGradient><radialGradient id=\"au3\" cx=\"0.5\" cy=\"0.9\"><stop offset=\"0\" stop-color=\"#a8e063\"/><stop offset=\"1\" stop-color=\"#a8e063\" stop-opacity=\"0\"/></radialGradient></defs><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"#1a1a3a\"/><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"url(#au1)\"/><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"url(#au2)\"/><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"url(#au3)\"/></svg>"
  },
  {
    "slug": "y2k",
    "domain": "design",
    "cat": "design",
    "zh": "Y2K 千禧风",
    "en": "Y2K",
    "desc": "2000 年前后那种亮色+金属+气泡+未来感，近两年回潮的复古未来风。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><defs><linearGradient id=\"yk1\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffd6e8\"/><stop offset=\"1\" stop-color=\"#c0f0e0\"/></linearGradient></defs><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"url(#yk1)\"/><text x=\"60\" y=\"32\" font-family=\"sans-serif\" font-size=\"16\" fill=\"transparent\" text-anchor=\"middle\" font-weight=\"bold\" stroke=\"#ff6bb5\" stroke-width=\"0.8\">Y2K ♥</text><text x=\"22\" y=\"18\" font-size=\"10\" fill=\"#ff6bb5\">✦</text><text x=\"98\" y=\"48\" font-size=\"9\" fill=\"#6bb5ff\">✧</text></svg>"
  },
  {
    "slug": "bento-grid",
    "domain": "design",
    "cat": "design",
    "zh": "便当盒布局（Bento）",
    "en": "Bento Grid",
    "desc": "像日式便当盒那样切成大小不一的方块，苹果新品页、Vercel 这种模块化网格。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"#f5f5f7\"/><rect x=\"10\" y=\"10\" width=\"40\" height=\"40\" rx=\"6\" fill=\"#7d8b6e\"/><rect x=\"54\" y=\"10\" width=\"24\" height=\"19\" rx=\"4\" fill=\"#3a3631\"/><rect x=\"82\" y=\"10\" width=\"24\" height=\"19\" rx=\"4\" fill=\"#c9a89b\"/><rect x=\"54\" y=\"33\" width=\"52\" height=\"17\" rx=\"4\" fill=\"#fff\" stroke=\"#e0d8c8\"/></svg>"
  },
  {
    "slug": "material-design",
    "domain": "design",
    "cat": "design",
    "zh": "Material Design",
    "en": "Material Design",
    "desc": "谷歌的设计语言，模拟纸张+墨水的层次，安卓系统和谷歌全系产品用。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"#fafafa\"/><rect x=\"20\" y=\"14\" width=\"80\" height=\"32\" rx=\"4\" fill=\"#fff\" stroke=\"#e8e8e8\"/><rect x=\"20\" y=\"14\" width=\"80\" height=\"32\" rx=\"4\" fill=\"rgba(0,0,0,0.08)\" transform=\"translate(2,3)\"/><rect x=\"20\" y=\"14\" width=\"80\" height=\"32\" rx=\"4\" fill=\"#fff\"/><rect x=\"26\" y=\"20\" width=\"30\" height=\"3\" fill=\"#3a3631\"/><rect x=\"26\" y=\"27\" width=\"48\" height=\"2\" fill=\"#9a9389\"/><rect x=\"26\" y=\"31\" width=\"40\" height=\"2\" fill=\"#9a9389\"/><rect x=\"74\" y=\"36\" width=\"20\" height=\"6\" rx=\"1\" fill=\"#7d8b6e\"/></svg>"
  },
  {
    "slug": "guochao",
    "domain": "design",
    "cat": "design",
    "zh": "国潮中国风",
    "en": "Chinese Style",
    "desc": "传统纹样、水墨、朱红配色的中国风，国货品牌和文化产品常用。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"#f5e6c8\"/><rect x=\"8\" y=\"8\" width=\"104\" height=\"44\" fill=\"none\" stroke=\"#c8302a\" stroke-width=\"1\"/><rect x=\"12\" y=\"12\" width=\"8\" height=\"8\" fill=\"#c8302a\"/><text x=\"60\" y=\"36\" font-family=\"SimSun,serif\" font-size=\"16\" fill=\"#c8302a\" text-anchor=\"middle\" font-weight=\"bold\">国风</text></svg>"
  },
  {
    "slug": "pixel-art",
    "domain": "design",
    "cat": "design",
    "zh": "像素风",
    "en": "Pixel Art",
    "desc": "8-bit 复古游戏的像素马赛克质感，怀旧游戏和小众品牌常用。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\" shape-rendering=\"crispEdges\"><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"#2a2a4a\"/><g fill=\"#ffd700\"><rect x=\"44\" y=\"14\" width=\"6\" height=\"6\"/><rect x=\"70\" y=\"14\" width=\"6\" height=\"6\"/><rect x=\"38\" y=\"20\" width=\"6\" height=\"6\"/><rect x=\"50\" y=\"20\" width=\"6\" height=\"6\"/><rect x=\"64\" y=\"20\" width=\"6\" height=\"6\"/><rect x=\"76\" y=\"20\" width=\"6\" height=\"6\"/><rect x=\"32\" y=\"26\" width=\"6\" height=\"6\"/><rect x=\"44\" y=\"26\" width=\"6\" height=\"6\"/><rect x=\"56\" y=\"26\" width=\"6\" height=\"6\"/><rect x=\"68\" y=\"26\" width=\"6\" height=\"6\"/><rect x=\"80\" y=\"26\" width=\"6\" height=\"6\"/></g><rect x=\"44\" y=\"38\" width=\"32\" height=\"4\" fill=\"#ff4080\"/><rect x=\"38\" y=\"44\" width=\"44\" height=\"4\" fill=\"#7d8b6e\"/></svg>"
  },
  {
    "slug": "retro-80s",
    "domain": "design",
    "cat": "design",
    "zh": "复古 80s",
    "en": "Retro 80s",
    "desc": "80 年代霓虹+网格+日落，迈阿密风云那种复古未来感，比 Y2K 更早。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><defs><linearGradient id=\"r80\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#2a1a4a\"/><stop offset=\"0.5\" stop-color=\"#ff6b6b\"/><stop offset=\"0.7\" stop-color=\"#ffa050\"/><stop offset=\"0.72\" stop-color=\"#1a0a3a\"/></linearGradient></defs><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"url(#r80)\"/><circle cx=\"60\" cy=\"24\" r=\"12\" fill=\"#ffeb3b\"/><rect x=\"50\" y=\"24\" width=\"20\" height=\"2\" fill=\"#2a1a4a\"/><rect x=\"48\" y=\"28\" width=\"24\" height=\"3\" fill=\"#2a1a4a\"/><g stroke=\"#ff00ff\" stroke-width=\"0.6\" opacity=\"0.6\"><line x1=\"0\" y1=\"43\" x2=\"120\" y2=\"43\"/><line x1=\"0\" y1=\"50\" x2=\"120\" y2=\"50\"/><line x1=\"60\" y1=\"43\" x2=\"0\" y2=\"60\"/><line x1=\"60\" y1=\"43\" x2=\"40\" y2=\"60\"/><line x1=\"60\" y1=\"43\" x2=\"80\" y2=\"60\"/><line x1=\"60\" y1=\"43\" x2=\"120\" y2=\"60\"/></g></svg>"
  },
  {
    "slug": "hand-drawn",
    "domain": "design",
    "cat": "design",
    "zh": "手绘草图风",
    "en": "Hand-drawn",
    "desc": "像纸笔手画的草图，歪歪扭扭的线条和字体，亲切温暖有温度。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"#fdf6e3\"/><path d=\"M22 16 Q24 14 30 16 Q40 18 50 16 Q60 14 70 16 L70 42 Q60 44 50 42 Q40 40 30 42 Q24 44 22 42 Z\" fill=\"rgba(255,255,255,0.5)\" stroke=\"#3a3631\" stroke-width=\"1.5\" stroke-dasharray=\"0\"/><path d=\"M30 24 Q35 23 42 24\" stroke=\"#3a3631\" stroke-width=\"1.5\" fill=\"none\"/><path d=\"M30 31 Q38 30 46 31\" stroke=\"#6b645b\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M34 38 Q40 37 48 38\" stroke=\"#7d8b6e\" stroke-width=\"2\" fill=\"none\"/></svg>"
  },
  {
    "slug": "maximalism",
    "domain": "design",
    "cat": "design",
    "zh": "极繁主义",
    "en": "Maximalism",
    "desc": "极简的反面，信息密集色彩丰富元素堆叠，越满越好的视觉轰炸。",
    "made": true,
    "thumb": "<svg viewBox=\"0 0 120 60\"><rect x=\"0\" y=\"0\" width=\"120\" height=\"60\" fill=\"#ff4080\"/><rect x=\"0\" y=\"0\" width=\"60\" height=\"30\" fill=\"#ffd6a0\"/><rect x=\"60\" y=\"30\" width=\"60\" height=\"30\" fill=\"#7d8b6e\"/><rect x=\"40\" y=\"20\" width=\"40\" height=\"20\" fill=\"#fff\" stroke=\"#3a3631\" stroke-width=\"1.5\"/><text x=\"60\" y=\"34\" font-family=\"sans-serif\" font-size=\"11\" fill=\"#ff4080\" text-anchor=\"middle\" font-weight=\"bold\">MAX</text><circle cx=\"16\" cy=\"14\" r=\"4\" fill=\"#ffd700\"/><circle cx=\"104\" cy=\"46\" r=\"4\" fill=\"#4ecdc4\"/><text x=\"30\" y=\"50\" font-size=\"8\" fill=\"#3a3631\" font-weight=\"bold\">★</text><text x=\"90\" y=\"14\" font-size=\"8\" fill=\"#3a3631\" font-weight=\"bold\">✦</text></svg>"
  }
];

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
    return `<button class="domain-tab ${d.id === activeDomain ? "is-active" : ""}" data-domain="${d.id}" type="button">
      ${d.name}<span class="tab-count">${count}</span>
    </button>`;
  }).join("");
}

function renderTabs() {
  const subs = activeDomain === "all"
    ? CATEGORIES
    : CATEGORIES.filter(c => c.domain === activeDomain);
  const tabsHtml = [
    `<button class="tab ${activeCat === "all" ? "is-active" : ""}" data-cat="all" type="button">全部<span class="tab-count">${
      activeDomain === "all" ? ENTRIES.length : ENTRIES.filter(e => e.domain === activeDomain).length
    }</span></button>`,
    ...subs.map(cat => {
      const count = ENTRIES.filter(e => e.cat === cat.id).length;
      return `<button class="tab ${cat.id === activeCat ? "is-active" : ""}" data-cat="${cat.id}" type="button" title="${cat.desc || ""}">
        ${cat.name}<span class="tab-count">${count}</span>
      </button>`;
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
    $grid.innerHTML = `<div class="empty">没找到匹配的条目。换个词试试，比如"滚动""API""报错"。</div>`;
    return;
  }

  $grid.innerHTML = list.map(e => {
    const cat = CATEGORIES.find(c => c.id === e.cat) || {};
    const catName = cat.name || "";
    const tagColor = (DOMAIN_TAG[e.domain] || {}).color || "var(--c-clay)";
    const tagLabel = { fe:"前端", be:"后端", design:"设计", stack:"技术栈", common:"通用" }[e.domain] || "";
    if (e.made) {
      return `<a class="card" href="./entries/${e.slug}.html">
        <div class="card-thumb">${e.thumb || ""}</div>
        <div class="card-tag" style="color:${tagColor}">${tagLabel} · ${catName}</div>
        <h3 class="card-title">${e.zh}</h3>
        <div class="card-en">${e.en}</div>
        <p class="card-desc">${e.desc}</p>
      </a>`;
    }
    return `<div class="card" style="opacity:0.5;cursor:not-allowed" title="这条详情页还在制作中">
      <div class="card-thumb">${e.thumb || ""}</div>
      <div class="card-tag" style="color:${tagColor}">${tagLabel} · ${catName}</div>
      <h3 class="card-title">${e.zh}</h3>
      <div class="card-en">${e.en}</div>
      <p class="card-desc">${e.desc}<br/><span style="color:var(--ink-3);font-size:11px">（详情页制作中）</span></p>
    </div>`;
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
