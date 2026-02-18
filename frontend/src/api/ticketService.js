import axios from "axios";

const api = axios.create({
    baseURL: "/api",
});

/* ── Tickets CRUD ──────────────────────────────────────────────── */

export async function fetchTickets() {
    const res = await api.get("/tickets/");
    return res.data;
}

export async function createTicket(data) {
    const res = await api.post("/tickets/", data);
    return res.data;
}

export async function deleteTicket(id) {
    await api.delete(`/tickets/${id}/`);
}

/* ── Stats ─────────────────────────────────────────────────────── */

export async function fetchStats() {
    const res = await api.get("/tickets/stats/");
    return res.data;
}

/* ── Classify ──────────────────────────────────────────────────── */

export async function classifyDescription(description) {
    const res = await api.post("/tickets/classify/", { description });
    return res.data; // { suggested_category, suggested_priority }
}
