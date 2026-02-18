import React, { useState } from "react";
import { classifyDescription, createTicket } from "../api/ticketService";

const INITIAL = {
    title: "",
    description: "",
    category: "general",
    priority: "low",
};

export default function TicketForm({ onTicketCreated }) {
    const [form, setForm] = useState(INITIAL);
    const [classifying, setClassifying] = useState(false);
    const [classified, setClassified] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    function handleChange(e) {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));

        // Reset classified hint if user manually changes category/priority
        if (name === "category" || name === "priority") {
            setClassified(false);
        }
    }

    async function handleDescriptionBlur() {
        const desc = form.description.trim();
        if (!desc || desc.length < 10) return;

        setClassifying(true);
        setClassified(false);
        try {
            const result = await classifyDescription(desc);
            setForm((prev) => ({
                ...prev,
                category: result.suggested_category || prev.category,
                priority: result.suggested_priority || prev.priority,
            }));
            setClassified(true);
        } catch {
            // silently keep existing values
        } finally {
            setClassifying(false);
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();
        if (!form.title.trim() || !form.description.trim()) return;

        setSubmitting(true);
        try {
            await createTicket(form);
            setForm(INITIAL);
            setClassified(false);
            if (onTicketCreated) onTicketCreated();
        } catch (err) {
            console.error("Failed to create ticket:", err);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form className="form-card" onSubmit={handleSubmit}>
            <h3 className="form-card__title">Create Ticket</h3>
            <p className="form-card__desc">
                Describe the issue — AI will suggest a category & priority.
            </p>

            {/* Title */}
            <div className="form-group">
                <label className="form-label" htmlFor="title">
                    Title
                </label>
                <input
                    id="title"
                    name="title"
                    className="form-input"
                    type="text"
                    placeholder="Brief summary of the issue"
                    value={form.title}
                    onChange={handleChange}
                    required
                    maxLength={200}
                />
            </div>

            {/* Description */}
            <div className="form-group">
                <label className="form-label" htmlFor="description">
                    Description
                </label>
                <textarea
                    id="description"
                    name="description"
                    className="form-textarea"
                    placeholder="Describe the problem in detail…"
                    value={form.description}
                    onChange={handleChange}
                    onBlur={handleDescriptionBlur}
                    required
                />
                {classifying && (
                    <span className="form-hint form-hint--loading">
                        <span className="spinner" /> AI is classifying…
                    </span>
                )}
                {classified && !classifying && (
                    <span className="form-hint form-hint--success">
                        ✓ AI suggested category & priority (you can change them)
                    </span>
                )}
            </div>

            {/* Category + Priority (side by side) */}
            <div className="form-row">
                <div className="form-group">
                    <label className="form-label" htmlFor="category">
                        Category
                    </label>
                    <select
                        id="category"
                        name="category"
                        className="form-select"
                        value={form.category}
                        onChange={handleChange}
                    >
                        <option value="general">General</option>
                        <option value="billing">Billing</option>
                        <option value="technical">Technical</option>
                        <option value="account">Account</option>
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label" htmlFor="priority">
                        Priority
                    </label>
                    <select
                        id="priority"
                        name="priority"
                        className="form-select"
                        value={form.priority}
                        onChange={handleChange}
                    >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="critical">Critical</option>
                    </select>
                </div>
            </div>

            {/* Submit */}
            <button
                type="submit"
                className="btn btn--primary"
                disabled={submitting || !form.title.trim() || !form.description.trim()}
            >
                {submitting ? (
                    <>
                        <span className="spinner" /> Creating…
                    </>
                ) : (
                    "Create Ticket"
                )}
            </button>
        </form>
    );
}
