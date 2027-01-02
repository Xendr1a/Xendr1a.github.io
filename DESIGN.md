# Design Notes — Lavender Mist

## Positioning

Xendr1a 的小窝 is a personal technical notebook: CTF writeups, web-security notes, and occasional Linux
marginalia written for future self and shared for anyone chasing the same problem. Not a portfolio, not a
product landing page. The visual world is an editorial field notebook: paper, ink, margin notes, indexed
entries, and thin rules.

**Direction:** *Lavender Mist* — milk-white paper, very pale mist-lavender surfaces, dusty-lavender links
and state, and a pale blush-pink accent for small secondary marks. The palette is deliberately light and
quiet: hierarchy comes from soft lightness steps, 1px hairlines, type weight and spacing, not dark blocks.
No pure black or white, no saturated purple/pink fields, no gradients, no glassmorphism, no card stacks.

The previous "Lichen & Ink" green palette, floating glass nav pill, taped note card, project teasers, and
thumbnail cards stay removed. The structure keeps the editorial direction: top nav, editorial article
index with large year numerals as background, right-side Tags column on the blog list, thin dividers.

## Color tokens

Named CSS custom properties live in `src/styles/global.css`. Contrast is measured against
`--bg-primary` (and `--bg-surface` / `--bg-secondary` where that surface is used).

### Light mode

| Token | Hex | Role | Contrast vs `--bg-primary` |
|---|---|---|---|
| `--bg-primary` | `#FCFAFD` | Page paper (milk white with a hint of lavender) | — |
| `--bg-surface` | `#FFFDFF` | Raised reading surface (modal, inputs) | 1.03:1 vs bg |
| `--bg-secondary` | `#F5F0F9` | Subtle fills: tags, table heads, hover | — |
| `--text-primary` | `#393340` | Body, headings | 11.75:1 |
| `--text-secondary` | `#6B5F78` | Secondary copy, meta, dates | 5.73:1 |
| `--accent-primary` | `#78668F` | Links, active states, focus ring | 4.94:1 |
| `--accent-hover` | `#604C78` | Accent hover | 7.22:1 |
| `--accent-soft` | `#D5C8E1` | Decorative underline / soft accent | 1.54:1 (non-text) |
| `--accent-warm` | `#B2768E` | Pale blush: list markers, small secondary marks | 3.44:1 (marker/non-text) |
| `--border-color` | `#ECE5F1` | Hairline dividers | 1.19:1 |
| `--border-strong` | `#DCD1E5` | Stronger rules, controls | 1.42:1 |
| `--year-color` | `#F2ECF7` | Large background year numerals | 1.12:1 (decorative) |
| `--code-bg` | `#F7F2FA` | Code block background | 1.06:1 vs bg |
| `--inline-code-bg` | `#F2ECF8` | Inline code fill | — |
| `--inline-code-text` | `#63507E` | Inline code text | 6.09:1 vs inline bg |
| `--selection-bg` | `#E7DCEF` | Text selection (text 9.23:1 vs selection) | — |
| `--mark-bg` | `#F7DDE5` | Search highlight (text 9.54:1) | — |
| `--focus-ring` | `#78668F` | Focus outline (2px, 3px offset) | 4.94:1 |

### Dark mode

| Token | Hex | Role | Contrast vs `--bg-primary` |
|---|---|---|---|
| `--bg-primary` | `#231E29` | Page ground (soft plum-charcoal, not black) | — |
| `--bg-surface` | `#2B2532` | Raised surface | 1.10:1 vs bg |
| `--bg-secondary` | `#342D3C` | Subtle fills, hover | — |
| `--text-primary` | `#DDD5E5` | Body, headings | 11.42:1 |
| `--text-secondary` | `#B9AEC6` | Secondary copy, meta, dates | 7.70:1 |
| `--accent-primary` | `#CCB9DF` | Links, active states | 8.98:1 |
| `--accent-hover` | `#E6D8F2` | Accent hover | 12.00:1 |
| `--accent-soft` | `#7E708F` | Decorative underline / soft accent | 3.57:1 (non-text) |
| `--accent-warm` | `#DDB4C8` | Pale blush: list markers, small secondary marks | 8.87:1 |
| `--border-color` | `#443B4E` | Hairline dividers | 1.54:1 |
| `--border-strong` | `#5A4D66` | Stronger rules, controls | 2.09:1 |
| `--year-color` | `#2E2736` | Large background year numerals | 1.13:1 (decorative) |
| `--code-bg` | `#1D1823` | Code block background | 1.07:1 vs bg |
| `--inline-code-bg` | `#3A3244` | Inline code fill | — |
| `--inline-code-text` | `#E1D2F0` | Inline code text | 8.54:1 vs inline bg |
| `--selection-bg` | `#4A3C5F` | Text selection (text 7.00:1) | — |
| `--mark-bg` | `#4A3647` | Search highlight (text 7.71:1) | — |
| `--focus-ring` | `#DCC9EE` | Focus outline | 10.57:1 |

### Code syntax themes

`astro.config.mjs` defines `lavender-light` / `lavender-dark` Shiki themes derived from the same families:
muted lavender keywords, blush strings and numbers, mist-slate functions, pale lavender types, and
plum-grey comments. Code blocks sit on `--code-bg`, not the default GitHub white/near-black, so the
palette stays continuous between prose and code.

## Typography

- **Reading / display:** `LXGW WenKai` (self-hosted, existing woff2) with `Noto Serif CJK SC` / `Songti SC`
  / Georgia fallbacks. WenKai gives the notebook a handwritten-print, literary voice for Chinese body copy,
  post titles, section titles, and article headings; the medium weight (500) carries headings.
- **UI / chrome:** `Noto Sans SC` / `Noto Sans CJK SC` / `PingFang SC` / `Hiragino Sans GB` / `Microsoft
  YaHei` with system sans fallbacks. Used for nav, buttons, dates, counts, tags, search chrome, and footer:
  small type stays crisp and legible.
- **Code / data:** `JetBrains Mono` / `Cascadia Code` / `SFMono-Regular` / ui-monospace stack with
  tabular numerals. Only for code, counts, and measured data — never as decorative "technical" costume.
- Body: 16.5px (16px mobile), line-height 1.9, measure 42em; prose 1.03rem / 1.95 line-height.
- Scale: page titles `clamp(2.4rem, 5.2vw, 3.9rem)`, home hero `clamp(2.6rem, 6vw, 4.6rem)`, post title
  `clamp(1.95rem, 4.4vw, 3.05rem)`, list titles 1.36rem (compact 1.16rem), section titles 1.22rem,
  body 1rem, meta 0.73–0.78rem. Headings use weight 500 and tight-but-safe tracking; body letter-spacing
  0.01em.

## Layout & hierarchy

- Container: `min(100% - 48px, 1120px)`; mobile gutter 28px. Top nav is a full-width sticky bar with a
  single bottom hairline — no floating glass pill, no shadow, no gradient.
- Home: editorial masthead (title left, author colophon right separated by a top rule; no card, no tape,
  no buttons-as-pills) → Recent notes (5 editorial rows) → quiet index strip linking Archive/Categories/
  Tags/Links. No Projects section or project-shaped content.
- Blog list (`/blog/`): main column of year groups + sticky right-side Tags column on desktop. Each year
  group has a large, low-contrast year numeral watermark behind the list (`--year-color`, aria-hidden) and
  a compact heading. Rows are title → summary → meta (date / category) with thin dividers, not cards, no
  thumbnails. Mobile collapses to one column; Tags follows the list.
- Post list component: no thumbnails (most posts had generic placeholders), no numbered badges; title
  hierarchy precedes summary and meta. Used on home, blog, category and tag pages.
- Post page: header (breadcrumb, WenKai title, lead, meta/categories/tags) → 760px article + 200px sticky
  TOC → two-column text-only prev/next nav on a hairline. Reading progress is a 2px lavender line.
- Archives: year groups with the same background-numeral motif, date/title rows on hairlines.
- Categories: two-column index of groups with counts and nested child rows; no cards.
- Tags: weighted book-index style list (no pill boxes), size varying by frequency.
- About: narrow author aside (avatar, name, role, quote, links) beside reading prose; no elevated card.
- Links / 404: typographic lists / links, same rule and type system.
- Footer: same paper background as the page, hairline top, brand + quiet links, copyright line; no
  tagline marketing, no palette slogan.
- `/projects/` is deleted: page, `src/data/projects.ts`, home section, nav entry, sitemap entry. No
  redirect page is emitted so the built URL set matches baseline minus `/projects/`.

## Motion & interaction

- One restrained language: 150–180ms color/border/opacity transitions; a 4px arrow slide on list-row
  hover; 2px focus outline with 3px offset; no entrance animations, parallax, scroll effects, or glow.
- Respect `prefers-reduced-motion: reduce` (disable smooth scroll and transitions).
- Interactive states: hover, focus-visible, active nav, current TOC section, search active row, copy
  button feedback (`COPY` → `COPIED`), modal backdrop, empty search result hint.
- `data-theme` on `<html>` (persisted in `localStorage` under `xendr1a-theme`); inline head script prevents
flash; native `color-scheme` and theme-color updated to `#FCFAFD` / `#231E29`.

## Accessibility floor

- Body and all small text ≥ 4.5:1 on their surface in both themes (measured above; secondary text is
  5.73:1 light / 7.70:1 dark; on `--bg-secondary` fills 5.30:1 / 6.26:1; links 4.94:1 / 8.98:1). Large
  decorative text only for year watermarks (`aria-hidden`, `--year-color`, intentionally below 3:1).
- Visible `:focus-visible` ring from `--focus-ring`, 4.94:1 light / 10.57:1 dark against the page.
- Selection, caret, scrollbars, and search highlight use palette tokens rather than browser defaults.
- Decorative year numerals, thumbnails (removed), and brand mark are `aria-hidden`; icons are inline SVG.
- Hit targets for icon controls ≥ 34px desktop / 38px mobile with spacing; nav links padded.
