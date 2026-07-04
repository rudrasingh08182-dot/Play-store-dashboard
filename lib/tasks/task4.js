import { monthKey } from "../helpers";

// TASK 4
// Time series of total installs over time, segmented by category.
// Highlights months where installs grew > 20% month-over-month.
// Filters: app name doesn't start with x/y/z, category starts with E/C/B,
// reviews > 500, app name doesn't contain the letter "S" (case-insensitive).
// Legend translations: Beauty -> Hindi, Business -> Tamil, Dating -> German.
//
// NOTE: The dataset has no real install-history time series - only a single
// "Last Updated" date per app. As a proxy, apps are bucketed into the month
// they were last updated, and installs are summed per category per month.
export const TASK4_TRANSLATIONS = {
  BEAUTY: "\u0938\u0941\u0902\u0926\u0930\u0924\u093E", // Beauty in Hindi
  BUSINESS: "\u0BB5\u0BA3\u0BBF\u0B95\u0BAE\u0BCD", // Business in Tamil
};

export function computeTask4(apps) {
  const filtered = apps.filter(
    (a) =>
      a.installs !== null &&
      a.lastUpdated !== null &&
      !/^[xyz]/i.test(a.app) &&
      /^[ecb]/i.test(a.category) &&
      a.reviews > 500 &&
      !/s/i.test(a.app)
  );

  // category -> month -> total installs
  const catMonth = new Map();
  const monthsSet = new Set();

  for (const a of filtered) {
    const mk = monthKey(a.lastUpdated);
    monthsSet.add(mk);
    if (!catMonth.has(a.category)) catMonth.set(a.category, new Map());
    const m = catMonth.get(a.category);
    m.set(mk, (m.get(mk) || 0) + a.installs);
  }

  const months = Array.from(monthsSet).sort();

  const series = Array.from(catMonth.entries()).map(([category, m]) => {
    const installs = months.map((mk) => m.get(mk) || 0);
    const growthFlags = installs.map((val, i) => {
      if (i === 0) return false;
      const prev = installs[i - 1];
      if (!prev) return false;
      return (val - prev) / prev > 0.2;
    });
    return {
      category,
      label: TASK4_TRANSLATIONS[category] || category,
      installs,
      growthFlags,
    };
  });

  return { months, series };
}
