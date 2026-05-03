# 从 `wi-icon` 设计沉淀的组件设计复盘

> 目的：复盘本次 `wi-icon` 设计过程，提炼后续设计其他 `wise-widgets` 组件时可复用的方法、检查点和文档结构。

## 本次任务产物

本次设计阶段产出了：

- `docs.local/wi-icon_design_plan.zh-CN.md`

该设计文档覆盖了：

- 当前仓库规则摘要。
- 现有 `wi-icon` 骨架状态。
- 过往三个 UI lib 中 icon 组件的横向比较。
- 主流 UI lib 的 icon 设计对照。
- 推荐 props、defaults、schema、normalizer、样式变量、可访问性策略。
- Storybook 设计。
- 测试计划。
- 待用户确认的勾选列表。

## 有效做法

### 先确认仓库规则，再看组件代码

这次先读取了 `docs.local/component_design_to_code_guide.zh-CN.md` 和 `docs.local/design_philosophy.md`，再查看 `src/components/wi-icon`。这个顺序是必要的，因为当前仓库的目标不是普通 Web Components 组件库，而是面向人类手写和 AI agent 生成 UI 的 schema-first 组件系统。

后续组件设计也应先回答：

- 这个组件的主 API 是否 props-first？
- 哪些 props 应可序列化？
- 哪些 props 必须通过 schema 和 normalizer 收敛？
- 哪些能力只能作为人类手写 escape hatch？
- 是否存在 agent 不应使用的函数、HTML 字符串、任意 CSS 或事件处理器？

### 区分“新增组件”和“补全骨架”

`wi-icon` 在当前仓库中已经有目录、空组件和导出项。因此设计定位应是“正式化现有组件”，而不是“从零添加组件”。这会影响实施清单：

- 优先补齐 `types.ts`、`schema.ts`、`normalize.ts`、README、stories。
- 检查 `index.ts` 和包导出是否已经存在。
- 避免重复创建目录或破坏已有导出。

后续组件开始设计前，应先检查：

```text
src/components/wi-x/
package.json exports
src/components/index.ts
stories/components/wi-x/
```

### 参考历史库时要提炼意图，不照搬技术形态

本次参考了三个历史库：

- `wise-widgets--react`
- `rs-fe-common--notes`
- `nio-widgets`

有效结论不是“复制某个实现”，而是提炼出稳定设计意图：

- `font/svg` 双模式是历史设计中反复出现的核心能力。
- `size/weight` 默认应保持可验证边界；当组件需要贴近 CSS 语义时，可以兼容 text 和 number，但必须在 normalizer、schema、story 中明确合法值、范围和映射。CSS 相对关键字不应被硬编码成固定值。
- SVG sprite 简单可靠，但不应开放 raw SVG 或 URL。
- `click` emit 在旧组件里存在，但 icon 本身不应承担按钮语义。
- React 的 `className/style/rest attrs` 对人工使用方便，但不适合作为 agent 主 API。

后续组件参考历史库时，应按以下维度拆解：

| 维度 | 要回答的问题 |
| --- | --- |
| 稳定 API | 哪些 props 在多个库中反复出现？ |
| 技术偶然性 | 哪些是 Vue/React/旧工程限制导致的写法？ |
| Agent 适配 | 哪些 props 可序列化，哪些不能？ |
| 可访问性 | 历史组件是否缺失语义、键盘或 ARIA？ |
| 降级策略 | 无效输入时旧组件怎么做，新组件应如何确定性处理？ |

### 主流 UI 库对照用于校准，不用于扩大范围

本次参考了 Material UI、Ant Design、Chakra UI。它们的价值是校准通用能力边界：

- MUI 提醒区分装饰性图标和语义图标。
- Ant Design 证明 `spin`、`rotate` 是常见且可控的 icon 行为。
- Chakra 证明 icon 组件可以不内置图标库，保持容器职责。

同时，主流库也有不适合直接采用的部分：

- React child/component composition 不适合作为 agent 主路径。
- 任意 `style/sx/color` 会放大 agent 的选择空间。
- 打包完整 icon set 会改变库的体积和责任边界。

后续组件设计中，主流库对照应服务于“收敛”，不是把所有功能都加入。

## 推荐的组件设计文档结构

后续每个组件设计文档建议使用以下结构：

```text
# `wi-x` 组件设计方案

## 背景
说明当前仓库中是否已有骨架、导出、README、stories。

## 设计目标
说明组件职责、优先目标和非目标。

## 仓库规则适配
对应 docs.local 中 props-first、schema、normalizer、可访问性、README、Storybook 的要求。

## 历史库参考
横向比较过去项目中对应组件的 API、行为、优缺点。

## 主流 UI 库横向比较
只比较与该组件相关的能力，不扩大范围。

## 推荐 API
给出 PropEnum、Props、Defaults、attribute/property 映射。

## 渲染规则
描述 DOM 结构、slot 策略、part、class、状态映射。

## 可访问性
说明原生语义、ARIA、键盘、焦点、label、disabled/readonly。

## Schema 与 Normalizer
说明 JSON Schema、无效输入回退和 warning 策略。

## 与其他组件的关系
说明组合、复用、迁移影响和不在本轮处理的边界。

## Storybook 设计
列出 stories、控件和覆盖点。

## 测试计划
列出必要单元测试、交互测试、a11y 或视觉检查。

## 实施文件清单
列出新增/修改文件。

## 待确认勾选列表
给用户确认关键设计决策。
```

## API 设计检查清单

设计任何组件前，先完成这组问题：

- [ ] 组件渲染的核心数据是什么？
- [ ] 主 API 是否可以用 JSON 表达？
- [ ] 是否存在必须使用 slot 的内容？slot 是否只是 escape hatch？
- [ ] 是否定义了小型稳定枚举？
- [ ] 是否避免了函数、JS 字符串、HTML 字符串、任意 CSS？
- [ ] 简单 attribute 和复杂 property 的边界是否清晰？
- [ ] 是否有 defaults 作为单一缺省来源？
- [ ] 是否有 schema 描述 agent 可用 props？
- [ ] 是否有 normalizer 处理未知输入？
- [ ] 无效输入是否有确定性降级？
- [ ] 是否定义了可访问性行为？
- [ ] 是否定义了 events，并且事件 detail 是结构化数据？
- [ ] 是否设计了 Storybook 覆盖真实使用场景和异常输入？
- [ ] 是否有测试计划？

## Storybook 设计检查清单

后续 story 不应只做一个 `Default`。至少考虑：

- [ ] `Default`：可通过 controls 调整主要 props。
- [ ] `Variants`：枚举型外观或类型。
- [ ] `Sizes`：尺寸体系。
- [ ] `States`：default、active、disabled、running、error 等。
- [ ] `Usage`：normal、safe、notice、caution、danger 等语义用途。
- [ ] `DataDriven`：如果组件以数据 props 为核心，应展示结构化数据用法。
- [ ] `Slots`：如果支持 slot，展示人工手写 escape hatch。
- [ ] `Accessibility`：label、aria、keyboard、focus 或 decorative/semantic 差异。
- [ ] `InvalidInputFallbacks`：展示 normalizer 或组件本身的降级行为。
- [ ] `Composition`：展示与其他 `wi-*` 组件组合。

## 与 Agent 友好的取舍

这次 `wi-icon` 的关键取舍是：

- 允许 `usage`，不允许任意 `color`。
- 允许 `rotate=0|90|180|270`，不允许任意 transform。
- 允许 SVG sprite id，不允许 raw SVG/HTML/URL。
- 默认 decorative，语义图标需要明确 label。
- 图标不发 click，把交互交给 button/link。

这个模式可推广到其他组件：

- 用语义枚举替代视觉自由度。
- 用受限配置替代任意 CSS。
- 用结构化 action 替代事件处理器字符串。
- 用明确的降级规则替代运行时猜测。
- 把组合语义放在正确的组件上，而不是让基础展示组件承担过多职责。

## 后续风险

### 当前仓库已有组件不完全符合新规则

例如 `wi-button` 当前仍有事件 attribute 解析和内部 icon 文本渲染。设计新组件时需要避免继续扩大旧模式，同时在实施时控制迁移范围。

建议：

- 新组件严格按规则实现。
- 旧组件只在相关范围内逐步修正。
- 每次设计文档明确“本轮同步改造”和“后续迁移”边界。

### Schema/normalizer 基础设施尚未全局成型

当前仓库只有 `wi-button/types.ts`，尚未普遍存在 `schema.ts`、`normalize.ts`。后续组件如果逐个新增这些文件，要注意保持命名、导出和测试模式一致。

建议先在 1 到 2 个组件中形成模板，再推广到数据型组件。

### 历史库 API 与 Web Components attribute/property 有差异

React/Vue 中自然成立的 props、attrs、slots、events，不一定适合 Web Components 和 agent schema。

迁移时应优先保留用户意图，不优先保留框架写法。

## 后续组件设计建议顺序

如果继续补全组件，建议优先选择两类：

1. 基础依赖组件：`wi-icon`、`wi-button`、`wi-tag`。
2. 数据优先组件：`wi-key-value`、`wi-table`、`wi-list`、`wi-panel`。

基础组件用于沉淀 schema/normalizer/style/story 模板；数据组件用于验证 `wise-widgets` 的核心目标，也就是把结构化数据转成可验证 UI。

## 下一次设计启动模板

后续开始某个组件设计时，可以先执行这几个步骤：

```text
1. 读取 docs.local 中的设计规则。
2. 检查当前组件是否已有骨架、导出和 stories。
3. 搜索三个历史库中的同名或近似组件。
4. 提炼历史 API 的稳定部分和不适合迁移的部分。
5. 对照 2 到 3 个主流 UI 库，只校准边界。
6. 写推荐 API、schema、normalizer 和降级策略。
7. 写 Storybook 设计。
8. 写实施文件清单。
9. 给用户可勾选决策列表。
```
