# 模板注册表与双语长文模板设计

## 目标

在保留现有“研究封面型”模板的基础上，新增参考图对应的“双语长文型”模板。页面根据统一内容数据自动选择模板，并允许人工覆盖选择结果，为未来 Skill 或 Agent 自动填充内容提供稳定接口。

## 范围

- 保留现有研究封面型模板及图片替换能力。
- 新增双语长文型模板，视觉结构匹配参考图：
  - 顶部英文斜体标题。
  - 中部左右双栏，中间黑色竖线。
  - 左栏为英文段落。
  - 右栏为中文段落，支持红色强调文本和下划线。
- 增加模板切换控件：`自动选择`、`研究封面型`、`双语长文型`。
- 增加纯函数模板选择器，供页面和未来 Skill 共用。
- 本次不增加截图、内容编辑面板、JSON 文件导入或持久化。

## 内容 Schema

页面使用一个顶层文档对象：

```js
{
  template_id: "auto",
  title: "Harvard Medical School: 6 Weeks Younger 3.23 Years Younger!",
  cover: {
    main_title: "",
    highlight: "",
    english_title: "",
    chinese_subtitle: "",
    english_caption: "",
    logo_src: "",
    paper_image_src: ""
  },
  bilingual: {
    left_blocks: [
      { type: "paragraph", text: "..." },
      { type: "paragraph", text: "..." },
      { type: "section", heading: "【Temperature Difference Cycle】", text: "..." }
    ],
    right_blocks: [
      {
        type: "paragraph",
        segments: [
          { text: "普通文字" },
          { text: "强调文字", emphasis: true }
        ]
      },
      {
        type: "section",
        heading: "【温差循环】",
        heading_emphasis: true,
        segments: [{ text: "..." }]
      }
    ]
  }
}
```

`template_id` 支持：

- `auto`
- `research-cover`
- `bilingual-article`

## 自动选择规则

规则保持简单、可预测：

1. `template_id` 为明确模板 ID 时，直接使用该模板。
2. `template_id` 为 `auto` 时：
   - 同时存在 `bilingual.left_blocks` 和 `bilingual.right_blocks` 的有效内容，选择 `bilingual-article`。
   - 否则选择 `research-cover`。

不根据自然语言语义、字符数或关键词猜测模板。未来 Skill 应负责把原始文案映射到 Schema；页面只依据字段完整度选择模板。

## 代码结构

- `src/templateSelector.js`
  - 导出模板 ID。
  - 导出 `selectTemplate(document)` 纯函数。
- `src/templateSelector.test.js`
  - 覆盖自动选择和人工覆盖。
- `src/templates/ResearchCoverTemplate.jsx`
  - 从现有 `App.jsx` 提取，保留现有行为。
- `src/templates/BilingualArticleTemplate.jsx`
  - 渲染新模板。
- `src/templateData.js`
  - 保存两个模板的默认示例数据。
- `src/App.jsx`
  - 管理当前选择模式并渲染注册表中的模板。
- `src/styles.css`
  - 保留现有样式，追加模板切换器和双语模板样式。

## 交互

- 页面顶部增加不进入截图主体的模板控制条。
- 默认模式为 `自动选择`。
- 用户选择具体模板后立即覆盖自动结果。
- 模板切换不修改内容数据。
- 截图主体使用独立容器，方便后续一键截图仅截取模板。

## 视觉要求

- 新模板画布比例以参考图 `1242 × 1656` 为基准。
- 白色背景，左右栏宽度接近相等。
- 中间竖线从正文顶部延伸至画布底部附近。
- 英文使用轻字重无衬线字体，标题为斜体。
- 中文使用系统黑体。
- 红色强调采用接近参考图的深红色，并显示下划线。
- 所有正文保持真实 HTML 文本，不将整张参考图当作背景。

## 错误与回退

- 未识别的 `template_id` 按 `auto` 处理。
- 双语字段不完整时回退到研究封面型。
- 缺少某个段落数组时不渲染对应段落，不生成占位文案。

## 验收标准

1. 现有研究封面型模板仍可正常显示和替换图片。
2. 自动模式对双语默认数据选择 `bilingual-article`。
3. 自动模式对封面默认数据选择 `research-cover`。
4. 人工选择能够覆盖自动判断。
5. 新模板在 `1242 × 1656` 视口下还原参考图的双栏结构、竖线、字体层级和红色强调。
6. `npm test` 全部通过。
7. `npm run build` 成功。
8. 两个模板均完成浏览器截图检查。
