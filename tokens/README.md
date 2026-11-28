# Design tokens (minimal development structure)

This is the base token pipeline for wise-widgets. It is intentionally small and not yet wired into
`src/styles/` — the existing hand-written `colors.scss` remains the runtime source until the generated
output is verified and swapped in (next step).

## Structure

```
tokens/
  seeds.json                     # 颜色种子（唯一需要改的颜色配置）
  src/
    ref/                         # 引用层（原始值）
      colors.tokens.json         #   生成物：由 seeds.json 生成的 11 步色阶（勿手改）
      sizes.tokens.json          #   8px 阶梯
      border.tokens.json         #   border width scale (thin / bold / heavy)
      radius.tokens.json
      typography.tokens.json     #   字号 / 字体 / 字重
      motion.tokens.json         #   时长
    sys/
      light.tokens.json          # 语义层（light），引用 ref
      dark.tokens.json           # 暗色覆盖（只写与 light 不同的 token）
  style-dictionary.config.mjs    # SD v5 配置（两个 dictionary：light / dark）
  scripts/
    generate-colors.mjs          # seeds → ref/colors.tokens.json
    build-tokens.mjs             # 生成 + SD 构建 + DTCG JSON 合并
  dist/                          # 构建产物（gitignored）
```

## Commands

```bash
npm run tokens:build   # 生成 colors + 构建 tokens.css / theme-light.css / theme-dark.css / *.dtcg.json
```

Outputs (`tokens/dist/`):

| File | Content |
| --- | --- |
| `tokens.css` | **只含非主题 token**（ref 色阶、sizes、radius、typography、motion）；主题无关，可跨主题复用 |
| `theme-light.css` | `:root, .light` — **light 语义层**；既是默认主题（`:root`），也可用于 dark 作用域内局部回切（`.light`） |
| `theme-dark.css` | `[data-theme="dark"], .dark` — 语义层 dark 覆盖 |
| `tokens.dtcg.json` | 非主题 token 的 DTCG JSON |
| `theme-light.dtcg.json` | light 语义层 DTCG JSON |
| `theme-dark.dtcg.json` | dark 覆盖的 DTCG JSON |

## Conventions

- **DTCG shape**: tokens use `$value` / `$type` / `$description` / `$extensions`; group-level `$type` is used
  where a whole group shares a type. Sizes/radius/font-size use DTCG `dimension` objects (`{ value, unit }`);
  colors use OKLCH **strings** per the project `.cursorrules` (strict DTCG 2025.10 expects a color object —
  revisit when we add a validator; see "Not included yet").
- **Color values**: OKLCH strings (`oklch(47.2% 0.1633 299.82)`); HEX only lives in
  `$extensions['org.wise'].hex` (per `.cursorrules`).
- **Naming**: CSS variable = token path with `ref` / `sys` segments dropped, kebab-cased:
  - `color.ref.gray.4` → `--color-gray-4`
  - `color.sys.text` → `--color-text`
  - `size.middle` → `--size-middle`
- **Theme split**（对照 rs-fe-common 的 `variables.css` vs `theme-light/dark.css`）:
  - `tokens.css` 保持**主题无关**（ref + 非主题类别），不包含任何 `--color-{语义名}`；
  - light 语义层全部在 `theme-light.css`：`:root, .light` 同时覆盖「默认 light」与「dark 内局部回切」；
  - dark 语义层在 `theme-dark.css`：`[data-theme="dark"], .dark`；
  - **不提供 `[data-theme="light"]`**（light 是默认主题）；
  - 因此消费方必须加载 `tokens.css` + `theme-light.css`（默认主题）；需要 dark 时再加载 `theme-dark.css`；
  - `theme-*.css` 自动注入 `color-scheme`（light/dark），shadow 内原生控件与滚动条跟随主题；
  - 建议加载顺序：`tokens.css` → `theme-light.css` → `theme-dark.css`（同名选择器后者胜出）。
  示例：

  ```html
  <html data-theme="dark">          <!-- 全局 dark -->
    <section class="light">…</section>       <!-- 局部回切 light -->
    <section class="dark">…</section>        <!-- 局部 dark（与属性等价） -->
  </html>
  ```

## Changing a color

Border widths are shared via `--border-width-thin`, `--border-width-bold`,
`--border-width-heavy`, and the `--border-width-base` alias. Theme border
colors are `--color-border` and `--color-border-muted`. Until the generated
styles are wired into the library, keep these values in sync with
`src/styles/sizes.scss` and `src/styles/colors.scss`.

1. Edit `tokens/seeds.json` (`seed`, `gamma`, `dynamicC`, or steps for a hue).
2. `npm run tokens:build`.
3. Review the diff of `tokens/src/ref/colors.tokens.json` + `tokens/dist/tokens.css`.

The current seeds/parameters were recovered from the existing hand-written `colors.scss`, so the first
build reproduces today's ramps exactly. `gamma` / `dynamicC` control the lightness distribution and
chroma scaling of a ramp — see `docs.local/seed-color-generation-design.md` for the algorithm.

## Not included yet (next steps)

- Wiring generated CSS into `src/styles/index.scss` / replacing the hand-written `colors.scss` ramps.
- TS declaration output (`typescript/es6-declarations`) and token-name types.
- Semantic light/dark generation from rules (instead of hand-authored `sys/*.json`) and contrast checks.
- DTCG schema validation in CI.
