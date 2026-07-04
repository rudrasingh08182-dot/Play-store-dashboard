// ---------- Field parsers for the raw Play Store CSV ----------

export function parseInstalls(value) {
  if (!value) return null;
  const cleaned = String(value).replace(/[+,]/g, "").trim();
  const n = parseInt(cleaned, 10);
  return Number.isFinite(n) ? n : null;
}

export function parseSizeMB(value) {
  if (!value) return null;
  const v = String(value).trim();
  if (/varies/i.test(v)) return null;
  if (v.endsWith("M")) {
    const n = parseFloat(v.slice(0, -1));
    return Number.isFinite(n) ? n : null;
  }
  if (v.endsWith("k") || v.endsWith("K")) {
    const n = parseFloat(v.slice(0, -1));
    return Number.isFinite(n) ? n / 1024 : null;
  }
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : null;
}

export function parsePrice(value) {
  if (!value) return 0;
  const cleaned = String(value).replace(/\$/g, "").trim();
  const n = parseFloat(cleaned);
  return Number.isFinite(n) ? n : 0;
}

export function parseRating(value) {
  const n = parseFloat(value);
  return Number.isFinite(n) && n >= 0 && n <= 5 ? n : null;
}

export function parseReviews(value) {
  const n = parseInt(value, 10);
  return Number.isFinite(n) ? n : 0;
}

export function parseLastUpdated(value) {
  if (!value) return null;
  const d = new Date(value);
  return isNaN(d.getTime()) ? null : d;
}

export function monthKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

// A handful of rows in this well-known dataset are shifted by one column
// (e.g. Category = "1.9"). We drop any row that doesn't look valid.
export function isValidRow(row) {
  if (!row.Category || row.Category === "1.9") return false;
  if (parseRating(row.Rating) === null && row.Rating !== "NaN") {
    // rating can legitimately be missing (NaN) - that's fine, only reject
    // rows where category itself is broken (handled above).
  }
  return true;
}

// ---------- IST time window helpers ----------

// Returns the current hour-of-day in IST as a float, e.g. 15.5 = 3:30 PM IST
export function getISTHour(now = new Date()) {
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const istMs = utcMs + 5.5 * 60 * 60 * 1000;
  const ist = new Date(istMs);
  return ist.getHours() + ist.getMinutes() / 60 + ist.getSeconds() / 3600;
}

export function isWithinISTWindow(startHour, endHour, now = new Date()) {
  const h = getISTHour(now);
  return h >= startHour && h < endHour;
}

export function formatISTWindowLabel(startHour, endHour) {
  const fmt = (h) => {
    const hour24 = Math.floor(h);
    const min = Math.round((h - hour24) * 60);
    const period = hour24 >= 12 ? "PM" : "AM";
    let hour12 = hour24 % 12;
    if (hour12 === 0) hour12 = 12;
    return `${hour12}${min ? ":" + String(min).padStart(2, "0") : ""} ${period}`;
  };
  return `${fmt(startHour)} - ${fmt(endHour)} IST`;
}
