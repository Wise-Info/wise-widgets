# 六大 React/CSS UI 库的 Design Token / 主题变量体系调研

> 调研时间：2026-11-15（America/Los_Angeles）。方法：抓官方文档站 + 官方仓库文档源文件（`.md`/`.mdx`）原文，逐条附 URL；官方未写明的标「未找到」，推断内容标「推断」。
> 版本快照（按抓取页面自述）：Ant Design v6 文档线（含 6.0.0/6.3.0/6.4.0 条目）；Chakra UI `3.38.0`；Material UI 文档线（迁移目录已含 v7/v9/v10）；shadcn/ui `apps/v4` + Tailwind `v4.3`；Radix Themes 官网文档；Mantine `v9.8.1`。
> 注：任务点名 MUI v6/v7、Mantine v7/v8，但官方文档已滚到更新的大版本；下文以「当前文档事实」为准，并标出与目标版本相关的出处。

---

## 1. Ant Design v5/v6

**A** 三层派生：Seed（`colorPrimary`）→ 由 `algorithm` 派生的 Map（`colorPrimaryBg`）→ 批量控制组件的 Alias（`colorLink`），外加组件级 Component Token（默认只覆盖全局，`>=5.8.0` 可给组件配 algorithm）。**B** 事实源是 TS 对象 `ThemeConfig`，没有 CSS 源文件；静态场景用 `theme.getDesignToken()` 或 `@ant-design/static-style-extract`。**C** 默认由 `@ant-design/cssinjs`（官方自述为 Emotion 子集）运行时生成 hash 类名样式注入 `<style>`，用 `:where()` 降权；v6 起默认 CSS 变量，并提供 `zeroRuntime` 改为预编译 `antd.css`。**D** `ConfigProvider theme` 可嵌套继承（`inherit`），dark/compact 算法可叠加，`cssVar.prefix` 默认 `ant`。**E** 组件内部读 token，外部用 `theme.useToken()` 或 `theme.components.Button` 覆盖。**F** 算法派生 + 强类型是长处；运行时生成、SSR 需抽样式、与 Tailwind 共存要排 `@layer` 是代价。**G** 官方 `StyleProvider container={shadowRoot}` 直接支持影子 DOM。
来源：[Customize Theme](https://ant.design/docs/react/customize-theme)、[v5→v6 迁移](https://ant.design/docs/react/migration-v6)、[CSS Compatible](https://ant.design/docs/react/compatible-style)、[cssinjs](https://github.com/ant-design/cssinjs)。

```tsx
const theme = {
  token: { colorPrimary: '#1677ff' },
  algorithm: [theme.darkAlgorithm, theme.compactAlgorithm],
  components: { Button: { algorithm: true, controlHeight: 40 } },
  cssVar: { prefix: 'ant' }, // v6 默认 CSS 变量
  zeroRuntime: true,         // 6.0.0+：改引 antd.css
};
<ConfigProvider theme={theme}>…</ConfigProvider>
```

---

## 2. Chakra UI v3

**A** 四类：`tokens`（原始值，colors/spacing/radii/shadows 等 20 余类，必须写成 `{ value }`）→ `semanticTokens`（`{colors.red}` 引用 + `base`/`_dark` 条件）→ `recipes`/`slotRecipes`（多 variant）；官方称 token 设计「很大程度上受 W3C Design Token Format 影响」。**B** 源是 TS `defineConfig` + `createSystem`，产出框架无关 styling engine，类型靠 `@chakra-ui/cli typegen`。**C** token 物化为 CSS 变量（`var(--chakra-colors-red-200)`，语义 token 一律返回 `var()`），但样式生成仍是 Emotion 运行时——安装文档原文「Today, Chakra UI uses Emotion at runtime」，长期方向是 Panda 式零运行时；`@chakra-ui/react@3.38.0` 的依赖（`@emotion/serialize`、peer `@emotion/react`）印证。**D** `ChakraProvider value={system}`，`cssVarsRoot` 取 `:where(:root, :host)`，前缀 `--chakra-*` 可改；暗色靠 next-themes 的 `.dark` + `_dark`。**E** style props、`css` prop、`useRecipe`/`chakra()`；全局改 `theme.recipes`，`strictTokens` 可强制只用 token。**F** 语义/条件 token 与类型生成很强，代价是运行时而 RSC 需 `"use client"`。**G** 变量作用域含 `:host`，但 Emotion 注入点在 head，文档无 shadow DOM 方案（未找到，属推断）。
来源：[Theming Overview](https://chakra-ui.com/docs/theming/overview)、[Tokens](https://chakra-ui.com/docs/theming/tokens)、[Semantic Tokens](https://chakra-ui.com/docs/theming/semantic-tokens)、[Recipes](https://chakra-ui.com/docs/theming/recipes)、[Installation](https://chakra-ui.com/docs/get-started/installation)、[Dark Mode](https://chakra-ui.com/docs/styling/dark-mode)。

```ts
const config = defineConfig({
  cssVarsPrefix: 'ck',
  theme: {
    tokens: { colors: { red: { value: '#EE0F0F' } } },
    semanticTokens: { colors: { danger: { value: { base: '{colors.red}', _dark: '{colors.darkred}' } } } },
  },
});
export const system = createSystem(defaultConfig, config);
```

> 版本细节：`@chakra-ui/react@3.38.0` 的 `styled-system/system.js` 中 `createSystem` 默认 `cssVarsRoot = ":where(:root, :host)"`；而 `theme/index.js` 导出的主题自带 `":where(html, .chakra-theme)"`——取哪个取决于是否把该 theme 作为 `defaultConfig` 传入。

---

## 3. MUI（CSS theme variables，v6 引入）

**A** 主题域（`palette`/`typography`/`shape`/`spacing`）+ `colorSchemes`（light/dark/任意配色各一套 palette）+ `theme.vars`（变量镜像）+ `*Channel` 通道 token（`primary.mainChannel = '25 118 210'`，供透明色）。命名扁平加前缀：`--mui-palette-primary-main`。**B** 源是 TS `createTheme({ cssVariables: true, colorSchemes })`；light 与 dark 两套变量都在主题创建（构建）时生成。**C** 产物是 `:root` 变量表 + 组件样式里的 `var()`（styled 仍在运行时装样式），SSR 用 `InitColorSchemeScript` 防闪烁。**D** `cssVariables.colorSchemeSelector` 支持 `media`（默认）/`class`/`data`/`.theme-%s` 自定义；`useColorScheme()` 切模式；v7 起开变量后切模式不再重算 theme（需旧行为用 `forceThemeRerender`）。**E** `theme.vars.*`、`sx`、`theme.applyStyles('dark', …)`、`components.MuiX.styleOverrides`；官方禁止再用 `theme.palette.mode` 分支。**F** 官方列出防 SSR 闪烁、无限配色、多标签同步等优点，代价是 HTML 变大/FCP 变长（暗色 TTI 更好）。**G** 变量落 `:root`，shadow DOM 不继承，官方无方案（未找到）。
来源：[Overview](https://mui.com/material-ui/customization/css-theme-variables/overview/)、[Usage](https://mui.com/material-ui/customization/css-theme-variables/usage/)、[Configuration](https://mui.com/material-ui/customization/css-theme-variables/configuration/)、[Upgrade to v7](https://mui.com/material-ui/migration/upgrade-to-v7/)。

```ts
const theme = createTheme({
  cssVariables: { cssVarPrefix: 'mui', colorSchemeSelector: 'class' },
  colorSchemes: { light: true, dark: true },
});
// theme.vars.palette.primary.main -> var(--mui-palette-primary-main)
```

---

## 4. shadcn/ui + Tailwind CSS v4

**A** 无「层」抽象，只有语义成对命名：`background/foreground`、`card`、`popover`、`primary`、`secondary`、`muted`、`accent`、`destructive`、`border`、`input`、`ring`、`chart-1..5`、`sidebar*`、`radius`；surface 省略 `-background` 后缀（`primary` 配 `primary-foreground`），`--radius` 派生 `radius-sm..4xl`。**B** 事实源是项目里的一个 CSS 文件：`:root`/`.dark` 定义 `--primary`，`@theme inline` 映射成 Tailwind 的 `--color-*`；`components.json` 记 `baseColor` 与 `cssVariables`（默认 `true`，初始化后不可改）。**C** Tailwind v4 编译期把 `@theme` 变成真实 CSS 变量（默认只输出用到的，可加 `static`），组件是 CLI 拷入的源码 + className，无运行时。**D** 暗色 = 同名变量在 `.dark` 重定义 + `@custom-variant dark (&:is(.dark *))`，class 由 next-themes 挂到 `<html>`；换肤成本低。**E** utility 直接读变量，新增 token = 定义变量 + `@theme inline` 注册；无组件级 token。**F** 零运行时、生态一体、代码可改；无类型化 token/派生算法，`cssVariables:false` 是初始化时的一次性选择。**G** `:root` 与祖先 `.dark` 在 shadow DOM 均不成立，需改 `:host`/`:host(.dark)`（推断）。
来源：[Theming](https://ui.shadcn.com/docs/theming)、[components.json](https://ui.shadcn.com/docs/components-json)、[Dark mode · Next.js](https://ui.shadcn.com/docs/dark-mode/next)、[Tailwind · Theme variables](https://tailwindcss.com/docs/theme)、[Tailwind · Dark mode](https://tailwindcss.com/docs/dark-mode)。

```css
@custom-variant dark (&:is(.dark *));
@theme inline { --color-primary: var(--primary); --radius-lg: var(--radius); }
:root { --primary: oklch(0.205 0 0); --radius: 0.625rem; }
.dark { --primary: oklch(0.922 0 0); }
```

> 关系注记：shadcn 当前文档把 headless 依赖举例为 `@base-ui/react`（「shadcn/ui follows a headless component architecture… for instance, @base-ui/react or input-otp」），见 [Introduction](https://ui.shadcn.com/docs)。

---

## 5. Radix Themes

**A** 12 步色阶（含 alpha `--red-a1..a12`）+ 语义色（`--accent-surface/-indicator/-track/-contrast`、`--color-background/-panel-solid/-surface/-overlay`）+ 尺寸（`--space-1..9`、`--radius-1..6`、`--radius-factor`、`--scaling`、字号/行高步阶）；文档无 seed→map→alias 式派生叙述（未找到）。**B** 源是官方预编译 CSS（`@radix-ui/themes/styles.css`，可拆 tokens/components/utilities），配置面是 `<Theme>` props（`accentColor`/`grayColor`/`radius`/`scaling`/`panelBackground`/`appearance`）；官方明言「does not come with a built-in styling system… built with vanilla CSS」，无 `css`/`sx`。**C** 纯静态 CSS，变量作用域挂 `.radix-themes` 类，零运行时。**D** `<Theme>` 嵌套继承；暗色靠 `.dark`/`light`/`.dark-theme` 类（推荐 next-themes `attribute="class"`，且不要用 `appearance={resolvedTheme}`）；覆盖=在 `.radix-themes` 上重映射（如 `--indigo-9`）。**E** 组件只吃 props，官方说组件「相对封闭」，自定义组件直接用同一批变量 + Primitives；局部=再包 `<Theme>`。**F** 零运行时、一致性强、CSS 可按色拆分；封闭、无类型化 token、与 Tailwind 混用有 preflight/顺序坑。**G** 变量挂 class 而非 `:root`，对影子根反而友好（推断，官方无 WC 文档）。
来源：[Getting started](https://www.radix-ui.com/themes/docs/overview/getting-started)、[Styling](https://www.radix-ui.com/themes/docs/overview/styling)、[Color](https://www.radix-ui.com/themes/docs/theme/color)、[Dark mode](https://www.radix-ui.com/themes/docs/theme/dark-mode)、[Spacing](https://www.radix-ui.com/themes/docs/theme/spacing)、[Radius](https://www.radix-ui.com/themes/docs/theme/radius)。

```tsx
<Theme accentColor="indigo" grayColor="mauve" radius="large" scaling="95%" appearance="dark">
```
```css
.radix-themes { --indigo-9: #3052f6; --indigo-a9: #3052f6; } /* 改第 9 步换品牌色 */
```

> 与 shadcn 的关系：不同层。Radix Themes 是预样式库，官方让要无样式组件的人去用 Radix Primitives（「Components ship without styles」）；shadcn 走 copy-in 源码 + headless 原语 + Tailwind。来源：[Getting started](https://www.radix-ui.com/themes/docs/overview/getting-started)、[Primitives Introduction](https://www.radix-ui.com/primitives/docs/overview/introduction)。

---

## 6. Mantine（v7 → v9）

**A** 扁平 theme 对象分类：`colors`（每色「至少 10 档」数组）、`primaryColor` + `primaryShade`（可为 `{light,dark}`）、`spacing`、`radius`/`defaultRadius`、`fontSizes`/`lineHeights`/`fontWeights`/`headings`、`shadows`、`breakpoints`、`other`；变量 `--mantine-{类别}-{键}`，颜色另有 `-filled/-light/-outline`。**B** TS 侧 `createTheme()` 与 `DEFAULT_THEME` 深合并；样式侧是预编译 CSS Modules（官方称「99% … generated with CSS modules」），v7 起移除 Emotion、各包自带原生 CSS。**C** 组件样式为静态 CSS；theme→变量由 `MantineProvider` 运行时写入 `<style>`，默认作用于 `:root` 与 `:host`、默认去重，`withCssVariables={false}` 可改为自管。**D** `data-mantine-color-scheme` 挂 `<html>`（`ColorSchemeScript` 防 FOUC），支持 light/dark/auto；覆盖用 `theme.components.Button.extend({classNames,styles,defaultProps,vars})`。**E** CSS Modules 里写 `var(--mantine-spacing-md)`，props/style props 同理；`vars` 可按 props 注入组件级变量。**F** 零 CSS-in-JS、体积性能好、可 headless（不 import styles.css）；变量注入仍在运行时、键名要手写。**G** 默认选择器含 `:host` 且 `cssVariablesSelector` 可配，是六家里对 shadow DOM 最友好的一档（组件 CSS 需自行注入影子根，属推断）。
来源：[Theme object](https://mantine.dev/theming/theme-object/)、[CSS variables](https://mantine.dev/styles/css-variables/)、[MantineProvider](https://mantine.dev/theming/mantine-provider/)、[Styles performance](https://mantine.dev/styles/styles-performance/)、[Color schemes](https://mantine.dev/theming/color-schemes/)、[v7.0.0 changelog](https://mantine.dev/changelog/7-0-0/)。

```ts
const theme = createTheme({ primaryColor: 'deepBlue', colors: { deepBlue: ['#eef3ff', '#dce4f5', /* … */] } });
<MantineProvider theme={theme} cssVariablesSelector=":host" defaultColorScheme="auto">
```

---

## 横向对比表

| 库 | token 分层 | 源格式 | 构建 | 产物 | 命名 | 主题机制 | 组件消费 | 是否运行时 | 对 WC 友好度 |
|---|---|---|---|---|---|---|---|---|---|
| **Ant Design v6** | Seed → Map(algorithm) → Alias → Component | TS `ThemeConfig` | cssinjs 运行时；`zeroRuntime` 可预抽 | `<style>` + hash class + CSS 变量 | camelCase token；`cssVar.prefix` 默认 `ant` | `ConfigProvider theme`，可嵌套；algorithm 组合 | `useToken` / `theme.components.X` | 是（v6 可关） | 中：`StyleProvider container=ShadowRoot` 官方支持 |
| **Chakra v3** | tokens → semanticTokens（条件值）→ recipes/slotRecipes | TS `defineConfig` + `createSystem` | 运行时 Emotion + typegen | CSS 变量 `--chakra-*` + Emotion 类 | `--chakra-colors-red-200`，前缀可配 | `ChakraProvider`；`_dark` + `.dark` | style props / `css` / `useRecipe` | 是（官方称将转零运行时） | 中：变量作用域含 `:host`，样式注入需自解 |
| **MUI** | 主题域 + `colorSchemes` + `theme.vars` + `*Channel` | TS `createTheme({cssVariables})` | 主题创建时生成（light+dark） | `:root` 变量 + `var()` | `--mui-palette-primary-main`，前缀可配 | `colorSchemeSelector`: media/class/data/自定义 | `theme.vars.*`、`sx`、`applyStyles` | 部分（变量静态，组件样式仍走 styled 引擎） | 低：变量在 `:root`，无官方 shadow 方案 |
| **shadcn + TW4** | 无语义分层，成对语义命名 + `radius` 派生 | 项目 CSS（`:root`/`.dark` + `@theme inline`） | Tailwind v4 编译期 | 静态 CSS，变量落 `:root` | `--primary` / `--primary-foreground` | `.dark` + `@custom-variant` + next-themes | 直接写 utility | 否 | 中低：需改 `:host` 与宿主暗色选择器 |
| **Radix Themes** | 12 步色阶 + 语义色 + 空间/圆角/缩放 | 官方预编译 CSS + `<Theme>` props | 构建期（库侧完成） | 静态 CSS，变量挂 `.radix-themes` | `--accent-9` / `--space-4` / `--radius-3` | `<Theme>` 嵌套 + `.dark`/`.light` | 组件 props + 直接 `var()` | 否 | 较高：作用域是 class 而非 `:root` |
| **Mantine v9** | 扁平分类（colors/spacing/radius/…） | TS `createTheme` | 样式构建期；变量运行时注入 | 静态 CSS + `<style>` 变量表 | `--mantine-color-blue-1` / `--mantine-spacing-md` | `data-mantine-color-scheme` + `ColorSchemeScript` | CSS Modules / props / `extend` | 部分（仅变量） | 高：默认含 `:host`，选择器可配 |

---

## 横向结论（CSS 变量 vs CSS-in-JS）

1. **收敛方向一致：token → CSS 变量，样式生成尽量前移到构建期。** Ant Design v6 从纯 CSS-in-JS 转为「默认 CSS 变量 + 可选 `zeroRuntime`」；Mantine v7 删掉 Emotion 换 CSS Modules + CSS 变量；MUI 把变量当主题一等产物；Chakra 明确把零运行时列为路线图（[migration-v6](https://ant.design/docs/react/migration-v6)、[Mantine v7](https://mantine.dev/changelog/7-0-0/)、[MUI Usage](https://mui.com/material-ui/customization/css-theme-variables/usage/)、[Chakra Installation](https://chakra-ui.com/docs/get-started/installation)）。
2. **CSS 变量买到的三件事**：SSR 无闪烁（MUI/Mantine 都靠脚本预置 + 变量）、换肤不必重算 JS 主题（MUI v7 默认不再重算，见 [Upgrade to v7](https://mui.com/material-ui/migration/upgrade-to-v7/)）、跨技术栈可读（Tailwind 直接 `var(--primary)`）。
3. **代价**：变量必须依附某个选择器（`:root` 天然不利 shadow DOM）、命名要手工维护、缺派生能力时只能靠约定；AntD 的 algorithm 是少数派。
4. **CSS-in-JS 仍有的价值**：按 props 动态算样式（Mantine `vars`、Chakra 条件 token 都在补这块）、开发期体验好；但其运行时成本与 RSC 限制已被各家官方文档公开承认。
5. **对 WC 的适配成本排序（据各家注入点机制推断）**：Mantine（`:host` 默认）≈ Radix Themes（class 作用域）< Ant Design（官方 `container: ShadowRoot`）< Chakra（变量可落 host，样式注入需改 cache）< shadcn/Tailwind（要改写 `:root`/`.dark`）< MUI（`:root`，无官方方案）。

---

## 未找到 / 需谨慎引用的点

- Ant Design：`docs/react/css-variables` 在 ant.design 返回 404（2026-11 抓取），现行文档未列 `--ant-*` 变量清单；`cssVar` 在 API 表默认值写作 `-`（「v6 默认开启」由迁移文档「uses CSS variables by default」佐证）。
- Chakra：官方无 shadow DOM 文档；`cssVarsRoot` 的 `:host` 默认值来自发布包源码（`@chakra-ui/react@3.38.0` 的 `styled-system/system.js`），非文档明示；Emotion 注入点改造属推断。
- MUI：未找到「`cssVariables` 在 v7 默认开启」的官方表述，文档一律以「启用后」描述。
- shadcn：未找到任何 Web Components 说明；`components.json.style` 的取值集合未在文档中完整枚举（示例出现 `base-nova`）。
- Radix Themes：无 token 分层/派生概念，无 WC 文档。
- Mantine：官方文档已是 v9.8.1；自定义 `fontSizes` 的 camelCase 键**不做** kebab 转换（官方明确警告，见 [CSS variables](https://mantine.dev/styles/css-variables/)）。

---

## 附：对本仓库（wise-widgets，Web Components）的三条可操作建议

> 基于上述事实的工程建议，非官方结论。

1. **token 单一事实源放 CSS**：Radix Themes / shadcn / Mantine 最终事实源都是 CSS 变量，TS 只当生成器/类型来源；对应到本仓库 = 一份 `:host` 作用域 variables 文件 + 可选 TS 类型生成，换肤不进入运行时代码。
2. **默认定义在 `:host`，并给 `:root` 兜底**（Mantine、Chakra 的做法），同一组件在 light DOM 与 shadow DOM 都能取值。
3. **暗色用宿主可判定的选择器**（`:host([data-theme="dark"])` / `:host(.dark)`），不要依赖文档根 `.dark`——shadcn/MUI 的 `.dark` 方案在影子根内会失效。
