import React from "react";

export default function Stats({ stats, loading }) {
    if (loading) {
        return (
            <div className="section">
                <div className="section__header">
                    <h2 className="section__title">Overview</h2>
                </div>
                <div className="empty-state">
                    <div className="spinner" />
                </div>
            </div>
        );
    }

    if (!stats) return null;

    return (
        <div className="section">
            <div className="section__header">
                <h2 className="section__title">Overview</h2>
                <p className="section__desc">
                    Real-time aggregated statistics from your ticket pipeline.
                </p>
            </div>

            {/* Total */}
            <div className="stats-grid" style={{ marginBottom: "var(--space-2xl)" }}>
                <div className="stat-card stat-card--total">
                    <div className="stat-card__label">Total Tickets</div>
                    <div className="stat-card__value">{stats.total}</div>
                </div>
            </div>

            {/* By Priority */}
            <div className="stats-section-label">By Priority</div>
            <div className="stats-grid">
                {(stats.by_priority || []).map((item) => (
                    <div
                        key={item.priority}
                        className={`stat-card stat-card--${item.priority}`}
                    >
                        <div className="stat-card__label">{item.priority}</div>
                        <div className="stat-card__value">{item.count}</div>
                    </div>
                ))}
                {(!stats.by_priority || stats.by_priority.length === 0) && (
                    <div className="empty-state" style={{ padding: "var(--space-xl)" }}>
                        <p className="empty-state__text">No priority data yet</p>
                    </div>
                )}
            </div>

            {/* By Category */}
            <div className="stats-section-label" style={{ marginTop: "var(--space-xl)" }}>
                By Category
            </div>
            <div className="stats-grid">
                {(stats.by_category || []).map((item) => (
                    <div
                        key={item.category}
                        className={`stat-card stat-card--${item.category}`}
                    >
                        <div className="stat-card__label">{item.category}</div>
                        <div className="stat-card__value">{item.count}</div>
                    </div>
                ))}
                {(!stats.by_category || stats.by_category.length === 0) && (
                    <div className="empty-state" style={{ padding: "var(--space-xl)" }}>
                        <p className="empty-state__text">No category data yet</p>
                    </div>
                )}
            </div>
        </div>
    );
}
