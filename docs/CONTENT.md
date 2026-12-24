# SpoonAsia — Content Guide

How to add, edit, and publish content on SpoonAsia. Three workflows depending on who you are and what you're doing.

---

## 1. The three content types

| Type | URL | Files | Edited via |
|---|---|---|---|
| **News** | `/market-watch/<slug>` | `src/content/market-watch` | `/admin`, or Markdown |
| **Analysis** | `/analysis/<slug>` | `src/content/articles` | `/admin`, or Markdown |
| **Video** | `/videos/<slug>` | `src/content/videos` | Markdown (section hidden until phase 2) |

Tickers update automatically via a GitHub Actions cron (no editing required).

---

## 2. Three ways to add content

### A. In the back office (`/admin`)

Log in, press **เขียนบทความใหม่**, choose News or Analysis and a topic, write, add a cover and sources, then **เผยแพร่**. Drafts save themselves. The article is on the site a few minutes later. How it works: [cms.md](cms.md).

### B. Via Claude Code slash commands (best for fast drafts)

If you're in this repo with Claude Code (VS Code extension), use:

| Command | Purpose |
|---|---|
| `/draft-article <topic>` | Generate a 900–1,400 word Analysis draft |
| `/draft-story <topic>` | Generate a 250–500 word Market Watch story |
| `/draft-video <ep> \| <title> \| <youtube ID> \| <duration>` | Add a video entry |

Each command:
1. Generates the `.md` file with correct frontmatter
2. Runs `npm run build` to verify
3. Asks before committing + pushing
4. Defaults to `draft: true`: after a deploy it shows in /admin as hidden

You can then refine it in /admin and put it on the site from there.

**Pros:** AI does the formatting, frontmatter, and house-style enforcement.
**Cons:** still requires you to review before publish.

### C. Via direct VS Code (best for power users)

Edit `.md` files directly under `src/content/<collection>/`. Frontmatter must match the schema in [src/content/config.ts](../src/content/config.ts). Commit and push. If someone is editing the same article in /admin, they are asked which version to keep.

**Pros:** total control, easy to bulk-edit.
**Cons:** manual schema discipline, no visual preview.

---

## 3. Frontmatter reference

The fields are defined once, in `src/lib/post-schema.mjs`.

### Analysis (`src/content/articles/<slug>.md`)

```yaml
---
title: "Which Bangkok zone fits your restaurant?"
dek: "Start with the customer you need, then check whether the rent still works."
category: neighborhood-alpha   # market-entry | neighborhood-alpha | markets | operators | unit-economics | supplier-intel | investment
tag: "Neighborhood Alpha"      # the same topic, as shown
author: "SpoonAsia Desk"
date: 2026-12-24T09:00:00      # Bangkok time
image: "/images/locations/ari.webp"
imageAlt: "What the picture shows"
imageCredit: "Name · CC BY 4.0"
sources:
  - label: "Publisher: title"
    url: "https://…"
---
```

For being found (see [seo.md](seo.md)). Every article needs `question`, `points` and `faq`; the rest is optional:

```yaml
lang: "ja"                     # ja | ko. Leave out for English. Decides the address: /ja/<slug>/
markets: ["japan"]             # singapore | malaysia | japan | south-korea
question: "…"                  # the one question the piece answers; for the team, not shown
seoTitle: "…"                  # title in search results, when the headline is too long
points: ["…", "…"]             # the answer in 2–5 lines, shown under the cover
faq: [{ q: "…", a: "…" }]      # 2–4 follow-up questions, answered only with facts in the article
pair: "english-slug"           # only when this is the same article as an English one
plan: "staff-cost"             # id in src/data/search-plan.ts
```

### News (`src/content/market-watch/<slug>.md`)

The same, with `headline` in place of `title`, no `category`, and `tag` one of: Market outlook, Retail property, Brand entry, Operators, Suppliers, M&A, Events. Stories tagged M&A also appear on `/deals`.

One file name may not be used in both folders.

### Videos (`src/content/videos/<slug>.md`)

```yaml
---
episode: "03"                 # zero-padded
title: "How Bangkok rent prices a brand out of existence"
description: "A walkthrough of three failed Sukhumvit flagships..."
youtubeId: "dQw4w9WgXcQ"      # 11-char ID from YouTube URL
duration: "13:42"             # MM:SS
views: "24K"                  # manually updated
date: 2026-05-10
draft: false
---
```

---

## 4. Voice & style guide

The SpoonAsia voice has four rules:

1. **Operator-first.** Write like someone who has lived the P&L.
2. **Terse.** Sentences average 12–18 words. Cut every clause that doesn't carry information.
3. **Specific.** Real neighborhoods (Ari, Thonglor, Phra Khanong), real tickers (MINT, CPF, AU), real numbers with sources.
4. **No hype.** No "leverage", "ecosystem", "synergies", "in the X space", "is poised to".

### Good opening

> Three foreign coffee chains entered Thailand in 2023. By Q4 2025, two are quietly closing outlets across Bangkok. One is expanding into Chiang Mai and Phuket.

### Bad opening

> Thailand's F&B sector is undergoing a transformation as international brands seek to leverage local opportunities in this dynamic market.

### Formatting conventions

- **Em-dashes** for ranges and asides: ` — ` (spaced)
- **Currency**: `฿21.50`, `$95/sqm` (no spaces)
- **Percentages**: `34%`, `−22 pts` (use proper minus character)
- **Dates in body**: `13 May 2026` (DD MMM YYYY)
- **Pull quote**: `> "quote text" — attribution` in Markdown blockquote
- **Internal links**: `[text](/analysis/<slug>)` — relative paths only
- **Headings in body**: `## H2` for section breaks; avoid H1 (page title is the H1)

---

## 5. Images

### Upload

In /admin, use the cover button or the picture button in the text. Pictures are shrunk to 1600px and copied into `public/images/articles`. By hand: put the file in `public/images/`.

Use only pictures we have permission for, and always credit them.

### Sizes

| Use case | Recommended dimensions | Format |
|---|---|---|
| Hero (article header) | 1600 × 900 (16:9) | WebP or JPG, < 300KB |
| Inline figure | 1200 × 800 | WebP or JPG |
| Avatar/portrait | 200 × 200 (square) | WebP |

### Caption pattern (in markdown body)

```markdown
![Sukhumvit Road, 09:00. Foot traffic doesn't equal customer traffic.](/images/sukhumvit-morning.webp)
```

---

## 6. Publishing flow

Publish in /admin → a GitHub workflow checks the article, builds the whole site and commits to `main` → Railway redeploys. If the build fails, the live site is untouched and the article is marked as failed.

To take an article down: an admin opens it in /admin and presses **ซ่อนจากเว็บ**.

---

## 7. Common pitfalls

| Problem | Cause | Fix |
|---|---|---|
| Article shows but body is blank | Forgot blank line between frontmatter `---` and body | Add a blank line after closing `---` |
| Date shows as "Invalid Date" | Frontmatter date in wrong format | Use `YYYY-MM-DD` only, not `13 May 2026` |
| Article marked as failed in /admin | A field is wrong, or the file changed on the site | Open the article: the reason is at the top |
| Slug change breaks shared links | Editing slug after publish = URL change | Don't change slug post-publish; create redirect instead |
| Two editors save the same entry | The second one is told and nothing is overwritten | Reopen the article and add the change again |

---

## 8. When in doubt

- **Style question:** read 2–3 existing articles in `src/content/articles/` and match their voice
- **Schema question:** check `src/lib/post-schema.mjs`
- **Back office question:** [cms.md](cms.md)
- **Build failing:** Railway → Deployments → click the failed deploy → read build logs


---

## Sections that hide themselves

News, Deals, Analysis and Videos leave the menu, the sitemap and search results while they hold nothing but drafts. Switch **Draft** off on one entry and the section returns at the next deploy (`src/lib/published.mjs`).

The May 2026 entries are test content (`sample: true`): tagged Sample on homepage cards, and kept out of the sitemap, `llms.txt` and search results. Company names in them are generic on purpose, because the stories are invented. Remove that line from an entry once every number has a source.

## Leads and links to sister sites

- Newsletter signups, shortlist requests and enquiries go to the Supabase project `torpenguin`, table `site_leads` (`kind` = `newsletter`, `shortlist` or `briefing`).
- Links to Penguin X, Torpenguin, Restech and CafCon live in `src/data/network.ts`.
- Set `PUBLIC_GA_ID` in Railway to turn on GA4 (visitors are asked first).
- Set `SITE_URL` in Railway when the custom domain is ready. This is also the launch switch: until then every page carries `noindex`, so search engines leave the site out.
