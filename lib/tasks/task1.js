// TASK 1
// Grouped bar chart: average rating & total review count for the top 10
// categories by installs. Filters: avg rating >= 4.0, size >= 10M,
// last updated in January.
export function computeTask1(apps) {
  const filtered = apps.filter(
    (a) =>
      a.sizeMB !== null &&
      a.sizeMB >= 10 &&
      a.lastUpdated !== null &&
      a.lastUpdated.getMonth() === 0 && // January
      a.installs !== null
  );

  const byCategory = new Map();
  for (const a of filtered) {
    if (!byCategory.has(a.category)) {
      byCategory.set(a.category, {
        category: a.category,
        totalInstalls: 0,
        ratingSum: 0,
        ratingCount: 0,
        totalReviews: 0,
      });
    }
    const c = byCategory.get(a.category);
    c.totalInstalls += a.installs;
    c.totalReviews += a.reviews;
    if (a.rating !== null) {
      c.ratingSum += a.rating;
      c.ratingCount += 1;
    }
  }

  let categories = Array.from(byCategory.values()).map((c) => ({
    category: c.category,
    avgRating: c.ratingCount ? c.ratingSum / c.ratingCount : 0,
    totalReviews: c.totalReviews,
    totalInstalls: c.totalInstalls,
  }));

  // filter: avg rating below 4.0 dropped
  categories = categories.filter((c) => c.avgRating >= 4.0);

  // top 10 by installs
  categories.sort((a, b) => b.totalInstalls - a.totalInstalls);
  categories = categories.slice(0, 10);

  return {
    labels: categories.map((c) => c.category),
    avgRating: categories.map((c) => Number(c.avgRating.toFixed(2))),
    totalReviews: categories.map((c) => c.totalReviews),
  };
}
