# Design Notes — Lichen & Ink / 苔墨

## Positioning

Xendr1a 的小窝 is a personal technical notebook: CTF writeups, web-security notes, and occasional Linux
marginalia written for future self and shared for anyone chasing the same problem. Not a portfolio, not a
product landing page. The visual world is an editorial field notebook: paper, ink, margin notes, indexed
entries, and thin rules.

**Direction:** *Lichen & Ink (苔墨)* — cool lichen-tinted paper, deep moss-ink text, a restrained verdigris
accent for links and state, and a dry clay accent used only for small secondary marks. Low-glare surfaces
(paper/surface/subtle within a few lightness steps), soft hairline borders, no pure black or white, no
purple, no saturated blue, no gradients, no glassmorphism, no card stacks.

The previous "Lavender Mist" palette, floating glass nav pill, taped note card, project teasers, and
thumbnail cards are removed as anti-references. The structure keeps the earlier editorial direction: top
nav, editorial article index with large year numerals as background, right-side Tags column on the blog
list, thin dividers.

## Color tokens

Named CSS custom properties live in `src/styles/global.css`. Contrast is measured against
`--bg-primary` (and `--bg-surface` / `--bg-secondary` where that surface is used).

### Light mode

| Token | Hex | Role | Contrast vs `--bg-primary` |
|---|---|---|---|
| `--bg-primary` | `#E9EEE5` | Page paper (cool lichen) | — |
| `--bg-surface` | `#F1F4EC` | Raised reading surface (modal, inputs) | 1.06:1 vs bg |
| `--bg-secondary` | `#DDE5DB` | Subtle fills: tags, table heads, hover | — |
| `--text-primary` | `#2F3832` | Body, headings | 10.29:1 |
| `--text-secondary` | `#525E57` | Secondary copy, meta, dates | 5.76:1 |
| `--accent-primary` | `#2E6A5D` | Links, active states, focus ring | 5.34:1 |
| `--accent-hover` | `#214F45` | Accent hover | 7.86:1 |
| `--accent-soft` | `#8FB3A6` | Decorative underline / soft accent | 1.94:1 (non-text) |
| `--accent-warm` | `#7D4E33` | Dry clay: list markers, small secondary marks | 5.92:1 |
| `--border-color` | `#CCD5C9` | Hairline dividers | 1.28:1 |
| `--border-strong` | `#AEBBAE` | Stronger rules, controls | 1.69:1 |
| `--year-color` | `#D8E1D5` | Large background year numerals | 1.14:1 (decorative) |
| `--code-bg` | `#DFE7DD` | Code block background | 1.07:1 vs bg |
| `--inline-code-bg` | `#D8E2D6` | Inline code fill | — |
| `--inline-code-text` | `#245A4F` | Inline code text | 5.95:1 vs inline bg |
| `--selection-bg` | `#C4D7C7` | Text selection (text 8.02:1 vs selection) | — |
| `--mark-bg` | `#E6D5AB` | Search highlight (text 8.35:1) | — |
| `--focus-ring` | `#2E6A5D` | Focus outline (2px, 3px offset) | 5.34:1 |

### Dark mode

| Token | Hex | Role | Contrast vs `--bg-primary` |
|---|---|---|---|
| `--bg-primary` | `#1A201D` | Page ground (deep pine-charcoal) | — |
| `--bg-surface` | `#212824` | Raised surface | 1.10:1 vs bg |
| `--bg-secondary` | `#2A322D` | Subtle fills, hover | — |
| `--text-primary` | `#D2DAD2` | Body, headings | 11.59:1 |
| `--text-secondary` | `#9FA9A0` | Secondary copy, meta, dates | 6.83:1 |
| `--accent-primary` | `#88B8A6` | Links, active states | 7.45:1 |
| `--accent-hover` | `#B0D4C5` | Accent hover | 10.31:1 |
| `--accent-soft` | `#5E8578` | Decorative underline / soft accent | 4.02:1 (large/non-text) |
| `--accent-warm` | `#C68F6F` | Dry clay: list markers, small secondary marks | 5.96:1 |
| `--border-color` | `#333C36` | Hairline dividers | 1.45:1 |
| `--border-strong` | `#46524B` | Stronger rules, controls | 2.03:1 |
| `--year-color` | `#252D28` | Large background year numerals | 1.17:1 (decorative) |
| `--code-bg` | `#151A18` | Code block background | 1.06:1 vs bg |
| `--inline-code-bg` | `#2A342E` | Inline code fill | — |
| `--inline-code-text` | `#A8CDBD` | Inline code text | 7.45:1 vs inline bg |
| `--selection-bg` | `#34514A` | Text selection (text 6.07:1) | — |
| `--mark-bg` | `#4A4130` | Search highlight (text 7.03:1) | — |
| `--focus-ring` | `#9CC9B8` | Focus outline | 9.04:1 |

### Code syntax themes

`astro.config.mjs` defines `lichen-light` / `lichen-dark` Shiki themes derived from the same families:
moss-ink base, verdigris keywords, dry-ochre strings, clay numerals, muted slate functions, moss types,
and grey-green comments. Code blocks sit on `--code-bg`, not the default GitHub white/near-black, so the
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
  TOC → two-column text-only prev/next nav on a hairline. Reading progress is a 2px verdigris line.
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
flash; native `color-scheme` and theme-color updated to `#E9EEE5` / `#1A201D`.

## Accessibility floor

- Body and all small text ≥ 4.5:1 on their surface in both themes (measured above; secondary text is
  5.76:1 light / 6.83:1 dark; on `--bg-secondary` fills 5.26:1 / 5.44:1). Large decorative text only
  for year watermarks (`aria-hidden`, `--year-color`, intentionally below 3:1).
- Visible `:focus-visible` ring from `--focus-ring`, ≥ 5.4:1 light / 9.0:1 dark against the page.
- Selection, caret, scrollbars, and search highlight use palette tokens rather than browser defaults.
- Decorative year numerals, thumbnails (removed), and brand mark are `aria-hidden`; icons are inline SVG.
- Hit targets for icon controls ≥ 34px desktop / 38px mobile with spacing; nav links padded.
