# 贡献指南

谢谢你想给 vibe-bridge 出力！这是一个**内容驱动**的项目——你的每一条新条目、每一处文案打磨，都是在帮下一个小白少卡一秒。

## 这个项目要什么

两类贡献，都欢迎：

### 1. 加新条目（图鉴）⭐ 最需要

图鉴的核心是 `gallery-web/data/entries.json`。每条像一个"指认卡片"：

```jsonc
{
  "slug": "your-slug",          // 英文短标识，和文件名一致
  "domain": "fe",               // fe | be | design | stack | common
  "cat": "scroll",              // 见 entries.json 里 categories 的 id
  "zh": "中文名",
  "en": "english name",
  "desc": "一句话大白话解释（这是灵魂——写给完全不懂的人看）",
  "made": true,                 // 是否已有可视化 demo
  "thumb": "<svg>...</svg>",    // 缩略图（内联 SVG）
  "illustration": "<div>...</div>" // 详情页的可视化 demo
}
```

**写条目的三条铁律**（违背 = 不合并）：

1. **说人话**。别写"基于虚拟 DOM 的声明式 UI 框架"，写"用组件拼页面，数据变了界面自动更新"。
2. **指认长相或机制**。要么画"它长什么样"（前端/设计），要么画"它怎么跑"（后端/技术栈）。
3. **给下一步**。每条要让小白知道"我看到这个，下一步该干嘛"。

### 2. 改文案 / 修 bug

直接提 PR。文案打磨特别欢迎——很多条目解释还能更白。

## 怎么提

1. Fork → 新分支 → 改
2. 本地校验：
   ```bash
   npm run validate   # 检查 entries.json 结构
   npm run build      # 重新生成 entries/*.html，确认不报错
   npm run serve      # 本地预览 http://localhost:8765
   ```
3. 提 PR，说明你加了/改了什么，**附一张截图**（如果改了可视化）

## 条目建议（不想写代码也行）

开个 [Issue](https://github.com/Selenave-d/vibe-bridge/issues/new/choose)，按"条目建议"模板填：
- 它叫什么（中英文）
- 你在哪儿见过它
- 它是干嘛的（用人话说）

我会来补可视化。

## 风格

- **中文优先**，英文术语括号附注
- **小白视角**——想象读者是你完全不懂编程的家人
- **克制**——一条只讲一个东西，别扩展

## 行为准则

参与本项目即代表你同意遵守 [Code of Conduct](./CODE_OF_CONDUCT.md)。简单说：对人友善，对事坦诚。
