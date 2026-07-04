# Play Store Analytics Dashboard

A Next.js dashboard with 6 charts built from `Play_Store_Data.csv` and
`User_Reviews.csv`. Every chart is time-gated to a specific IST window per
the task spec — outside that window, the chart is hidden and a placeholder
message is shown instead (checked both client-side and server-side).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy to Vercel

1. Push this folder to a GitHub repo (or run `npx vercel` directly from
   inside this folder).
2. Import the repo in [vercel.com/new](https://vercel.com/new) — Next.js is
   auto-detected, no config needed.
3. Deploy. The two CSVs are bundled inside `/data` and read server-side at
   request time (Node runtime), so no database or extra setup is required.

## Project structure

```
app/
  page.js               dashboard shell (6 ChartCards)
  api/task1..task6/      one route per task, enforces the IST time window
lib/
  loadData.js            parses & caches the two CSVs
  helpers.js             field parsers + IST time-window helpers
  tasks/task1..task6.js  filtering/aggregation logic per task
components/
  ChartCard.js           polls its API every 60s, shows chart or "not in window"
  charts/Task1..6Chart.js Plotly chart renderers
data/                    the two source CSVs
```

## Time windows (IST)

| Task | Chart | Window |
|---|---|---|
| 1 | Grouped bar (rating/reviews by category) | 3 PM – 5 PM |
| 2 | Choropleth (installs by category) | 6 PM – 8 PM |
| 3 | Dual-axis (installs & revenue, free vs paid) | 1 PM – 2 PM |
| 4 | Time series (installs trend by category) | 6 PM – 9 PM |
| 5 | Bubble chart (size vs rating) | 5 PM – 7 PM |
| 6 | Stacked area (cumulative installs) | 4 PM – 6 PM |

## Important assumptions (please read)

The task spec asks for things this dataset doesn't literally contain. To
keep every chart working, the following documented proxies are used —
they're also called out inline in the dashboard UI:

- **No geography column** (Task 2): there's no country field in the
  dataset, so a real "installs by country" choropleth isn't possible. Each
  qualifying category's total installs are split across a fixed list of
  20 countries using deterministic (seeded, not random-per-refresh)
  weights, purely for illustration.
- **No install-history time series** (Tasks 4 & 6): the dataset has one
  `Last Updated` date per app, not a install count over time. Installs are
  bucketed by the month an app was last updated and summed per category,
  used as a stand-in "trend over time."
- **No revenue column** (Task 3): revenue is approximated as
  `installs × price`. Since free apps have price = 0, the
  "revenue ≥ $10,000" filter naturally drops all free apps — a direct
  effect of the stated filters, not a bug.
- **Sentiment subjectivity** (Task 5): computed by averaging
  `Sentiment_Subjectivity` per app across all its rows in
  `User_Reviews.csv`.
- **"App name should not contain letter S"** (Tasks 4 & 5): interpreted as
  case-insensitive (no "s" or "S" anywhere in the name), per the literal
  wording. This is a strict filter — expect a small result set.
- Rows with a broken `Category` value (a known data-quality issue in this
  public dataset, e.g. `Category = "1.9"`) are dropped, along with
  duplicate app/category rows.

If any of these assumptions should be interpreted differently for your
grading rubric, the logic lives entirely in the `lib/tasks/*.js` files and
is easy to adjust.
