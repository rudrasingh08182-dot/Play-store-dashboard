"use client";

import Plot from "../PlotClient";

export default function Task5Chart({ data }) {
  if (!data || data.points.length === 0) {
    return (
      <div className="chart-status">
        No apps currently satisfy all filters (this combination — rating,
        reviews, sentiment subjectivity, installs, and name constraints — is
        quite strict).
      </div>
    );
  }

  const maxInstalls = Math.max(...data.points.map((p) => p.installs));

  return (
    <Plot
      data={[
        {
          x: data.points.map((p) => p.sizeMB),
          y: data.points.map((p) => p.rating),
          text: data.points.map(
            (p) =>
              `${p.app}<br>${p.categoryLabel}<br>Installs: ${p.installs.toLocaleString()}`
          ),
          hoverinfo: "text",
          mode: "markers",
          type: "scatter",
          marker: {
            size: data.points.map((p) => Math.sqrt(p.installs / maxInstalls) * 60 + 6),
            color: data.points.map((p) => p.color || "#3b82f6"),
            opacity: 0.7,
            line: { color: "#111", width: 0.5 },
          },
        },
      ]}
      layout={{
        autosize: true,
        height: 460,
        margin: { t: 20, r: 20, l: 60, b: 60 },
        xaxis: { title: "App Size (MB)" },
        yaxis: { title: "Average Rating", range: [3.5, 5] },
        paper_bgcolor: "transparent",
        plot_bgcolor: "transparent",
      }}
      useResizeHandler
      style={{ width: "100%" }}
      config={{ responsive: true, displaylogo: false }}
    />
  );
}
