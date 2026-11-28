# 六大企业级设计系统 Token 体系对比调研

调研以官方文档 / 官方仓库源码 / npm 发布物为准（2026-11 时点可访问内容）。凡官方未公开的信息标为“未找到”，不做推测。

---

## 1. Adobe Spectrum

**A. 分层**：primitive（`blue-900`、`spacing-100`）→ semantic（`accent-background-color-default`，状态用 `-default/-hover/-down` 后缀）→ component-specific（`tooltip-maximum-width`、`divider-thickness-medium`）。官方称“三层”，semantic 是消费者应主要使用的一层。下一代 Design Data Specification 改为 Foundation → Platform → Product 级联（[Understanding Spectrum tokens](https://opensource.adobe.com/spectrum-design-data/articles/understanding-spectrum-tokens/)）。

**B. 源格式**：JSON，按组件拆文件（`packages/tokens/src/button.json` 等），字段为 `value`、`component`、`uuid`，别名写作 `{spacing-300}`；`@adobe/spectrum-tokens` 已标注为 legacy 生成物，canonical 数据在 `packages/design-data`（[tokens README](https://github.com/adobe/spectrum-design-data/blob/main/packages/tokens/README.md)）。CSS 构建使用 Style Dictionary（[spectrum-css/tokens README](https://github.com/adobe/spectrum-css/blob/main/tokens/README.md)）。

**C. 产物**：CSS 自定义属性，前缀 `--spectrum-`；拆成 `global-vars.css`、`light-vars.css`、`dark-vars.css`、`medium-vars.css`、`large-vars.css`，另生成内部 `--system-*` 映射（README 明确“不要覆盖”）。

```css
:root {
  --spectrum-accent-background-color-default: var(--spectrum-accent-color-900);
}
/* 组件层变量名示例：--spectrum-button-background-color-default */
```

**D. 主题**：Spectrum CSS 用 class：`.spectrum--light`、`.spectrum--dark`、`.spectrum--medium`、`.spectrum--large`；Web Components 用 `<sp-theme system="spectrum|express|spectrum-two" color="light|dark" scale="medium|large">`（[sp-theme 文档](https://opensource.adobe.com/spectrum-web-components/tools/theme/)）。

**E. 组件消费**：组件样式在 shadow root 内写 `var(--spectrum-*)`；主题片段在 `:host, :root` 上声明变量（[tokens-v2/light-vars.css](https://unpkg.com/@spectrum-web-components/styles@1.12.6/tokens-v2/light-vars.css)），因此变量随宿主继承进入各 shadow root。

**F. 共享与边界**：全局 `--spectrum-*` 跨组件共享；`--system-*` 是“组件 class 样式 → 核心 token”的内部桥接层，官方声明命名不稳定、不可扩展（tokens README）。

**G. 评价**：为 Web Components 原生设计，主题可嵌套、可局部覆盖；代价是 S1/S2 双轨与大量 legacy 别名，`--system-*` 这类实现细节容易误用。

---

## 2. IBM Carbon

**A. 分层**：调色板 `@carbon/colors`（`blue.60`）→ theme/core token（`background`、`layer-01`、`text-primary`，role-based）→ component token（`button.tokens.json` 中的 `button-danger-active`）。官方术语为 “core tokens / component tokens”（[themes/tokens README](https://github.com/carbon-design-system/carbon/blob/main/packages/themes/tokens/README.md)）。

**B. 源格式**：DTCG 2025.10 JSON，每主题一个目录（`white/g10/g90/g100`），token 必须含 `$type`/`$value`/`$description`，别名 `{gray.80}`，带 alpha 时用 JSON Pointer `$ref`；`themes.resolver.json` 组合 palette 与 theme。每个主题跑一次 Style Dictionary，生成 Sass/JS/元数据（同上 README）。

**C. 产物**：Sass maps/变量、JS 模块 + d.ts、theme metadata；CSS 自定义属性由 Sass mixin 发出，`$background` ↔ `--cds-background`；另有 `--cds-spacing-01…`、`--cds-body-01-*`（[编译后的 styles.css](https://unpkg.com/@carbon/styles@1.119.0/css/styles.css)）。

**D. 主题**：四个主题挂 class：`.cds--white`、`.cds--g10`、`.cds--g90`、`.cds--g100`（React `<Theme theme>` 只是加该 class，[Theme/index.tsx](https://github.com/carbon-design-system/carbon/blob/main/packages/react/src/components/Theme/index.tsx)）；这些 class 同时设置 `color-scheme` 与全套变量，`:root` 仅放网格/密度等全局非主题 token。

**E. 组件消费**：组件用 Sass 变量，其值就是 `var(--cds-*)`；`@include theme()` 输出变量并处理 forced-colors（[scss/_theme.scss](https://github.com/carbon-design-system/carbon/blob/main/packages/styles/scss/_theme.scss)）。

**F. 共享与边界**：全局 `--cds-*`；上下文 layer token（`--cds-layer`、`--cds-field`）由 `.cds--layer-one/two/three` 重新赋值，源码注释解释了“为什么必须在每个 layer/theme 处重新 emit”（否则会被 `:root` 值钉死）；组件 token 仍处全局命名空间。

**G. 评价**：DTCG + Style Dictionary 的标准管线，主题与 layer 体系最完整；但必须有主题 class 才产生颜色变量，主题切换依赖 class 而非 `data-*`。Web Components：`@carbon/web-components` 依赖 `@carbon/styles`，编译产物中可见 `:root,.cds--layer-one{--cds-layer:…}` 与 `var(--cds-*)`（[button.scss.js](https://unpkg.com/@carbon/web-components@2.65.0/es/components/button/button.scss.js)），变量可继承进 shadow root。

---

## 3. Salesforce Lightning Design System 2

**A. 分层**：SLDS 2 不再使用 design token，改为 styling hooks 两层：global `--slds-g-*`（语义色 / system palette / palette）与 component `--slds-c-*`（默认值引用 global hook）。官方给出的链路：`#066AFE` → `--slds-g-color-accent-container-1` → `--slds-c-button-color-background`（[Global Styling Hooks](https://www.lightningdesignsystem.com/2e1ef8501/v/0/p/777f5a-global-styling-hooks)）。

**B. 源格式**：未找到公开的 token 源文件格式与构建管线。官方仅说明 SLDS 1 design token 仍可用、SLDS 2 主题不含 token（[Design Tokens（已弃用）](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-design-tokens.md)）。

**C. 产物**：CSS 自定义属性；公开的命名规范文档未找到，可观察到 `--slds-g-` 前缀后按族类分组：color / shadow / border-radius / typography / spacing / sizing，同族以数字序列扩展（`--slds-g-spacing-2`、`--slds-g-color-surface-container-1`）。组件级为 `--slds-c-<component>-<property>`（[Component-level hooks](https://www.lightningdesignsystem.com/2e1ef8501/v/0/p/0213f9-component-level-styling-hooks)）。

**D. 主题**：由 org 主题（Salesforce Cosmos / 自定义 SLDS 2 主题）与 Themes & Branding 驱动，semantic hook 随主题换值；spacing 还支持 density-aware（comfy/compact）。未找到 CSS 选择器层面的主题约定（如 `[data-theme]`）。

**E. 组件消费**：LWC 中在 `:host` 上重设 hook，再在组件内部 `var()` 使用：

```css
:host { --slds-c-button-brand-color-background: var(--slds-g-orange-70); }
```

**F. 边界**：global 管全局、component 管单组件；文档明确“改 global → 所有引用组件更新，改 component → 只影响该组件”。

**G. 评价**：shadow DOM 适配是显式设计目标（官方称 component hooks “inherited through Shadow DOM boundaries”）；但组件级 hooks 的两处官方口径不一致：LWC 开发者指南称 SLDS 2 暂不支持、建议留在 SLDS 1，设计站页面则标为 developer preview。文档还警告编译期会替换变量、运行时 `getPropertyValue` 不可用，且禁止直接覆盖 `.slds-*` 类。

---

## 4. Shopify Polaris

**A. 分层**：单层语义 token：`base` 主题定义全套 token，`light/dark/...` 只写差异（partial theme）；裸色值放在 `colors.ts` 调色板。未发现组件级 token 层（发布 CSS 中没有 `--p-button-*` 之类变量）。

**B. 源格式**：TypeScript（`polaris-tokens/src/themes/base/*.ts` 与 `light.ts`/`dark.ts`），自研脚本 `scripts/toStyleSheet.ts`、`toValues.ts` 生成产物，未使用 Style Dictionary（[polaris-tokens 目录](https://github.com/Shopify/polaris/tree/main/polaris-tokens)）。

**C. 产物**：CSS、SCSS、ESM/CJS + 类型、JSON；命名 `--p-<group>-<name>`，构建期把 px 转 rem（`createVarName` → `--p-${tokenName}`，[utils.ts](https://github.com/Shopify/polaris/blob/main/polaris-tokens/src/utils.ts)）。命名结构有专文规定：`--p-color-[element]-[role?]-[prominence?]-[state?]`（[polaris-tokens-structure.md](https://github.com/Shopify/polaris/blob/main/polaris-tokens/polaris-tokens-structure.md)）。

```css
:root,.p-theme-light{--p-color-bg-surface:…}
```

**D. 主题**：class 选择器，构建脚本 `:root, .p-theme-light` 为默认，其余为 `.p-theme-dark-experimental`、`.p-theme-light-mobile`、`.p-theme-light-high-contrast-experimental`（[constants.ts](https://github.com/Shopify/polaris/blob/main/polaris-tokens/src/themes/constants.ts)、[styles.css](https://unpkg.com/@shopify/polaris-tokens@9.4.2/dist/css/styles.css)）。

**E. 组件消费**：组件 CSS 直接 `var(--p-*)`；token 带 `description` 元数据供文档与工具使用（[README](https://github.com/Shopify/polaris/blob/main/polaris-tokens/README.md)）。

**F. 边界**：只有全局层，没有组件级 token 边界，组件差异靠选择器与局部覆盖表达。

**G. 评价**：命名规范清楚、单层好维护；但 dark 仍是 experimental，缺少组件 token 层，主题靠 class。Polaris 现已整体转向 web components（[官方说明](https://shopify.dev/docs/api/polaris/using-polaris-web-components)），其 CSS 变量可被 shadow DOM 继承，但 token 包本身不提供 WC 专用机制。

---

## 5. GitHub Primer Primitives

**A. 分层**：三层，官方称 base → functional → component/pattern。base 直接映射原始值；functional 表达全局 UI 模式；component/pattern 只允许组件 CSS 使用（[Token names](https://primer.style/product/primitives/token-names/)）。

**B. 源格式**：JSON5，目录即分层：`src/tokens/base`、`functional`、`component`；主题差异用 `overrides` 只写变更，并在 `themes.config.ts` 注册；用 Style Dictionary 编译（[README](https://github.com/primer/primitives/blob/main/README.md)）。

**C. 产物**：CSS 自定义属性（`dist/css/base|functional/...`，主题在 `functional/themes/*.css`）；命名无前缀、段用 camelCase、以 `-` 分隔：`--fgColor-default`、`--bgColor-inset`；JS 侧用 `.` 分隔（同 Token names 文档）。另导出 Figma 元数据（`$extensions['org.primer.figma']`）。

**D. 主题**：`html` 上的 data 属性组合，`[data-color-mode="light"][data-light-theme="light"]`、`[data-color-mode="dark"][data-dark-theme="dark"]`，`auto` 模式配合 `@media (prefers-color-scheme: dark)`，并覆盖 `::backdrop`（[light.css](https://unpkg.com/@primer/primitives@10.5.0/dist/css/functional/themes/light.css)）。

**E. 组件消费**：组件 CSS 用 `var(--fgColor-*)` 等；组件 token 形如 `--button-primary-bgColor-hover`（同上 CSS）。

**F. 边界**：三层职责明确，component token 仅限组件内部使用；主题变量全是全局 CSS 变量，无运行时隔离。

**G. 评价**：命名法与主题矩阵（高对比、色盲、tritanopia）最完整；但没有官方 Web Components 实现，主题依赖 `<html>` 属性，shadow DOM 场景需自行搬运变量。

---

## 6. Google Material 3

**A. 分层**：三类 token：reference（`ref`，原始值）→ system（`sys`，“主题在此发生”）→ component（`comp`，开发中）。规范名用点号：`md.ref.palette.secondary90`、`md.sys.color.primary`、`md.comp.fab.primary.container.color`（[Design tokens](https://m3.material.io/foundations/design-tokens/overview)）。

**B. 源格式**：设计侧由 Material Theme Builder / `material-color-utilities` 生成色彩方案（[material-color-utilities](https://github.com/material-foundation/material-color-utilities)）；Material Web 仓库内以 Sass token 文件为源（`tokens/_md-sys-color.scss`、`_md-comp-*.scss`，含 `versions/v0_192` 版本快照），未找到 JSON 源，也未使用 Style Dictionary。

**C. 产物**：CSS 自定义属性 `--md-sys-color-*`、`--md-sys-typescale-*`、`--md-sys-shape-*`、`--md-ref-typeface-*`；组件 token 为 `--md-filled-button-*`，且**不加** `comp` 前缀（[Material Web Theming](https://github.com/material-components/material-web/blob/main/docs/theming/README.md)）。

**D. 主题**：规范层面用 context（light/dark、密度、RTL）让 system token 指向不同 ref token；Material Web 不提供主题引擎，文档只说 token 是 CSS 变量、可用选择器限定作用域：

```css
.square-buttons { --md-filled-button-container-shape: 0px; }
```

未找到官方 dark 主题选择器约定。

**E. 组件消费**：Lit + shadow DOM。组件在 `:host` 内把 token 映射为私有 `--_<token>`，值为 `var(--md-filled-button-<token>, fallback)`，公开变量即覆写点（[button/internal/_filled-button.scss](https://github.com/material-components/material-web/blob/main/button/internal/_filled-button.scss)）。

**F. 边界**：`--md-sys-*` 跨组件共享；`--md-filled-button-*` 是组件公开 API；`--_*` 为内部实现，不应外部依赖。

**G. 评价**：三层语义最清晰、shadow DOM 友好；但 MWC 目前不支持 `--md-ref-palette` 与 motion token，主题完全交给使用方，组件定制主要靠逐组件 token 覆盖。

---

## 横向对比

| 系统 | 分层结构 | 源格式 | 构建工具 | 产物 | CSS 变量命名 | 主题机制 | 组件消费 | WC 适配 |
|---|---|---|---|---|---|---|---|---|
| Spectrum | primitive → semantic → component；新规范 Foundation/Platform/Product | JSON（按组件分文件，legacy 包） | Style Dictionary（spectrum-css） | CSS 变量（global/light/dark/medium/large 拆分）+ 内部 `--system-*` | `--spectrum-<token>` | `.spectrum--light/dark/medium/large`；`<sp-theme system color scale>` | shadow root 内 `var(--spectrum-*)`，`sp-theme` 宿主继承 | 原生支持（Lit） |
| Carbon | palette → theme/core → component | DTCG JSON + resolver | Style Dictionary（每主题一次） | Sass、JS+d.ts、metadata；CSS 变量由 Sass 发出 | `--cds-<token>` | `.cds--white/g10/g90/g100` class | Sass 变量（值=`var(--cds-*)`） | `@carbon/web-components` 依赖 `@carbon/styles`，变量继承 |
| SLDS 2 | 无 token；global hook → component hook | 未找到公开源 | 未找到 | CSS 变量 | `--slds-g-*` / `--slds-c-*` | org 主题（Cosmos/自定义）+ Themes & Branding | `:host` 重设 hook + `var()` | 显式设计（hooks 穿透 shadow DOM），组件 hooks 仍 preview |
| Polaris | 单层语义（base 主题 + partial） | TypeScript | 自研脚本 | CSS/SCSS/ESM/CJS/JSON | `--p-<group>-<name>` | `.p-theme-light` / `.p-theme-dark-experimental` 等 class | 组件 CSS `var(--p-*)` | 现为 web components 框架；无 token 专用机制 |
| Primer | base → functional → component | JSON5 | Style Dictionary | CSS 变量 + Figma 元数据 | 无前缀 camelCase：`--fgColor-default` | `[data-color-mode][data-light-theme]` + `prefers-color-scheme` | `var(--fgColor-*)`、`--button-*` | 无官方 WC 实现 |
| Material 3 | ref → sys → comp | Sass token 文件（Theme Builder / MCU 生成方案） | 未用 Style Dictionary | CSS 变量 | `--md-sys-*`、`--md-ref-*`、`--md-<component>-*` | spec 的 context；MWC 无主题引擎（选择器作用域覆盖） | 组件 `:host` 映射为私有 `--_*`，公开 `--md-<comp>-*` | 原生支持（Lit），覆写公开组件变量 |

**共性与差异**：六个体系都收敛到“原始值 → 语义角色 → 组件”的三段式，且都以 CSS 自定义属性为 Web 交付面；差异在（1）是否有一等公民的组件 token 层（Carbon/Spectrum/Primer/Material 有，Polaris 无，SLDS 2 尚在 preview）；（2）主题选择器形态（class / data 属性 / 元素属性 / org 级主题）；（3）是否把构建管线标准化到 DTCG + Style Dictionary（Carbon、Primer 明确；Spectrum 用 SD 但上游格式为自有 JSON；Polaris 自研；Material 为 Sass）。
