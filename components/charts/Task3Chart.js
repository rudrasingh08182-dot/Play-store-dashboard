"use client";

import Plot from "../PlotClient";

export default function Task3Chart({ data }) {
  if (!data || data.categories.length === 0) {
    return (
      <div className="chart-status">
        No categories currently satisfy all filters (installs, revenue,
        Android version, size, content rating, and name-length conditions
        combined are quite strict).
      </div>
    );
  }

  return (
    <Plot
      data={[
        {
          x: data.categories,
          y: data.avgInstallsFree,
          name: "Avg Installs (Free)",
          type: "bar",
          marker: { color: "#22c55e" },
          yaxis: "y1",
        },
        {
          x: data.categories,
          y: data.avgInstallsPaid,
          name: "Avg Installs (Paid)",
          type: "bar",
          marker: { color: "#3b82f6" },
          yaxis: "y1",
        },
        {
          x: data.categories,
          y: data.avgRevenueFree,
          name: "Avg Revenue (Free)",
          type: "scatter",
          mode: "lines+markers",
          line: { color: "#16a34a", dash: "dot" },
          yaxis: "y2",
        },
        {
          x: data.categories,
          y: data.avgRevenuePaid,
          name: "Avg Revenue (Paid)",
          type: "scatter",
          mode: "lines+markers",
          line: { color: "#1d4ed8" },
          yaxis: "y2",
        },
      ]}
      layout={{
        barmode: "group",
        autosize: true,
        height: 420,
        margin: { t: 20, r: 60, l: 60, b: 80 },
        xaxis: { title: "Category" },
        yaxis: { title: "Avg Installs" },
        yaxis2: { title: "Avg Revenue ($)", overlaying: "y", side: "right" },
        legend: { orientation: "h", y: -0.3 },
        paper_bgcolor: "transparent",
        plot_bgcolor: "transparent",
      }}
      useResizeHandler
      style={{ width: "100%" }}
      config={{ responsive: true, displaylogo: false }}
    />
  );
}
