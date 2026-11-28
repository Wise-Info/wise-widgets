# `wi-icon` 组件设计方案

> 状态：设计待确认。本文只规划 `wi-icon` 的接口、实现边界、Storybook 覆盖和实施清单，确认后再进入开发。

## 背景

当前仓库已经存在 `src/components/wi-icon/` 骨架，并且 `src/components/index.ts` 与 `package.json` 已包含 `wi-icon` 导出路径。但组件目前只注册了空的 Lit custom element，没有实际渲染、类型、schema、normalizer、README 内容或 stories。

根据 `docs.local/component_design_to_code_guide.zh-CN.md` 和 `docs.local/design_philosophy.md`，`wi-icon` 应满足：

- 保持 Web Components 原生可用：`<wi-icon icon="e88a"></wi-icon>`。
- 简单属性可作为 attribute，复杂配置通过 property。
- 面向 agent 的 props 必须可序列化、可 schema 验证、可 normalizer 收敛。
- 小型枚举优先，避免任意函数、HTML 字符串和内联脚本。
- README、TypeScript props、JSON Schema、normalizer、Storybook、确定性降级行为需要作为完成标准。

## 设计目标

`wi-icon` 是轻量图标渲染器，不承担按钮、链接、菜单项等交互语义。它的职责是把稳定的图标标识渲染成内联视觉符号，并在需要时提供可访问名称。

优先目标：

- 支持 font icon：沿用历史库的 4 位十六进制码点方式，默认使用 `--font-icon` / Material Symbols 字体。
- 支持 SVG sprite：通过 `<svg><use href="..."></use></svg>` 使用宿主注册的 symbol。
- 支持尺寸、字重、旋转动画和语义化用途。
- 在 `wi-button` 等组件中可复用，逐步替换当前 button 内部直接输出 icon 文本的方式。
- 对 agent 安全：不允许传入 raw SVG、HTML、JS 回调或任意 CSS 字符串。

非目标：

- 不内置完整图标库，不打包第三方 icon set。
- 不提供 icon search/catalog UI。
- 不把 icon 做成可点击按钮；交互场景应使用 `wi-button icon-only` 或未来的 `wi-icon-button`。
- 不支持从 URL 加载任意 SVG 文件，避免注入和跨域不确定性。

## 历史库参考

| 来源                                                                         | 技术栈     | 支持类型      | 关键 props                                             | 可访问性                                             | 交互                  | 可复用经验                                                              | 不建议照搬                                                                           |
| ---------------------------------------------------------------------------- | ---------- | ------------- | ------------------------------------------------------ | ---------------------------------------------------- | --------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `/home/lane/Works/wise-widgets--react/components/WidgetIcon`                 | Vue SFC/TS | `font`, `svg` | `type`, `icon`, `label`, `size`, `weight`, `svgPrefix` | `title`                                              | 无                    | 双模式、4 位 hex 校验、字重枚举、CSS 变量 `--icon-size`/`--icon-weight` | `title` 不足以完整表达语义；`size` 任意数字校验逻辑较松                              |
| `/home/lane/Playground/rs-fe-common/rs-fe-common--notes/src/components/Icon` | React/TS   | `font`, `svg` | `type`, `icon`, `label`, `size`, `weight`, `svgPrefix` | SVG 设置 `aria-label`/`title`；无 label 时保持装饰性 | 透传 React HTML attrs | `IconPropEnums`、`resolveIconProp`、测试覆盖、Storybook 分类清晰        | React attrs/className/style 不适合作为 agent 主 API；font label 需要更明确的 SR 方案 |
| `/home/lane/Playground/nio-widgets/components/WidgetIcon`                    | Vue JS     | `svg`         | `type`, `auto`, `width`, `height`, `icon`, `label`     | `title`                                              | `click` emit          | SVG sprite 模型简单，`auto` 适合容器填充                                | 组件自身 click 会混淆图标与按钮语义；`width/height` 双轴会增加选择空间               |

结论：

- 采用较新 React/notes 版本作为主线：`font/svg` 双模式、枚举化 size/weight、独立工具函数、测试和 story 结构。
- 吸收 nio 的 SVG sprite 简洁性，但不保留 `click` emit 作为 icon 主能力。
- 在 Web Components 中改用反射 attribute + property，新增 schema/normalizer，补齐可访问性和降级策略。

## 主流 UI 库横向比较

| UI 库       | 图标模型                                                              | 尺寸/颜色                                                | 可访问性                                                                             | 对 `wi-icon` 的启发                                                       | 差异                                                                                                         |
| ----------- | --------------------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Material UI | 同时提供 SVG icon components、`SvgIcon` wrapper、font `Icon`          | `fontSize`、主题 `color`、`sx`                           | 装饰性图标默认隐藏；语义 SVG 使用 `titleAccess`/`role="img"`；语义 font 需要额外文本 | 区分装饰性和语义图标；SVG 默认继承 currentColor；24x24 viewBox 是合理默认 | MUI 面向 React，可接受 component/children；`wise-widgets` 面向 schema，不接受 raw children 作为 agent 主路径 |
| Ant Design  | `@ant-design/icons` 独立包，图标是 React 组件                         | `style.fontSize/color`，`rotate`，`spin`，`twoToneColor` | 依赖 SVG 组件语义                                                                    | `spin`、`rotate` 是常用、低风险的图标行为                                 | `twoToneColor` 与具体图标库绑定，暂不纳入核心 API                                                            |
| Chakra UI   | `Icon` 是 SVG 容器，不内置图标；鼓励配合 `react-icons`/`lucide-react` | 继承系统样式能力，如 `boxSize`、`color`                  | 由子 SVG/外层用途负责                                                                | 不内置 icon set，保持轻量；尺寸用 token/长度统一                          | Chakra 依赖 React composition；`wise-widgets` 不能让 agent 传任意 React child                                |

参考来源：

- Material UI Icons: https://mui.com/material-ui/icons/
- Material UI Material Icons: https://mui.com/material-ui/material-icons/
- Ant Design Icon: https://5x.ant.design/components/icon/
- Chakra UI Icon: https://www.chakra-ui.com/docs/components/icon

## 推荐 API

### Props

```ts
export const WiIconPropEnum = {
  type: ['font', 'svg'] as const,
  size: ['inherit', 'micro', 'mini', 'small', 'middle', 'large', 'extra', 'macro'] as const,
  weight: ['100', '200', '300', '400', '500', '600', '700', 'thin', 'extra-light', 'light', 'normal', 'regular', 'medium', 'semi-bold', 'bold'] as const,
  usage: ['inherit', 'muted', 'normal', 'safe', 'notice', 'caution', 'danger'] as const,
  state: ['default', 'running', 'disabled'] as const,
} as const;

export interface WiIconProps {
  type?: 'font' | 'svg';
  icon: string;
  label?: string;
  decorative?: boolean;
  size?: WiIconSize;
  weight?: WiIconWeight;
  usage?: WiIconUsage;
  state?: WiIconState;
  spin?: boolean;
  rotate?: 0 | 90 | 180 | 270;
  svgPrefix?: string;
  viewBox?: string;
}
```

### 默认值

```ts
export const WiIconDefaults = {
  type: 'font',
  size: 'middle',
  weight: '200',
  usage: 'inherit',
  state: 'default',
  decorative: true,
  spin: false,
  rotate: 0,
  svgPrefix: 'icon-',
  viewBox: '0 0 24 24',
} as const;
```

### 属性映射

| Prop         | Attribute    | 类型        | 默认值       | 说明                                                  |
| ------------ | ------------ | ----------- | ------------ | ----------------------------------------------------- |
| `type`       | `type`       | enum        | `font`       | `font` 渲染码点字符；`svg` 渲染 sprite symbol         |
| `icon`       | `icon`       | string      | 必填但可降级 | font 模式要求 4 位 hex；svg 模式为 symbol id          |
| `label`      | `label`      | string      | `undefined`  | 语义图标的可访问名称                                  |
| `decorative` | `decorative` | boolean     | `true`       | 装饰性图标设置 `aria-hidden="true"`                   |
| `size`       | `size`       | enum        | `middle`     | 映射尺寸 token；`inherit` 使用当前字体尺寸            |
| `weight`     | `weight`     | enum/number | `200`        | CSS 常见字重名称或 `100..700` 整数，仅 font 模式生效 |
| `usage`      | `usage`      | enum        | `inherit`    | 语义色彩，默认继承 currentColor                       |
| `state`      | `state`      | enum        | `default`    | `running` 启用旋转并表达忙碌视觉；`disabled` 弱化颜色 |
| `spin`       | `spin`       | boolean     | `false`      | 强制旋转动画                                          |
| `rotate`     | `rotate`     | enum number | `0`          | 只允许 `0/90/180/270`，避免任意 CSS                   |
| `svgPrefix`  | `svg-prefix` | string      | `icon-`      | svg 模式生成 `#${svgPrefix}${icon}`                   |
| `viewBox`    | `view-box`   | string      | `0 0 24 24`  | svg 模式 viewBox；normalizer 只接受安全数字格式       |

### 渲染规则

font 模式：

```html
<span
  part="icon"
  class="wi-icon wi-icon--font"
  aria-hidden="true">
  {String.fromCodePoint(parseInt(icon, 16))}
</span>
```

svg 模式：

```html
<svg
  part="icon"
  class="wi-icon wi-icon--svg"
  viewBox="0 0 24 24"
  aria-hidden="true">
  <use href="#icon-copy"></use>
</svg>
```

可访问性：

- 默认 `decorative=true`，设置 `aria-hidden="true"`。
- 当 `decorative=false` 且 `label` 有值时，设置 `role="img"` 和 `aria-label=label`。
- 当 `decorative=false` 但缺少 `label` 时，normalizer 将其收敛为 `decorative=true`，并在开发环境 warning。
- `wi-icon` 不设置 `tabindex`，不响应 click；交互语义交给外层按钮或链接。

### 样式设计

CSS 变量：

| 变量                      | 默认值         | 说明                  |
| ------------------------- | -------------- | --------------------- |
| `--wi-icon-size`          | 由 `size` 映射 | 图标盒子尺寸          |
| `--wi-icon-weight`        | `200`          | Material Symbols 字重 |
| `--wi-icon-color`         | `currentColor` | 图标颜色              |
| `--wi-icon-spin-duration` | `1s`           | 旋转速度              |

尺寸建议映射到现有 size tokens：

| size      | 建议尺寸                       |
| --------- | ------------------------------ |
| `inherit` | `1em`                          |
| `micro`   | `12px` 或现有 token 中最接近值 |
| `mini`    | `14px`                         |
| `small`   | `16px`                         |
| `middle`  | `24px`                         |
| `large`   | `32px`                         |
| `extra`   | `48px`                         |
| `macro`   | `64px`                         |

颜色策略：

- 默认 `usage="inherit"`，让 icon 继承父元素颜色，便于嵌入 button/tag/notification。
- `usage` 只映射语义 token，不接受任意颜色字符串。
- `state="disabled"` 覆盖为 disabled token。

## Agent Schema 与 Normalizer

`schema.ts` 应导出：

```ts
export const wiIconSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    type: { enum: WiIconPropEnum.type },
    icon: { type: 'string', minLength: 1 },
    label: { type: 'string' },
    decorative: { type: 'boolean' },
    size: { enum: WiIconPropEnum.size },
    weight: { enum: WiIconPropEnum.weight },
    usage: { enum: WiIconPropEnum.usage },
    state: { enum: WiIconPropEnum.state },
    spin: { type: 'boolean' },
    rotate: { enum: [0, 90, 180, 270] },
    svgPrefix: { type: 'string' },
    viewBox: { type: 'string' },
  },
  required: ['icon'],
} as const;
```

`normalize.ts` 应处理：

- 非 object 输入返回默认 props。
- `type` 非法回退 `font`。
- font 模式 `icon` 非 4 位 hex 时回退到 fallback icon，例如 `e88a`，并记录 warning。
- svg 模式 `icon` 只允许安全 ID：`^[A-Za-z][A-Za-z0-9_-]*$`；非法时回退 fallback。
- `decorative=false` 但无 `label` 时回退 `decorative=true`。
- `size/weight/usage/state/rotate` 非法时回退默认值。
- `viewBox` 只接受 4 个数字组成的格式，否则回退 `0 0 24 24`。

## 与其他组件的关系

- `wi-button` 的 `icon?: string` 可在第一阶段继续保持 string API，但内部改为渲染 `<wi-icon .icon=${this.icon}>`。
- 后续可引入共享类型 `WiIconSource = string | WiIconProps`，让 button/tag/notification 支持更完整的 icon 配置。
- 第一阶段不要求所有依赖 icon 的组件同步改造，避免扩大变更面。

## Storybook 设计

新增文件：`stories/components/wi-icon/wi-icon.stories.ts`

Story 规划：

| Story                   | 目的                    | 覆盖点                                                           |
| ----------------------- | ----------------------- | ---------------------------------------------------------------- |
| `Default`               | 控件面板基础使用        | `type/icon/label/decorative/size/weight/usage/state/spin/rotate` |
| `FontIcons`             | 展示 font icon 基础渲染 | 4 位 hex、默认继承颜色                                           |
| `SvgSprite`             | 展示 SVG sprite 用法    | `type="svg"`、`svgPrefix`、`viewBox`；story 内注入测试 symbol    |
| `Sizes`                 | 尺寸枚举                | `inherit/micro/mini/small/middle/large/extra/macro`              |
| `Weights`               | font 字重               | `100` 到 `700`                                                   |
| `Usage`                 | 语义色彩                | `inherit/muted/normal/safe/notice/caution/danger`                |
| `States`                | 状态                    | `default/running/disabled` 与 `spin`                             |
| `Accessibility`         | 装饰性与语义图标        | `decorative=true`、`decorative=false + label`                    |
| `InvalidInputFallbacks` | 降级展示                | 非法 font icon、非法 svg id、非法 viewBox 的预期结果             |

Storybook 控件建议：

- `type`: inline-radio。
- `icon`: text，默认 `e88a`。
- `size`, `weight`, `usage`, `state`, `rotate`: inline-radio/select。
- `decorative`, `spin`: boolean。
- `label`, `svgPrefix`, `viewBox`: text。

## 测试计划

建议新增 Vitest 单元测试：

- font 模式渲染 `<span>`，包含正确 Unicode 字符和 class/part。
- svg 模式渲染 `<svg><use href="#icon-copy">`。
- `label + decorative=false` 输出 `role="img"` 和 `aria-label`。
- 默认装饰性输出 `aria-hidden="true"`。
- `state="running"` 或 `spin=true` 添加旋转 class/attribute。
- normalizer 对非法输入执行确定性回退。

## 实施文件清单

预计新增/修改：

- `src/components/wi-icon/types.ts`
- `src/components/wi-icon/schema.ts`
- `src/components/wi-icon/normalize.ts`
- `src/components/wi-icon/wi-icon.ts`
- `src/components/wi-icon/wi-icon.scss`
- `src/components/wi-icon/index.ts`
- `src/components/wi-icon/README.md`
- `stories/components/wi-icon/wi-icon.stories.ts`
- 可选：`src/components/wi-button/wi-button.ts` 内部改用 `wi-icon`
- 可选：`src/components/wi-button/README.md` 补充 icon 行为

## 待确认勾选列表

请勾选后我再实施开发：

- [ ] 采用 `font` + `svg` 双模式，默认 `type="font"`。
- [x] font 模式继续使用 4 位十六进制码点，例如 `e88a`。
- [ ] SVG 模式只支持 sprite symbol，不支持传入 raw SVG/HTML/URL。
- [x] 默认 `decorative=true`；语义图标必须显式设置 `decorative=false` 且提供 `label`。
- [x] `size` 使用枚举 token，不开放任意 CSS length 作为 agent API。
- [ ] `usage` 使用语义枚举，默认继承 `currentColor`。
- [x] 保留 `weight`，仅 font 模式生效。
- [ ] 支持 `spin` 和 `rotate=0|90|180|270`。
- [x] 实现 `types.ts`、`schema.ts`、`normalize.ts`，即使其他组件尚未完全采用 schema。
- [x] 新增 `wi-icon` Storybook，包含上文 9 个 stories。
- [x] 本轮开发同步把 `wi-button` 内部 icon 渲染改为 `<wi-icon>`。
- [ ] 本轮开发暂不改其他组件的 icon API，只为后续迁移预留 `WiIconProps`。

Lane Comment:

这一期尽考虑 font 方案. 使用 Google Material Symbols 字体，icon 由 4 位 hex code point 定义.
未来可能会考虑以 icon name map 来指向 hex code point . (可以考虑在编译时转换. 但目前不急)

svg 方案作为后续补充.

提供 a11y 的支持. 为 icon 添加 title 属性 和 其他 a11y 属性. 以及你之前提到的 decorative 属性.

在 README.md 中为 ai-agent 提供 说明 并指向一些配套文件.

同时编写 unit test 来覆盖所有代码片段.
