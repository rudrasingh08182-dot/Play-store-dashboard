// TASK 2
// Choropleth map of global installs by category.
//
// NOTE / ASSUMPTION: The Play Store dataset has NO country/geography column,
// so a true "installs by country" map cannot be derived from real data.
// To still satisfy the visualization requirement, each qualifying
// category's total installs are deterministically split across a fixed
// set of countries using weights seeded from the category name (so the
// numbers are stable across refreshes, not random noise). This is clearly
// labeled as simulated distribution in the UI.

const COUNTRIES = [
  "USA", "IND", "BRA", "GBR", "DEU", "FRA", "JPN", "IDN", "RUS", "MEX",
  "CAN", "AUS", "ESP", "ITA", "KOR", "NGA", "EGY", "ZAF", "TUR", "ARG",
];

function seededWeights(seed, n) {
  // simple deterministic hash -> pseudo-random weights that sum to 1
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const weights = [];
  let total = 0;
  for (let i = 0; i < n; i++) {
    h = (h * 1103515245 + 12345) >>> 0;
    const w = (h % 1000) + 1;
    weights.push(w);
    total += w;
  }
  return weights.map((w) => w / total);
}

export function computeTask2(apps) {
  const byCategory = new Map();
  for (const a of apps) {
    if (a.installs === null) continue;
    if (!byCategory.has(a.category)) byCategory.set(a.category, 0);
    byCategory.set(a.category, byCategory.get(a.category) + a.installs);
  }

  let categories = Array.from(byCategory.entries())
    .map(([category, installs]) => ({ category, installs }))
    // category should not start with A, C, G, or S
    .filter((c) => !/^[ACGS]/i.test(c.category));

  categories.sort((a, b) => b.installs - a.installs);
  categories = categories.slice(0, 5); // top 5

  const rows = [];
  for (const c of categories) {
    const weights = seededWeights(c.category, COUNTRIES.length);
    COUNTRIES.forEach((country, i) => {
      const installsForCountry = Math.round(c.installs * weights[i]);
      rows.push({
        category: c.category,
        country,
        installs: installsForCountry,
        highlight: installsForCountry > 1_000_000,
      });
    });
  }

  return {
    categories: categories.map((c) => c.category),
    rows,
    simulated: true,
  };
}
