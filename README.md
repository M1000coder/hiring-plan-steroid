# Hiring Plan Steroid

![Hiring Plan Steroid hero](assets/hero.svg)

**Hire without killing runway — priced month by month.**

> Proof: runway before vs after simulated as each role starts, start-month costing and a transparent scorecard verdict per role.
> **Try it: open `index.html`, add one role, watch the runway move.**

## The problem
Founders hire in the order people shout loudest. Each offer quietly shortens runway, and nobody can say which role mattered most or what the plan costs in month 9 versus month 1.

## The result
One ranked plan: a weighted scorecard (impact, urgency, leverage, scarcity) gives every role a verdict — hire now, hire soon, contractor first, defer — while start-month costing shows the true 12-month bill and the months of runway each plan consumes.

## Try it in 10 seconds
Open `index.html` in any modern browser — or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Click **Load sample**, tweak the numbers, and watch every total, ranking and
recommendation update instantly. No sign-up, no build step, no CDN.

## What it does
- **Runway before vs after** — simulated month by month as roles start, not a flat average.
- **Scorecard rubric** — transparent weights (35/25/25/15) with a plain-English verdict per role.
- **Start-month costing** — a month-6 hire costs half a month-1 hire over the year; the plan shows it.
- **Monthly cost curve + department breakdown** — see when burn steps up, and where.
- **Local-first:** data lives in `localStorage`; export/import JSON any time.
- **Accessible & mobile:** labelled controls, keyboard focus, live status,
  responsive layout.
- **Tested pure logic:** `node tests/test.js` extracts the engine between
  `//PURE_START` / `//PURE_END` in `index.html` and runs its assertions.

## Honest limits
It models cash and burn only: no revenue growth, fundraising, churn, taxes beyond what you fold into fully-loaded cost, or offer-acceptance odds. Scores are structured judgement, not truth — argue with the weights, not the arithmetic.

Estimates are only as good as the numbers you type in. This is a planning
aid, not financial, legal or HR advice.

## Privacy
Nothing leaves your device. No analytics, no network calls, no personal data
required — the sample data is fictional.
