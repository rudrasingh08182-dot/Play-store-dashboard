import { monthKey } from "../helpers";

// TASK 6
// Stacked area chart: cumulative installs over time per category.
// Filters: rating >= 4.2, app name has no digits, category starts with
// "T" or "P", reviews > 1000, size between 20MB and 80MB.
// Legend translations: Travel & Local -> French, Productivity -> Spanish,
// Photography -> Japanese.
// Highlight: months where a category's installs grew > 25% MoM are
// flagged so the UI can render them with increased color intensity.
const TRANSLATIONS = {
  TRAVEL_AND_LOCAL: "Voyages et Local", // French
  PRODUCTIVITY: "Productividad", // Spanish
  PHOTOGRAPHY: "\u5199\u771F", // Japanese (Shashin)
};

export function computeTask6(apps) {
  const filtered = apps.filter(
    (a) =>
      a.rating !== null &&
      a.rating >= 4.2 &&
      !/\d/.test(a.app) &&
      /^[tp]/i.test(a.category) &&
      a.reviews > 1000 &&
      a.sizeMB !== null &&
      a.sizeMB >= 20 &&
      a.sizeMB <= 80 &&
      a.installs !== null &&
      a.lastUpdated !== null
  );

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
    const monthly = months.map((mk) => m.get(mk) || 0);
    const cumulative = [];
    let running = 0;
    const growthFlags = [];
    monthly.forEach((val, i) => {
      running += val;
      cumulative.push(running);
      if (i === 0 || !monthly[i - 1]) {
        growthFlags.push(false);
      } else {
        growthFlags.push((val - monthly[i - 1]) / monthly[i - 1] > 0.25);
      }
    });
    return {
      category,
      label: TRANSLATIONS[category] || category,
      cumulative,
      growthFlags,
    };
  });

  return { months, series };
}
