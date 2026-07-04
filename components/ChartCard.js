"use client";

import { useEffect, useState } from "react";

function getISTTimeString() {
  return new Date().toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
}

export default function ChartCard({ title, description, apiUrl, render }) {
  const [payload, setPayload] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [istNow, setIstNow] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      try {
        const res = await fetch(apiUrl, { cache: "no-store" });
        const json = await res.json();
        if (!cancelled) {
          setPayload(json);
          setError(null);
        }
      } catch (e) {
        if (!cancelled) setError("Failed to load data.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchData();
    setIstNow(getISTTimeString());

    const dataInterval = setInterval(fetchData, 60_000); // re-check every minute
    const clockInterval = setInterval(() => setIstNow(getISTTimeString()), 1000);

    return () => {
      cancelled = true;
      clearInterval(dataInterval);
      clearInterval(clockInterval);
    };
  }, [apiUrl]);

  return (
    <div className="chart-card">
      <div className="chart-card-header">
        <h2>{title}</h2>
        <span className="ist-clock">IST now: {istNow}</span>
      </div>
      {description && <p className="chart-description">{description}</p>}

      {loading && <div className="chart-status">Loading…</div>}

      {!loading && error && <div className="chart-status error">{error}</div>}

      {!loading && !error && payload && !payload.visible && (
        <div className="chart-status hidden-window">
          This chart is only shown between <strong>{payload.window}</strong>.
          <br />
          Come back during that window to view it.
        </div>
      )}

      {!loading && !error && payload && payload.visible && (
        <div className="chart-body">{render(payload.data)}</div>
      )}
    </div>
  );
}
