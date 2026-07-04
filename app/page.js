"use client";

import ChartCard from "../components/ChartCard";
import Task1Chart from "../components/charts/Task1Chart";
import Task2Chart from "../components/charts/Task2Chart";
import Task3Chart from "../components/charts/Task3Chart";
import Task4Chart from "../components/charts/Task4Chart";
import Task5Chart from "../components/charts/Task5Chart";
import Task6Chart from "../components/charts/Task6Chart";

export default function Home() {
  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <h1>Google Play Store Analytics Dashboard</h1>
        <p>
          Each chart below is time-gated: it only renders during its assigned
          IST window, and shows a placeholder message otherwise. Keep this
          tab open and it will automatically appear/disappear as the clock
          moves — no refresh needed.
        </p>
      </header>

      <section className="grid">
        <ChartCard
          title="1. Top 10 Categories — Avg Rating & Review Count"
          description="Filters: avg rating ≥ 4.0, size ≥ 10MB, last updated in January. Visible 3–5 PM IST."
          apiUrl="/api/task1"
          render={(data) => <Task1Chart data={data} />}
        />

        <ChartCard
          title="2. Global Installs by Category (Choropleth)"
          description='Top 5 categories, excluding those starting with A/C/G/S. Visible 6–8 PM IST.'
          apiUrl="/api/task2"
          render={(data) => <Task2Chart data={data} />}
        />

        <ChartCard
          title="3. Free vs Paid — Avg Installs & Revenue (Top 3 Categories)"
          description="Filters: installs ≥ 10k, revenue ≥ $10k, Android ver > 4.0, size ≥ 15MB, content rating Everyone, name ≤ 30 chars. Visible 1–2 PM IST."
          apiUrl="/api/task3"
          render={(data) => <Task3Chart data={data} />}
        />

        <ChartCard
          title="4. Installs Trend Over Time by Category"
          description='Categories starting with E/C/B, reviews > 500, name excludes "s" and x/y/z start. Visible 6–9 PM IST.'
          apiUrl="/api/task4"
          render={(data) => <Task4Chart data={data} />}
        />

        <ChartCard
          title="5. Size vs Rating Bubble Chart (bubble = installs)"
          description='Selected categories, rating > 3.5, reviews > 500, subjectivity > 0.5, installs > 50k. Visible 5–7 PM IST.'
          apiUrl="/api/task5"
          render={(data) => <Task5Chart data={data} />}
        />

        <ChartCard
          title="6. Cumulative Installs Over Time (Stacked Area)"
          description="Categories starting with T/P, rating ≥ 4.2, name has no digits, reviews > 1000, size 20–80MB. Visible 4–6 PM IST."
          apiUrl="/api/task6"
          render={(data) => <Task6Chart data={data} />}
        />
      </section>
    </main>
  );
}
