# Storybook Autodocs 组件文档约定

> 目的：记录从 `wi-icon` story 调整中沉淀出的 Storybook autodocs 规则。后续所有组件 story 都应按这个模式组织 props、CSS 变量和示例。

## ArgTypes 分组

每个组件的 `argTypes` 必须使用 `table.category` 分组，至少包含：

- `Props`：组件的正式 props / attributes。
- `CSS Variables`：组件暴露给使用者的 CSS custom properties。

如果组件有事件、slots 或 parts，可继续增加：

- `Events`
- `Slots`
- `Parts`

示例：

```ts
argTypes: {
  size: {
    control: 'text',
    description: 'Size token or integer pixel size.',
    table: {
      category: 'Props',
      type: { summary: "'small' | 'middle' | number" },
    },
  },
  '--wi-icon-size': {
    control: 'text',
    description: 'CSS custom property for overriding the rendered icon size.',
    table: {
      category: 'CSS Variables',
      type: { summary: '<length>' },
      defaultValue: { summary: 'from size prop' },
    },
  },
}
```

## CSS 变量必须进入 Autodocs 表

组件如果支持 CSS 变量，不应只在 README 或 SCSS 中出现。Storybook autodocs 的 props 表必须展示：

- 变量名。
- 类型，例如 `<length>`、`<color>`、`<number>`。
- 默认值来源。
- 使用意图。

这能让使用者在同一张组件 API 表里看到“props 控制”和“CSS 自定义”的边界。

## 尺寸类 Story 必须展示真实值

当组件提供语义化 size token 时，`Sizes` story 必须展示 token 到真实渲染值的映射。

示例：

| size token | rendered size |
| --- | --- |
| `small` | `16px` |
| `middle` | `24px` |
| `large` | `32px` |

如果组件同时接受 number，应明确数字的单位和范围，例如“integer pixel value from `8px` to `128px`”。

## Controls 要匹配真实 API

如果某个 prop 同时接受 token/text 和 number，不要使用只支持固定枚举的 `inline-radio`。应改用 `text` 或其他更贴近真实输入的 control，并在 description 和 story 中解释合法值。

例如 `wi-icon`:

- `size` 同时接受 size token 和整数像素值。
- `weight` 同时接受 CSS 常见字重名称和整数数值；不要把 `lighter` / `bolder` 这类依赖父级上下文的相对关键字设计成固定映射，也不要引入当前字体不支持的数值段。

## 后续组件检查项

- [ ] `argTypes` 已按 `Props`、`CSS Variables` 等分类。
- [ ] CSS 变量已进入 autodocs 表。
- [ ] 尺寸 token 已在 `Sizes` story 中展示真实像素或 CSS 值。
- [ ] 支持 number 的 prop 已说明整数/范围/单位。
- [ ] 同时支持 text 和 number 的 prop 已在 control、description、story 中说明两种输入方式。
