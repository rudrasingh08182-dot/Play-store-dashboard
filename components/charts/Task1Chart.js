"use client";

import Plot from "../PlotClient";

export default function Task1Chart({ data }) {
  if (!data || data.labels.length === 0) {
    return <div className="chart-status">No categories match the filters right now.</div>;
  }

  return (
    <Plot
      data={[
        {
          x: data.labels,
          y: data.avgRating,
          name: "Avg Rating",
          type: "bar",
          marker: { color: "#6366f1" },
          yaxis: "y1",
        },
        {
          x: data.labels,
          y: data.totalReviews,
          name: "Total Reviews",
          type: "bar",
          marker: { color: "#f59e0b" },
          yaxis: "y2",
        },
      ]}
      layout={{
        barmode: "group",
        autosize: true,
        height: 420,
        margin: { t: 20, r: 60, l: 60, b: 100 },
        xaxis: { title: "Category", tickangle: -35 },
        yaxis: { title: "Average Rating", range: [0, 5] },
        yaxis2: {
          title: "Total Reviews",
          overlaying: "y",
          side: "right",
        },
        legend: { orientation: "h", y: -0.35 },
        paper_bgcolor: "transparent",
        plot_bgcolor: "transparent",
      }}
      useResizeHandler
      style={{ width: "100%" }}
      config={{ responsive: true, displaylogo: false }}
    />
  );
}
