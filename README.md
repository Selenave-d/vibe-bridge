# vibe-bridge

> 小白 ↔ 技术 的沟通桥。**不教编程，只翻译**——文字走不通时，用图指认。

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![CI](https://github.com/Selenave-d/vibe-bridge/actions/workflows/ci.yml/badge.svg)](https://github.com/Selenave-d/vibe-bridge/actions/workflows/ci.yml)
[![条目数](https://img.shields.io/badge/图鉴-126%20条-success.svg)](#)
[![中文](https://img.shields.io/badge/语言-中文-red.svg)](#)

**🌐 在线预览**：👉 **https://selenave-d.github.io/vibe-bridge/**

![vibe-bridge 图鉴首屏](./docs-assets/screenshot-home.png)

---

## 一句话定位

一个面向**编程小白 / 非技术人员**的 AI Skill + 可视图鉴。它抹平小白和技术人员在 vibe coding（用 AI 写代码）时的沟通差距。

| | |
|---|---|
| 🎨 **图鉴网站**（`gallery-web/`） | 126 条可视化图鉴，[在线看](https://selenave-d.github.io/vibe-bridge/) 或本地双击 `index.html`。**给人看，不需要 AI。** |
| 🤖 **Skill 本体**（`vibe-bridge/`） | 加载到 ZCode / Claude 等编程 Agent，实时翻译你的报错、术语、模糊需求。 |

---

## 核心信念

小白和技术人员的差距，**不在想法，不在想象力**，只在两件事：

1. **说不出**——有画面，但卡在"嘴"上，AI 收到的是歧义信号
2. **看不懂反馈**——报错、术语回来了，读不懂、不知道下一步动哪

vibe-bridge 的全部工作就是修这两道桥。**它不教编程，只翻译**；想学的人随时能学（学习门），但学习永远不抢戏。

---

## 三层结构

```
vibe-bridge
│
├─ 翻译层（文字能走通时）
│   ├─ 看明白：报错/术语 → 人话 + 下一步动作   ← 修"看不懂反馈"
│   └─ 说清楚：白话 → 给 AI 的现成 prompt      ← 修"说不出术语"
│
├─ 图鉴层（文字走不通时，用图指认）
│   ├─ 样貌轨：前端效果/组件/设计风格 → 画"长什么样"
│   └─ 机制轨：后端术语/技术栈/报错     → 画"怎么跑"
│       每条 = 图示 + 名字 + 一句话 + 给 AI 的现成 prompt
│
└─ 工具层（规划中，未来）
    └─ Git 这类没"长相"的 → "效果 → 命令"翻译
```

**图鉴双轨，两种画法**（这是不滑成"缝合怪"的关键）：

| 轨别 | 内容类型 | 画法 | 为什么 |
|------|---------|------|--------|
| 样貌轨 | 前端效果/组件/风格 | 画"长什么样" | 有样子，能指认长相 |
| 机制轨 | 后端术语/技术栈/报错 | 画"怎么跑"（流程图） | 没样子，但有流程，能指认机制 |
| —— | 纯抽象概念（闭包/作用域） | 归翻译层（文字） | 既没样子也没流程，只能讲 |
| —— | Git/命令行 | 归工具层（未来） | 是操作，查表 |

---

## 它和已有的东西有什么不同

| | vibe-bridge | 报错翻译网页（SheCodes 等） | AI 编程工具（Lovable/Cursor） | 裸 ChatGPT | 原项目 vibe-hub |
|---|---|---|---|---|---|
| 在编程流程内 | ✅ skill 原生 | ❌ 要跳出去 | ✅ | ✅ | ✅ |
| 吃真实上下文 | ✅ | ❌ | ✅ | 要手贴 | ✅ |
| 给"下一步动作" | ✅（纪律） | ❌ 讲原理 | ❌ 直接改 | 不稳定 | 部分 |
| 学习克制（不灌科普） | ✅ | ❌ | ❌ | ❌ | ❌（强教学） |
| 看图指认效果 | ✅ 图鉴 | ❌ | 部分 | ❌ | Agent 即时生成 |
| 中文 | ✅ | 多数英文 | 多数英文 | ✅ | ✅ |

**真正没人占的位置**：不是某个单点功能没人做，而是"**环境内 + 吃上下文 + 三层结构 + 给下一步动作 + 中文**"这个组合没人做。

---

## 目录结构

```
help-vibe/                          # GitHub 仓库根
├── README.md                       # 本文件（给人看）
├── LICENSE
├── .gitignore
├── vibe-bridge/                    # skill 本体（打包发行的就是这个目录）
│   │                               #   ── 只装规则，不装内容 ──
│   ├── SKILL.md                    # 灵魂：核心信念 + 三层路由 + 五条克制指令
│   ├── references/                 # 三层各自的执行规范
│   │   ├── layer-translate.md      # 翻译层规范（看明白 / 说清楚）
│   │   ├── layer-gallery.md        # 图鉴层规范 + 双轨红线（样貌轨/机制轨）
│   │   └── learning-door.md        # 学习门开关细则
│   └── templates/                  # 标准模板
│       ├── translate-output.md     # 翻译输出三层模板（强制）
│       └── gallery-entry.md        # 图鉴条目五段模板（双轨通用）
│
└── gallery-web/                    # 独立的图鉴网站（给人看，不进 skill 包）
    ├── index.html                  # 双击打开的可视化图鉴
    ├── data/entries.json           # 126 条内容数据（双轨）
    ├── entries/*.html              # 126 个详情页（由 build.mjs 生成）
    ├── gallery.js                  # 总览页引擎（由 build.mjs 生成）
    ├── build.mjs                   # 构建脚本（数据 → 页面）
    ├── style.css                   # 样式
    └── vendor/                     # 本地依赖库（echarts/d3/three/gsap 等）
```

> **为什么 skill 包不含内容？** 这是第一性原理：skill 的价值在"约束 AI 怎么答"（格式、克制、下一步动作），不在"囤积 AI 答什么"。AI 本来就懂什么是 API、什么是模态框——给它规矩就够，固化词典反而会让它偷懒照抄、脱离用户真实上下文。那 126 条可视化图鉴是**给人浏览的展示站**，AI 运行时不读它。

---

## 当前进度

**第一批（已完成）：立架构 + 立纪律**

- ✅ SKILL.md 灵魂指令（五条克制指令是核心）
- ✅ 三层规范文件（翻译层 / 图鉴层 / 学习门）
- ✅ 两个模板（翻译输出 / 图鉴条目）

**第二批（已完成）：图鉴本体 — 数据驱动可视化网站**

- ✅ 126 条 HTML 可视化图鉴（gallery-web/）
- ✅ 双轨落地：样貌轨（前端 50 + 设计 21）画样子，机制轨（后端 28 + 技术栈 21 + 报错 6）画流程
- ✅ 数据驱动构建、纯静态、CSP 严格、本地 vendor 库

**第三批（已完成）：元规则合规 + 自测修复**

- ✅ frontmatter 合规（只留 name + description）
- ✅ 仓库布局合规（README 在仓库根，skill 本体放 `vibe-bridge/` 子目录）
- ✅ SKILL.md 全祈使句 + 上下文不足规则 + 边界提醒 vs 讲原理界限

**第四批（已完成）：skill 净化为纯规则** ← 第一性原理回归

- ✅ 砍掉 `references/backend-glossary.md`（固化词典违背"skill 只教怎么答，不囤答什么"）
- ✅ `gallery-web/` 移出 skill 包，成为独立的人看的网站
- ✅ 图鉴层从"查固化数据"改为"AI 凭规则现场生成条目"
- ✅ skill 包瘦身到 6 个文件，全部是规则 + 模板，零固化内容

## 后续路线

- **第五批**：Git/命令行工具层（效果 → 命令翻译）。这类"没样子、是操作"的内容走查表，不进图鉴。
- **持续**：`gallery-web/` 作为展示站按"宁缺毋滥"扩充条目；skill 规则层稳定后少动，只在自测发现越界模式时补红线。

---

## 怎么用

**两件东西，两种用法：**

- **`vibe-bridge/`（skill）** → 加载到支持 skill 的编程 Agent（ZCode、Claude 等）。它在 vibe coding 时实时翻译你的报错/术语，或帮你把模糊需求变成给 AI 的现成 prompt。
- **`gallery-web/`（网站）** → 双击 `index.html` 打开。你想"看图认领"某个效果长啥样、某个后端概念怎么跑时，自己浏览用。不需要 AI。

触发示例（粘贴报错 / 说人话均可，skill 按路由表自动判断走哪一层）：
```
我跑起来报错了：TypeError: Cannot read properties of undefined (reading 'map')，第23行  ← 报错翻译
我要那种列表一直往下刷的，刷不完                                                          ← 需求翻译
AI 说给我加了 debounce，这啥意思？                                                       ← 术语翻译
我想要那种……就是……哎我说不上来                                                            ← 走图鉴（现场生成条目）
```

---

## 一句话

**不教编程，只翻译。文字走不通时，用图指认。学习永远在场，但永远不抢戏。**

---

## 🤝 贡献

欢迎加新条目、打磨文案、修 bug。这是个内容驱动项目，你的每条建议都在帮下一个小白。

- 📋 想加新条目（不会代码也行）→ 开 [条目建议 Issue](https://github.com/Selenave-d/vibe-bridge/issues/new/choose)
- 🛠️ 想直接写代码 → 看 [贡献指南](./CONTRIBUTING.md)
- 💬 不确定算 bug 还是建议 → 来 [讨论区](https://github.com/Selenave-d/vibe-bridge/discussions)

所有参与者请遵守 [行为准则](./CODE_OF_CONDUCT.md)。

## 📄 License

[MIT](./LICENSE) © Selenave
