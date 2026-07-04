"use client";

import dynamic from "next/dynamic";

// We use plotly.js-dist-min (bundles its own dependencies, smaller install)
// together with react-plotly.js's factory export, since the default
// react-plotly.js export expects the full "plotly.js" package.
const Plot = dynamic(
  async () => {
    const Plotly = (await import("plotly.js-dist-min")).default;
    const createPlotComponent = (await import("react-plotly.js/factory")).default;
    return createPlotComponent(Plotly);
  },
  { ssr: false }
);

export default Plot;
