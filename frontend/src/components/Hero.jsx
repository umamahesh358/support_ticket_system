import React from "react";

const ECHO_WORD = "SUPPORT";

export default function Hero() {
    return (
        <section className="hero">
            <div className="hero__echo-stack">
                {/* Background echo layers */}
                <span className="hero__echo hero__echo--4">{ECHO_WORD}</span>
                <span className="hero__echo hero__echo--3">{ECHO_WORD}</span>
                <span className="hero__echo hero__echo--2">{ECHO_WORD}</span>
                <span className="hero__echo hero__echo--1">{ECHO_WORD}</span>
                {/* Foreground */}
                <h1 className="hero__title">{ECHO_WORD}</h1>
            </div>
            <p className="hero__subtitle">
                AI-powered ticket management. Classify, prioritize, and resolve — all in
                one place. Built for teams that move fast.
            </p>
            <div className="hero__divider" />
        </section>
    );
}
