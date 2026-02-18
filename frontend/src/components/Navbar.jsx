import React from "react";

export default function Navbar({ onNavigate, activeSection }) {
    return (
        <nav className="navbar">
            <div className="navbar__brand">Support Desk</div>
            <ul className="navbar__links">
                <li
                    className="navbar__link"
                    style={activeSection === "dashboard" ? { color: "#111" } : {}}
                    onClick={() => onNavigate("dashboard")}
                >
                    Dashboard
                </li>
                <li
                    className="navbar__link"
                    style={activeSection === "tickets" ? { color: "#111" } : {}}
                    onClick={() => onNavigate("tickets")}
                >
                    Tickets
                </li>
            </ul>
            <button className="navbar__cta" onClick={() => onNavigate("tickets")}>
                New Ticket
            </button>
        </nav>
    );
}
