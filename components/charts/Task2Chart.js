"use client";

import Plot from "../PlotClient";

export default function Task2Chart({ data }) {
  if (!data || data.rows.length === 0) {
    return <div className="chart-status">No categories match the filters right now.</div>;
  }

  const byCountry = new Map();
  for (const row of data.rows) {
    if (!byCountry.has(row.country)) {
      byCountry.set(row.country, { total: 0, breakdown: [] });
    }
    const entry = byCountry.get(row.country);
    entry.total += row.installs;
    entry.breakdown.push(`${row.category}: ${row.installs.toLocaleString()}`);
  }

  const countries = Array.from(byCountry.keys());
  const totals = countries.map((c) => byCountry.get(c).total);
  const hover = countries.map(
    (c) => `${c}<br>${byCountry.get(c).breakdown.join("<br>")}`
  );

  const highlighted = data.rows.filter((r) => r.highlight);

  return (
    <>
      <p className="chart-note">
        Note: this dataset has no real country field, so installs shown per
        country are a simulated (but stable) split of each category's total
        installs, for illustration purposes only.
      </p>
      <Plot
        data={[
          {
            type: "choropleth",
            locations: countries,
            locationmode: "ISO-3",
            z: totals,
            text: hover,
            hoverinfo: "text",
            colorscale: "Blues",
            colorbar: { title: "Installs" },
          },
        ]}
        layout={{
          autosize: true,
          height: 420,
          margin: { t: 10, r: 0, l: 0, b: 0 },
          geo: { showframe: false, projection: { type: "natural earth" } },
          paper_bgcolor: "transparent",
        }}
        useResizeHandler
        style={{ width: "100%" }}
        config={{ responsive: true, displaylogo: false }}
      />
      {highlighted.length > 0 && (
        <div className="highlight-box">
          <strong>Highlighted (&gt;1M simulated installs):</strong>
          <ul>
            {highlighted.map((h, i) => (
              <li key={i}>
                {h.category} — {h.country}: {h.installs.toLocaleString()}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
