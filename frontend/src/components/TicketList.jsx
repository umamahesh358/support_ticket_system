import React, { useState } from "react";
import { Trash2 } from "lucide-react";
import { deleteTicket } from "../api/ticketService";

export default function TicketList({ tickets, loading, onRefresh }) {
    const [filters, setFilters] = useState({
        category: "",
        priority: "",
        status: "",
    });

    function handleFilterChange(e) {
        setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    }

    async function handleDelete(id) {
        try {
            await deleteTicket(id);
            if (onRefresh) onRefresh();
        } catch (err) {
            console.error("Delete failed:", err);
        }
    }

    // Apply filters
    const filtered = (tickets || []).filter((t) => {
        if (filters.category && t.category !== filters.category) return false;
        if (filters.priority && t.priority !== filters.priority) return false;
        if (filters.status && t.status !== filters.status) return false;
        return true;
    });

    return (
        <div>
            {/* Filters */}
            <div className="filters-bar">
                <div className="filter-group">
                    <span className="filter-label">Category</span>
                    <select
                        name="category"
                        className="filter-select"
                        value={filters.category}
                        onChange={handleFilterChange}
                    >
                        <option value="">All</option>
                        <option value="billing">Billing</option>
                        <option value="technical">Technical</option>
                        <option value="account">Account</option>
                        <option value="general">General</option>
                    </select>
                </div>

                <div className="filter-group">
                    <span className="filter-label">Priority</span>
                    <select
                        name="priority"
                        className="filter-select"
                        value={filters.priority}
                        onChange={handleFilterChange}
                    >
                        <option value="">All</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="critical">Critical</option>
                    </select>
                </div>

                <div className="filter-group">
                    <span className="filter-label">Status</span>
                    <select
                        name="status"
                        className="filter-select"
                        value={filters.status}
                        onChange={handleFilterChange}
                    >
                        <option value="">All</option>
                        <option value="open">Open</option>
                        <option value="in_progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                        <option value="closed">Closed</option>
                    </select>
                </div>
            </div>

            {/* List */}
            {loading ? (
                <div className="empty-state">
                    <div className="spinner" />
                </div>
            ) : filtered.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-state__icon">📭</div>
                    <p className="empty-state__text">
                        {tickets.length === 0
                            ? "No tickets yet — create one above."
                            : "No tickets match your filters."}
                    </p>
                </div>
            ) : (
                <div className="ticket-list">
                    {filtered.map((ticket) => (
                        <div key={ticket.id} className="ticket-item">
                            <div>
                                <div className="ticket-item__title">{ticket.title}</div>
                                <div className="ticket-item__desc">{ticket.description}</div>
                                <div className="ticket-item__meta">
                                    <span className={`badge badge--${ticket.priority}`}>
                                        {ticket.priority}
                                    </span>
                                    <span className={`badge badge--${ticket.category}`}>
                                        {ticket.category}
                                    </span>
                                    <span className={`badge badge--${ticket.status}`}>
                                        {ticket.status.replace("_", " ")}
                                    </span>
                                    <span className="ticket-item__date">
                                        {new Date(ticket.created_at).toLocaleDateString("en-US", {
                                            month: "short",
                                            day: "numeric",
                                            hour: "2-digit",
                                            minute: "2-digit",
                                        })}
                                    </span>
                                </div>
                            </div>
                            <div className="ticket-item__actions">
                                <button
                                    className="icon-btn icon-btn--danger"
                                    title="Delete"
                                    onClick={() => handleDelete(ticket.id)}
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
