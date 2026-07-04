import fs from "fs";
import path from "path";
import Papa from "papaparse";
import {
  parseInstalls,
  parseSizeMB,
  parsePrice,
  parseRating,
  parseReviews,
  parseLastUpdated,
  isValidRow,
} from "./helpers";

let cachedApps = null;
let cachedReviews = null;

function readCsv(fileName) {
  const filePath = path.join(process.cwd(), "data", fileName);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data } = Papa.parse(raw, {
    header: true,
    skipEmptyLines: true,
  });
  return data;
}

// Loads & normalizes Play_Store_Data.csv into a clean array of app objects.
export function loadApps() {
  if (cachedApps) return cachedApps;

  const rows = readCsv("Play_Store_Data.csv");
  const seen = new Set();
  const apps = [];

  for (const row of rows) {
    if (!isValidRow(row)) continue;

    const name = (row.App || "").trim();
    if (!name) continue;

    // Dataset has duplicate app rows (same app scraped multiple times) -
    // keep the first occurrence only.
    const dedupeKey = name + "|" + row.Category;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);

    const installs = parseInstalls(row.Installs);
    const size = parseSizeMB(row.Size);
    const price = parsePrice(row.Price);
    const rating = parseRating(row.Rating);
    const reviews = parseReviews(row.Reviews);
    const lastUpdated = parseLastUpdated(row["Last Updated"]);
    const androidVerRaw = row["Android Ver"] || "";
    const androidVerNum = parseFloat(androidVerRaw);

    apps.push({
      app: name,
      category: row.Category,
      rating,
      reviews,
      sizeMB: size,
      installs,
      type: row.Type, // "Free" | "Paid"
      price,
      revenue: installs && price ? installs * price : 0,
      contentRating: row["Content Rating"],
      genres: row.Genres,
      lastUpdated,
      currentVer: row["Current Ver"],
      androidVerRaw,
      androidVerNum: Number.isFinite(androidVerNum) ? androidVerNum : null,
    });
  }

  cachedApps = apps;
  return apps;
}

// Loads User_Reviews.csv (sentiment data) grouped by app.
export function loadReviewSentiment() {
  if (cachedReviews) return cachedReviews;

  const rows = readCsv("User_Reviews.csv");
  const byApp = new Map();

  for (const row of rows) {
    const name = (row.App || "").trim();
    if (!name) continue;
    const subjectivity = parseFloat(row.Sentiment_Subjectivity);
    const polarity = parseFloat(row.Sentiment_Polarity);
    if (!byApp.has(name)) {
      byApp.set(name, { subjSum: 0, subjCount: 0, polSum: 0, polCount: 0 });
    }
    const entry = byApp.get(name);
    if (Number.isFinite(subjectivity)) {
      entry.subjSum += subjectivity;
      entry.subjCount += 1;
    }
    if (Number.isFinite(polarity)) {
      entry.polSum += polarity;
      entry.polCount += 1;
    }
  }

  const result = new Map();
  for (const [name, entry] of byApp.entries()) {
    result.set(name, {
      avgSubjectivity: entry.subjCount ? entry.subjSum / entry.subjCount : null,
      avgPolarity: entry.polCount ? entry.polSum / entry.polCount : null,
    });
  }

  cachedReviews = result;
  return result;
}
