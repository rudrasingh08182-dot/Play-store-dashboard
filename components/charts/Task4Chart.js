"use client";

import Plot from "../PlotClient";

const PALETTE = ["#6366f1", "#f59e0b", "#22c55e", "#ef4444", "#06b6d4", "#a855f7"];

export default function Task4Chart({ data }) {
  if (!data || data.series.length === 0) {
    return <div className="chart-status">No categories match the filters right now.</div>;
  }

  const traces = [];
  data.series.forEach((s, i) => {
    const color = PALETTE[i % PALETTE.length];
    traces.push({
      x: data.months,
      y: s.installs,
      name: s.label,
      mode: "lines+markers",
      type: "scatter",
      line: { color },
      marker: { color, size: 6 },
    });

    const growthX = data.months.filter((_, idx) => s.growthFlags[idx]);
    const growthY = s.installs.filter((_, idx) => s.growthFlags[idx]);
    if (growthX.length) {
      traces.push({
        x: growthX,
        y: growthY,
        name: `${s.label} (>20% growth)`,
        mode: "markers",
        type: "scatter",
        marker: { color, size: 14, symbol: "star", line: { color: "#111", width: 1 } },
        showlegend: false,
        hovertemplate: "Growth spike: %{y}<extra></extra>",
      });
    }
  });

  return (
    <>
      <p className="chart-note">
        Note: install "trend over time" is derived from each app's Last
        Updated month (the dataset has no true install-history field). Star
        markers indicate {">"}20% month-over-month growth.
      </p>
      <Plot
        data={traces}
        layout={{
          autosize: true,
          height: 440,
          margin: { t: 20, r: 20, l: 60, b: 80 },
          xaxis: { title: "Month" },
          yaxis: { title: "Total Installs" },
          legend: { orientation: "h", y: -0.3 },
          paper_bgcolor: "transparent",
          plot_bgcolor: "transparent",
        }}
        useResizeHandler
        style={{ width: "100%" }}
        config={{ responsive: true, displaylogo: false }}
      />
    </>
  );
}
