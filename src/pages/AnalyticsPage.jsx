import React, { useState } from 'react';
import { posts, barData, barLabels } from '../data/posts';
import './AnalyticsPage.css';

const statCards = [
  { label: 'Total Views',    value: '89,421', change: '+12.4%', icon: '👁',  color: 'var(--accent-purple)' },
  { label: 'Followers',      value: '4,218',  change: '+5.2%',  icon: '👥',  color: 'var(--accent-blue)'   },
  { label: 'Total Likes',    value: '12,847', change: '+18.7%', icon: '❤️',  color: 'var(--accent-pink)'   },
  { label: 'Avg. Read Time', value: '6:42',   change: '+0:32',  icon: '⏱',  color: 'var(--accent-cyan)'   },
];

export default function AnalyticsPage() {
  const [hoveredBar, setHoveredBar] = useState(null);
  const maxBar = Math.max(...barData);

  return (
    <div className="section analytics-section">
      <div className="analytics-header">
        <div className="section-label">Your Analytics</div>
        <h2 className="analytics-title">Performance Overview</h2>
      </div>

      {/* ── Stat Cards ── */}
      <div className="stats-grid">
        {statCards.map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-card-icon" style={{ color: s.color }}>{s.icon}</div>
            <div className="stat-card-label">{s.label}</div>
            <div className="stat-card-num" style={{ color: s.color }}>{s.value}</div>
            <div className="stat-card-change">↑ {s.change} this month</div>
          </div>
        ))}
      </div>

      {/* ── Bar Chart ── */}
      <div className="chart-container">
        <div className="chart-header">
          <div className="chart-title">Monthly Views — 2025</div>
          <div className="chart-legend">
            <span className="legend-dot" />
            Page Views
          </div>
        </div>
        <div className="bar-chart">
          {barData.map((v, i) => (
            <div
              key={i}
              className="bar-wrap"
              onMouseEnter={() => setHoveredBar(i)}
              onMouseLeave={() => setHoveredBar(null)}
            >
              {hoveredBar === i && (
                <div className="bar-tooltip">{v}K</div>
              )}
              <div
                className={`bar${i === barData.length - 1 ? ' bar-highlight' : ''}`}
                style={{ height: `${(v / maxBar) * 100}%` }}
              />
              <div className="bar-label">{barLabels[i]}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Top Posts ── */}
      <div className="chart-title" style={{ marginBottom: 16 }}>Top Posts Performance</div>
      <div className="top-posts-grid">
        {posts.map((p) => {
          const views = p.likes * 12;
          const pct = Math.round((p.likes / 1204) * 100);
          return (
            <div key={p.id} className="top-post-card">
              <span className={`card-cat ${p.catClass}`} style={{ marginBottom: 10, display: 'inline-block' }}>
                {p.cat}
              </span>
              <div className="top-post-title">{p.title}</div>
              <div className="top-post-stats">
                <div className="top-post-stat">
                  <span className="stat-label">Views</span>
                  <span className="stat-value">{views.toLocaleString()}</span>
                </div>
                <div className="top-post-stat">
                  <span className="stat-label">Likes</span>
                  <span className="stat-value">{p.likes.toLocaleString()}</span>
                </div>
                <div className="top-post-stat">
                  <span className="stat-label">Comments</span>
                  <span className="stat-value">{p.comments}</span>
                </div>
              </div>
              <div className="progress-track">
                <div className="progress-bar" style={{ width: `${pct}%` }} />
              </div>
              <div className="progress-label">{pct}% of top post</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
