import { useEffect, useState } from "react";
import { api, errorMessage } from "./api";

interface Analytics {
  totalTasks: number;
  completedTasks: number;
  overdueTasks: number;
  highPriority: number;
  mediumPriority: number;
  lowPriority: number;
  completionRate: number;
}

export default function AnalyticsPanel({
  refresh,
}: {
  refresh: number;
}) {
  const [analytics, setAnalytics] =
    useState<Analytics | null>(null);

  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    setError("");

    api<Analytics>("/dashboard/analytics")
      .then((result) => {
        if (active) setAnalytics(result);
      })
      .catch((err) => {
        if (active) setError(errorMessage(err));
      });

    return () => {
      active = false;
    };
  }, [refresh]);

  if (error) {
    return (
      <div className="error-box" role="alert">
        {error}
      </div>
    );
  }

  if (!analytics) {
    return (
      <p role="status">
        Loading productivity analytics...
      </p>
    );
  }

  const metrics = [
    {
      label: "Overdue tasks",
      value: analytics.overdueTasks,
      color: "#DC2626",
      caption: "Tasks past their deadline",
    },
    {
      label: "High priority",
      value: analytics.highPriority,
      color: "#DC2626",
      caption: "Important tasks",
    },
    {
      label: "Medium priority",
      value: analytics.mediumPriority,
      color: "#B45309",
      caption: "Moderate priority tasks",
    },
    {
      label: "Low priority",
      value: analytics.lowPriority,
      color: "#15803D",
      caption: "Lower priority tasks",
    },
  ];

  const highPercentage =
    analytics.totalTasks === 0
      ? 0
      : (analytics.highPriority / analytics.totalTasks) * 100;

  const mediumPercentage =
    analytics.totalTasks === 0
      ? 0
      : ((analytics.highPriority + analytics.mediumPriority) /
          analytics.totalTasks) *
        100;

  return (
    <section
      className="analytics-panel"
      aria-label="Productivity analytics"
    >
      {/* Analytics Heading and CSV Export */}

      <div className="analytics-heading analytics-toolbar">
        <div>
          <h2>Productivity Analytics</h2>
          <p>
            SQL-powered insights into your task performance.
          </p>
        </div>

        <a
          href="/api/dashboard/export"
          className="export-button"
          download="TaskPilot-Tasks.csv"
        >
          ↓ Export CSV
        </a>
      </div>

      {/* Statistics Cards */}

      <div className="stats-grid">
        {metrics.map((metric) => (
          <article
            className="stat-card"
            key={metric.label}
          >
            <div className="stat-label">
              {metric.label}
            </div>

            <strong
              className="stat-number"
              style={{ color: metric.color }}
            >
              {metric.value}
            </strong>

            <span className="stat-caption">
              {metric.caption}
            </span>
          </article>
        ))}
      </div>

      {/* Productivity Charts */}

      <div className="analytics-charts">

        {/* Priority Distribution Chart */}

        <article className="chart-card">
          <h3>Priority Distribution</h3>

          <p>Breakdown of tasks by priority</p>

          <div
            className="donut-chart"
            style={{
              background:
                analytics.totalTasks === 0
                  ? "#e2e8f0"
                  : `conic-gradient(
                      #ef4444 0% ${highPercentage}%,
                      #f59e0b ${highPercentage}% ${mediumPercentage}%,
                      #22c55e ${mediumPercentage}% 100%
                    )`,
            }}
            aria-hidden="true"
          >
            <div className="donut-center">
              <strong>{analytics.totalTasks}</strong>
              <span>Total Tasks</span>
            </div>
          </div>

          <div className="chart-legend">
            <div>
              <span className="legend-dot high"></span>
              High
              <strong>{analytics.highPriority}</strong>
            </div>

            <div>
              <span className="legend-dot medium"></span>
              Medium
              <strong>{analytics.mediumPriority}</strong>
            </div>

            <div>
              <span className="legend-dot low"></span>
              Low
              <strong>{analytics.lowPriority}</strong>
            </div>
          </div>
        </article>

        {/* Task Completion Chart */}

        <article className="chart-card">
          <h3>Task Completion</h3>

          <p>Track your overall productivity</p>

          <div className="bar-chart">
            <div className="bar-label">
              <span>Completed</span>
              <strong>{analytics.completedTasks}</strong>
            </div>

            <div className="chart-track">
              <div
                className="chart-fill completed-fill"
                style={{
                  width: `${analytics.completionRate}%`,
                }}
              />
            </div>

            <div className="bar-label">
              <span>Remaining</span>
              <strong>
                {analytics.totalTasks -
                  analytics.completedTasks}
              </strong>
            </div>

            <div className="chart-track">
              <div
                className="chart-fill remaining-fill"
                style={{
                  width: `${
                    analytics.totalTasks === 0
                      ? 0
                      : 100 - analytics.completionRate
                  }%`,
                }}
              />
            </div>

            <div className="chart-summary">
              <strong>
                {analytics.completionRate}%
              </strong>

              <span>Overall completion rate</span>
            </div>
          </div>
        </article>
      </div>

      {/* SQL Completion Rate */}

      <div className="analytics-completion">
        <span>SQL Completion Rate</span>

        <strong>{analytics.completionRate}%</strong>
      </div>
    </section>
  );
}