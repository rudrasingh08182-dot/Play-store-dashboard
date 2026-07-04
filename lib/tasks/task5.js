import { TASK4_TRANSLATIONS } from "./task4";

// TASK 5
// Bubble chart: size (MB) vs rating, bubble size = installs.
// Filters: rating > 3.5, category in a fixed list, reviews > 500,
// app name doesn't contain "S", avg sentiment subjectivity > 0.5,
// installs > 50,000. Game category highlighted pink.
// Legend translations: Beauty -> Hindi, Business -> Tamil, Dating -> German.
const ALLOWED_CATEGORIES = [
  "GAME",
  "BEAUTY",
  "BUSINESS",
  "COMICS",
  "COMMUNICATION",
  "DATING",
  "ENTERTAINMENT",
  "SOCIAL",
  "EVENTS",
];

const GERMAN = { DATING: "Verabredung" };

function translateCategory(category) {
  if (TASK4_TRANSLATIONS[category]) return TASK4_TRANSLATIONS[category];
  if (GERMAN[category]) return GERMAN[category];
  return category;
}

export function computeTask5(apps, reviewSentiment) {
  const points = [];

  for (const a of apps) {
    if (a.rating === null || a.rating <= 3.5) continue;
    if (!ALLOWED_CATEGORIES.includes(a.category)) continue;
    if (a.reviews <= 500) continue;
    if (/s/i.test(a.app)) continue;
    if (a.sizeMB === null) continue;
    if (a.installs === null || a.installs <= 50000) continue;

    const sentiment = reviewSentiment.get(a.app);
    if (!sentiment || sentiment.avgSubjectivity === null || sentiment.avgSubjectivity <= 0.5) {
      continue;
    }

    points.push({
      app: a.app,
      category: a.category,
      categoryLabel: translateCategory(a.category),
      sizeMB: a.sizeMB,
      rating: a.rating,
      installs: a.installs,
      color: a.category === "GAME" ? "#ff4fa3" : undefined,
    });
  }

  return { points };
}
