# Umbrella data intake

Manual intake for the Tesla / SpaceX / xAI figures behind the umbrella data Page. No account sign-ins.
You paste article text or a free link, or upload a file, and the figures land in a **review queue** with
their source attached. Nothing goes straight into the chart.

## Rules (Mo, 2026-10-28)

- **Free sources only.** Paywalled outlets (Bloomberg, WSJ, The Information, FT, Barron's, The Economist,
  PitchBook, Crunchbase, NYT, Washington Post, Business Insider) are refused, by link or outlet name.
- **One news report is an estimate.** It is stored as basis `estimate`, status `unconfirmed`, until a second
  independent source gives the same figure (same company, metric, year and period, within 2%). A different
  outlet, a filing or a company statement counts; the same outlet twice does not. Then it becomes `reported`,
  status `corroborated`.
- **Merger and deal terms always wait for Mo.** Any figure whose nearest keyword is a deal, or whose sentence
  mentions a merger, acquisition, takeover, buyout or share exchange, is `needs-approval`, corroborated or not.
- **Filings and company statements** (sec.gov, fcc.gov, the county portals below; spacex.com, x.ai, tesla.com …)
  are `ready` for review, but still not applied automatically.
- **The queue is not the chart.** `public/data/umbrella-intake.json` is a review queue. Promoting a figure into
  the umbrella data Page (its `DATA` object) is a separate, manual step.

## What gets extracted

Each figure has: company, metric (`revenue`, `valuation`, `funding`, `deal`, `land`, `other`), amount, unit
(USD, EUR, GBP, acres), value in millions, date or period (Q3 2026, FY2025 …), the quoted sentence, and the
source (title, outlet, URL, date). Flags say when the company, metric or date was guessed from the article.

## How

Script (Max):

```bash
npm run umbrella:intake -- --url https://www.sec.gov/...            # free pages only, polite user agent
npm run umbrella:intake -- --file filing.pdf --url https://...      # .pdf, .html, .txt, .md
pbpaste | npm run umbrella:intake -- --stdin --outlet Reuters --url https://... --date 2026-10-20
npm run umbrella:intake -- --import ~/Downloads/meshweave-umbrella-intake.json   # the Info panel's export
npm run umbrella:intake -- --list
npm run test:umbrella
```

App (Mo's own builds only): **Info → Umbrella data intake** (collapsed by default). The panel is compiled
out of the public web build (`npm run build`, vibealive.us) and the Release / TestFlight iOS bundle
(`MeshWeave/Web`), so the App Store app does not read as a finance app. It is in `npm run dev`,
`npm run build:private`, and Debug Simulator builds, which serve `build/web-private` from the checkout
(`npm run ios:web` writes both bundles, then `npm run check:release` greps the Release outputs for intake code).
Debug builds on a physical device use the public bundle. Paste text or a link, add a file, then Extract.
Most news sites will not let the app fetch them directly; paste the link on the first line and the article
text below it. The panel keeps its own queue on the device; **Export queue** saves (and copies) it as JSON for
`--import`.

PDFs: text-layer PDFs only (best effort, no dependencies). Scanned PDFs give no text; paste the text instead.

## County property records

Polite lookups are approved for the three counties the land list needs, monthly, at most 12 requests a run,
10 s apart (`scripts/umbrella-counties.json`):

- Shelby County, TN (xAI Colossus, Memphis): Shelby County Assessor of Property
- Cameron County, TX (Starbase): Cameron Appraisal District
- Bastrop County, TX (SpaceX Bastrop): Bastrop Central Appraisal District

`scripts/county-lookup.mjs` is a stub: it enforces the allowlist and pace and prints the plan. It does not
scrape. Look parcels up by hand on the portal, then feed the parcel page or PDF to the intake.
