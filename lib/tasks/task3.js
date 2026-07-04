// TASK 3
// Dual-axis chart: average installs (bars) & average revenue (line) for
// free vs paid apps within the top 3 categories.
// Filters: installs >= 10,000, revenue >= $10,000, Android version > 4.0,
// size >= 15M, content rating = Everyone, app name <= 30 characters.
//
// NOTE: "revenue" is not a column in this dataset. It is approximated as
// installs * price, which is the standard proxy used for this exercise.
// Because free apps have price = 0 (revenue = 0), the "revenue >= 10000"
// filter will naturally exclude free apps - this is a direct consequence
// of the stated filters, not a bug, and is called out in the UI.
export function computeTask3(apps) {
  const filtered = apps.filter(
    (a) =>
      a.installs !== null &&
      a.installs >= 10000 &&
      a.revenue >= 10000 &&
      a.androidVerNum !== null &&
      a.androidVerNum > 4.0 &&
      a.sizeMB !== null &&
      a.sizeMB >= 15 &&
      a.contentRating === "Everyone" &&
      a.app.length <= 30
  );

  const totalsByCategory = new Map();
  for (const a of filtered) {
    totalsByCategory.set(
      a.category,
      (totalsByCategory.get(a.category) || 0) + a.installs
    );
  }
  const top3 = Array.from(totalsByCategory.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([category]) => category);

  const grouped = new Map(); // category -> { Free: {...}, Paid: {...} }
  for (const cat of top3) {
    grouped.set(cat, {
      Free: { installsSum: 0, revenueSum: 0, count: 0 },
      Paid: { installsSum: 0, revenueSum: 0, count: 0 },
    });
  }

  for (const a of filtered) {
    if (!grouped.has(a.category)) continue;
    const bucket = grouped.get(a.category)[a.type === "Paid" ? "Paid" : "Free"];
    bucket.installsSum += a.installs;
    bucket.revenueSum += a.revenue;
    bucket.count += 1;
  }

  const categories = top3;
  const avgInstallsFree = [];
  const avgInstallsPaid = [];
  const avgRevenueFree = [];
  const avgRevenuePaid = [];

  for (const cat of categories) {
    const g = grouped.get(cat);
    avgInstallsFree.push(g.Free.count ? Math.round(g.Free.installsSum / g.Free.count) : 0);
    avgInstallsPaid.push(g.Paid.count ? Math.round(g.Paid.installsSum / g.Paid.count) : 0);
    avgRevenueFree.push(g.Free.count ? Math.round(g.Free.revenueSum / g.Free.count) : 0);
    avgRevenuePaid.push(g.Paid.count ? Math.round(g.Paid.revenueSum / g.Paid.count) : 0);
  }

  return { categories, avgInstallsFree, avgInstallsPaid, avgRevenueFree, avgRevenuePaid };
}
