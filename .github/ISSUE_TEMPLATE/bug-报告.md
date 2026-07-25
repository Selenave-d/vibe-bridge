name: 🐛 Bug 报告
description: 图鉴网站或 skill 本身有问题（展示错、打不开、文案错）
title: "[Bug] "
labels: ["bug"]
body:
  - type: markdown
    attributes:
      value: |
        谢谢帮忙抓 bug！填得越细，修得越快。

  - type: dropdown
    id: component
    attributes:
      label: 哪个组件出问题
      options:
        - gallery-web 图鉴网站
        - vibe-bridge skill 本体
        - 文档 / README
        - 其他
    validations:
      required: true

  - type: input
    id: url
    attributes:
      label: 涉及的条目或链接
      placeholder: "比如 /entries/infinite-scroll.html，或某个报错信息"

  - type: textarea
    id: what-happened
    attributes:
      label: 发生了什么
      placeholder: "比如：点进去白屏 / 文字重叠 / demo 不动"
    validations:
      required: true

  - type: textarea
    id: expected
    attributes:
      label: 你期望看到什么
    validations:
      required: true

  - type: textarea
    id: env
    attributes:
      label: 环境（可选）
      placeholder: "浏览器、系统、截图……"

  - type: checkboxes
    id: terms
    attributes:
      label: 确认
      options:
        - label: 我已经搜过现有 Issue，没有重复
          required: true
