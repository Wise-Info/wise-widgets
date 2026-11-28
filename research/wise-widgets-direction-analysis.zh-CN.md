# Wise Widgets 方向分析：原生 Web Components、业务 widgets 与框架边界

2026-11-27 · 基于项目愿景和公开一手资料的分析；建议与示例均待验证，并非已批准的实现方案。

## 判断

Wise Widgets 可以探索让一类 Web 应用不依赖 React/Vue，特别是数据展示、表单和管理界面。当前 Web 平台已提供自定义元素、Shadow DOM、标准事件与表单关联等重要基础；但这些能力不会自动解决状态协调、数据加载、路由、服务端渲染、复杂列表更新和开发工具。因此，“可以替代”应通过具体应用和约束检验，而不是作为所有应用的技术结论。[Web Components 概览](https://developer.mozilla.org/en-US/docs/Web/API/Web_components) · [HTML 表单关联自定义元素](https://html.spec.whatwg.org/dev/custom-elements.html#form-associated-custom-elements)

建议定位：**以结构化 props 和标准 DOM 契约封装常见业务界面的跨框架 widgets；为纯 HTML/JS 提供可选的组合能力。** 对是否称之为框架不必作二元判断；关键是列出它承担的职责，确保组件、状态绑定、路由和工具可以按需使用，应用仍拥有数据和业务流程。

## 广泛对照：从现有方案吸收什么

1. **浏览器平台：组件边界和互操作。** Custom Elements、Shadow DOM 和标准事件提供封装和通信基础。`ElementInternals` 可让合适的自定义控件参与表单提交和校验，但控件作者仍需实现行为和验证跨浏览器体验。[Web Components](https://developer.mozilla.org/en-US/docs/Web/API/Web_components) · [ElementInternals](https://developer.mozilla.org/en-US/docs/Web/API/ElementInternals)
2. **React 和 Vue：声明关系、自动更新。** 借鉴数据变化与 UI 的可预测关系，以及局部状态与可复用组件的组合，而非复制其全部模板或构建体系。对于 custom element，Vue 通常根据 property 是否存在决定赋值方式；React 19 客户端也根据实例 property 判断，但 SSR 会省略对象等非基础类型 props。必须测试元素注册与升级时序。[Vue custom elements](https://vuejs.org/guide/extras/web-components.html#passing-dom-properties) · [React 19](https://react.dev/blog/2024/12/05/react-19#support-for-custom-elements)
3. **Lit：组件实现工具。** Lit 的响应式属性、模板和生命周期可减少组件内部自维护代码；输出仍是标准 custom elements，但运行时依赖仍须打包或加载。它并不自动决定应用的 store、router 或服务端数据所有权。[Lit 组件](https://lit.dev/docs/components/overview/) · [Lit 属性](https://lit.dev/docs/components/properties/)
4. **Vaadin 等数据型组件：封装有价值的复杂性。** 数据表的价值不只是隐藏标签：数据加载、过滤、排序、选择、空状态等也需要一致契约。Vaadin Grid 采用 data provider 支持按需加载；列虚拟化则伴随键盘与屏幕阅读器等取舍。Wise 应借鉴完整问题空间，不必复制其架构。[Vaadin Grid](https://vaadin.com/docs/latest/components/grid) · [Web Component dataProvider](https://cdn.vaadin.com/vaadin-web-components/25.0.0-beta2/elements/vaadin-grid/)
5. **Vue Proxy 和精确订阅：便利并有边界。** Proxy 可提供普通对象式赋值，但深层 mutation、代理身份和解构需要明确语义；当前 PoC 的浅层代理不是深响应式系统。把已知 `$store.path` 解析成订阅目标，可先验证其成本与易用性，再决定是否需要动态依赖追踪。[Vue 响应式基础](https://vuejs.org/guide/essentials/reactivity-fundamentals.html#reactive-proxy-vs-original) · [PoC 研究](../research/web-components-store-binding-research.zh-CN.md)

## 建议收敛到的边界

| 层次 | 可以负责 | 边界与退出方式 |
| --- | --- | --- |
| Widget | 数据和配置到 DOM、键盘与无障碍交互、property、标准事件、必要默认值 | 可以直接以 DOM property 和事件使用，不依赖 Wise store 或 router。 |
| 契约 | TS 类型、组件可配置项、事件 payload、运行时验证和文档 | 一套事实来源尽可能生成多种产物；TS 类型不能替代不可信输入的运行时验证。 |
| 可选便利层 | HTML 数据绑定、store 适配、局部上下文、必要时的路由辅助 | 能不使用；不改变组件标准 API；可替换，明确订阅和清理。 |
| 宿主应用 | 身份认证、业务决策、网络权限、路由与数据所有权、持久化 | 组件和 agent 不应隐式接管这些职责。 |

若为了只绑定一个组件必须采用全局 store、特定 router、模板编译或应用生命周期，则便利层有演变成强制框架的风险。提供 store/router 并不自动构成问题；耦合、排他性和退出成本才是需要验证的因素。

## 表格：减少调用方结构，但不能隐藏必要语义

`cols`、`rows` 是很好的基础输入：调用者无需手写每一行和每一个单元格。建议先以稳定行 ID、空/加载/错误状态和一组可预测的列类型为基础，明确排序、分页、选择谁负责。data feed 应先研究可替换的数据源契约，包含分页或游标、排序筛选、取消过期请求及错误状态，而不是将 URL、认证和业务规则直接写进 widget。

展示表格可以优先考虑原生 `<table>` 语义；交互式 grid 的键盘焦点管理和语义要求不同。WAI 的 table 指南鼓励可行时使用原生 table，grid 指南则要求组合控件的焦点管理。[WAI table](https://www.w3.org/WAI/ARIA/apg/patterns/table/) · [WAI grid](https://www.w3.org/WAI/ARIA/apg/patterns/grid/)

可配置并不意味着必须禁止扩展：应区分可靠、可验证的常用列配置与人类开发者需要的扩展点。agent 可使用受控的序列化格式化选项；可信的宿主 JavaScript 是否允许回调/渲染器应单独决定，不能把两种信任边界混为一谈。

## 表单与状态

`fields`、初始值、校验与提交事件可提供配置式表单，但要以真实流程确定字段依赖、异步校验、错误聚焦、禁用和重置语义。对于单个输入组件，应研究与浏览器原生表单的集成，包括提交值、验证、禁用、重置和状态恢复，而不是只让自建 form widget 能读取它。[HTML 自定义表单控件](https://html.spec.whatwg.org/dev/custom-elements.html#form-associated-custom-elements)

store 可以优先提供 `createStore('orders', { ... })` 和 `$orders.path` 的可选绑定，让简单的纯 HTML/JS 页面减少手动连接。组件事件仍是普通 DOM 事件；声明式适配层可按组件契约提取业务值。浅层不可变更新、名称隔离、释放和错误诊断必须有清晰约定。对 React/Vue 用户，应允许直接使用各自状态和事件，不强迫引入 Wise store。

Router 建议推迟到具体场景需要时：先验证页面导航是否能够由普通链接、浏览器历史或已有路由器完成。只有在这些方式不能满足明确需求时，再设计可选集成，避免过早承担重定向、历史、数据加载和嵌套路由的全部维护成本。

## SSR 与无需框架不是同义词

纯客户端渲染可以服务很多内部应用，但首屏、可索引内容、弱网和禁用脚本需求不同。声明式 Shadow DOM 为服务端提供一个表达 Shadow DOM 的机制；它本身不解决组件服务端执行、状态序列化、请求隔离、样式、客户端恢复或所有元素的 hydration。Lit SSR 文档也明确列出限制，应按目标场景评估。[Declarative Shadow DOM](https://web.dev/articles/declarative-shadow-dom) · [Lit SSR](https://lit.dev/docs/ssr/overview/)

需要分别测试静态 HTML、客户端启动、SSR 输出、JS 不可用时的可用性和恢复，而非仅检查 DOM 中存在自定义标签。浏览器支持与兼容目标要以产品支持矩阵为准。

## AI agent：契约与反馈，而不只是更短的 HTML

让 agent 可靠构建应用需要：可发现的 widget 和类型、带示例的配置契约、运行时 schema、结构化错误、语义事件及可重复验证。TS 有助于开发时验证；远程数据和 agent 产出仍需运行时验证。组件应输出易诊断的错误，便于 agent 修复，而不是将非法输入静默吞掉。

应区分可序列化 UI 规格、可信应用代码和执行中的状态。客户端实际拥有渲染与动作执行权；来自不可信来源的配置只能选择宿主允许的能力。纯粹减少代码量不足以证明 agent 使用体验改善，应比较首次成功率、修复次数与验证成本。

## 建议的纵向验证顺序

1. **先做一个小型订单页面**：列表、筛选、选中行、编辑表单、提交和失败提示。记录表格、表单的结构化配置，以及仍必须手写的部分。
2. **同一 widget 分别在原生 HTML/JS 与 React/Vue 使用**：验证复杂 property、事件、注册时机和状态所有权，不要求源码完全相同。
3. **模拟真实数据源**：延迟、请求乱序、失败、重试、切换筛选与分页；确保组件不依赖某个后端协议。
4. **验证可访问性**：键盘、焦点、屏幕阅读器语义、原生表单提交与重置。先覆盖核心场景，再扩展高级 grid。
5. **验证 agent 工作流**：根据契约生成一次页面；注入错误配置，检查能否诊断和修复。与人类可读、可维护性一起评估。
6. **再决定可选能力**：若反复出现相同连接样板，再推进 store/context/router/派生值；若少量标准 JS 已足够，就维持轻量组合。

验收指标应在实现前与目标应用共同设定，例如完成同一页面所需的公开配置量、组件外手写的协调代码、错误定位时间、agent 生成成功率、交互正确性和浏览器支持；性能应记录数据规模、设备、实际耗时与交互延迟，不凭概念承诺。

## 可能推翻或调整方向的信号

- 真实应用频繁需要 widget 配置无法表达的交互，导致大量特殊字段或反复逃逸到内部 DOM：应重做组件边界，而不是无限增加 props。
- 无框架页面的异步状态、导航和组合代码持续大于所节省的嵌套代码：要重新判断可选运行时是否值得，或承认该应用适合现有框架。
- 抽象让原生表单、键盘、无障碍或框架互操作退化：优先修正契约，不以减少标签数量作为唯一目标。
- agent 生成配置后仍需大量人工修复、无法解释校验结果：先改进契约、示例和反馈，而不是扩大组件目录。

## 来源与本地记录

用户愿景见 [产品愿景](../docs/wise-widgets-vision.zh-CN.md)。Store 的独立实验位于 `/mnt/sdc1/Playground/wise-store-binding-poc`；其研究文档为该目录下 `docs/store-design-research.zh-CN.md`，属于本机路径，不保证随本仓库分发。
