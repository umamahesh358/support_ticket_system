import React, { useState, useEffect, useCallback } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import TicketForm from "./components/TicketForm";
import TicketList from "./components/TicketList";
import Footer from "./components/Footer";
import { fetchTickets, fetchStats } from "./api/ticketService";

export default function App() {
    const [activeSection, setActiveSection] = useState("dashboard");
    const [tickets, setTickets] = useState([]);
    const [stats, setStats] = useState(null);
    const [loadingTickets, setLoadingTickets] = useState(true);
    const [loadingStats, setLoadingStats] = useState(true);

    const loadTickets = useCallback(async () => {
        setLoadingTickets(true);
        try {
            const data = await fetchTickets();
            // DRF paginated response has .results, plain array otherwise
            setTickets(Array.isArray(data) ? data : data.results || []);
        } catch {
            console.error("Failed to load tickets");
        } finally {
            setLoadingTickets(false);
        }
    }, []);

    const loadStats = useCallback(async () => {
        setLoadingStats(true);
        try {
            const data = await fetchStats();
            setStats(data);
        } catch {
            console.error("Failed to load stats");
        } finally {
            setLoadingStats(false);
        }
    }, []);

    useEffect(() => {
        loadTickets();
        loadStats();
    }, [loadTickets, loadStats]);

    function handleTicketCreated() {
        loadTickets();
        loadStats();
    }

    function handleRefresh() {
        loadTickets();
        loadStats();
    }

    return (
        <>
            <Navbar onNavigate={setActiveSection} activeSection={activeSection} />

            {activeSection === "dashboard" && (
                <>
                    <Hero />
                    <Stats stats={stats} loading={loadingStats} />
                </>
            )}

            {activeSection === "tickets" && (
                <div className="section">
                    <div className="section__header">
                        <h2 className="section__title">Tickets</h2>
                        <p className="section__desc">
                            Create, filter, and manage support tickets.
                        </p>
                    </div>

                    <div className="app-grid">
                        <TicketForm onTicketCreated={handleTicketCreated} />
                        <div>
                            <TicketList
                                tickets={tickets}
                                loading={loadingTickets}
                                onRefresh={handleRefresh}
                            />
                        </div>
                    </div>
                </div>
            )}

            <Footer />
        </>
    );
}
