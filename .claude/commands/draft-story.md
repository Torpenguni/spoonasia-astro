---
description: Draft a short News story (news take, observation, data point) and save to src/content/market-watch/
---

You are drafting a short-form News story for SpoonAsia. Faster than Analysis, shorter than a report — a news take, a brand move, a data point, or an observation.

## Topic

$ARGUMENTS

## What to produce

A 250–500 word draft, saved to `src/content/market-watch/<slug>.md`. Default to **draft: true**.

## Steps

1. **Pick a tag** — one of: `Market outlook`, `Retail property`, `Brand entry`, `Operators`, `Suppliers`, `M&A`, `Events`.

2. **Generate slug** — kebab-case, max 60 chars. Include the year if it's news-pegged (e.g. `starbucks-closes-bangkok-q1-2026`).

3. **Frontmatter:**
   ```
   ---
   headline: "<sentence case, no period>"
   dek: "<1 sentence subhead with the central observation>"
   tag: "<Tag from list above>"
   date: <now in Bangkok, YYYY-MM-DDTHH:MM:SS>
   sources:
     - label: "<Publisher: title>"
       url: "<link>"
   question: "<the one question this story answers>"
   seoTitle: "<max 48 characters, only when the headline is longer>"
   points: ["<the news in short>", "<2–4 lines, each a full sentence that stands on its own>"]
   faq: [{ q: "<follow-up question>", a: "<short answer, only facts from this story>" }]  # 2–3
   draft: true
   ---
   ```

4. **Body** — markdown:
   - Lead with the specific fact or move. Every number needs a source; never invent one
   - 2–3 paragraphs of context and implication
   - 2 internal links: an operator profile, a location page or a related article
   - Optional: 1 line of "what to watch" close

5. **Verify** with `npm run build`. If errors, fix and re-run.

6. **Summarize and ask** "Commit + push as draft? (yes/no)" — only commit if yes. Commit message format: `draft(market-watch): <headline>`.

## Voice notes

Same as Analysis but tighter. Lead with what happened or what was noticed — never lead with framing. Operators don't need preamble; they need signal.

## Example openings that work

> "Four Starbucks locations in central Bangkok will close before the end of Q2 2026, according to internal communications reviewed by SpoonAsia."

> "CBRE Thailand published its Q1 2026 Bangkok Retail Rental Report this week. Headline figures: premium CBD F&B retail rents up 12% year-over-year."

> "Three Bangkok cafés operating the all-day model — open 8 AM to 10 PM, breakfast through dinner, single concept — have closed in the past 60 days."
