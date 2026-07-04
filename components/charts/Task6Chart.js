"use client";

import Plot from "../PlotClient";

const PALETTE = ["#0ea5e9", "#f97316", "#84cc16", "#e11d48", "#8b5cf6", "#14b8a6"];

export default function Task6Chart({ data }) {
  if (!data || data.series.length === 0) {
    return <div className="chart-status">No categories match the filters right now.</div>;
  }

  const traces = data.series.map((s, i) => ({
    x: data.months,
    y: s.cumulative,
    name: s.label,
    mode: "lines",
    type: "scatter",
    stackgroup: "one",
    line: { color: PALETTE[i % PALETTE.length] },
  }));

  // Mark months of >25% MoM growth with star markers on top of the stack
  const highlightTraces = [];
  data.series.forEach((s, i) => {
    const idxs = s.growthFlags
      .map((flag, idx) => (flag ? idx : -1))
      .filter((idx) => idx !== -1);
    if (idxs.length) {
      highlightTraces.push({
        x: idxs.map((idx) => data.months[idx]),
        y: idxs.map((idx) => s.cumulative[idx]),
        name: `${s.label} (>25% growth)`,
        mode: "markers",
        type: "scatter",
        marker: { color: PALETTE[i % PALETTE.length], size: 12, symbol: "star", line: { color: "#111", width: 1 } },
        showlegend: false,
        hovertemplate: "Growth spike: %{y}<extra></extra>",
      });
    }
  });

  return (
    <>
      <p className="chart-note">
        Note: cumulative installs are built from each app's Last Updated
        month (proxy for a true install-history time series). Star markers
        flag {">"}25% month-over-month growth for a category.
      </p>
      <Plot
        data={[...traces, ...highlightTraces]}
        layout={{
          autosize: true,
          height: 460,
          margin: { t: 20, r: 20, l: 60, b: 80 },
          xaxis: { title: "Month" },
          yaxis: { title: "Cumulative Installs" },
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
