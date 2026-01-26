"use client";

import React from "react";
import { m } from "framer-motion";
import { Search, Lightbulb, Layers, RefreshCw } from "lucide-react";

export const CapabilitiesSection = () => {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-6 tracking-tight">AI-Driven Policy Intelligence</h2>
                <p className="text-xl text-[var(--color-secondary-surface)] max-w-2xl mx-auto">
                    Our intelligent engine understands context and intent, not just keywords.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    {
                        title: "In-Depth Analysis",
                        desc: "Evaluates policies against best practices and specific compliance requirements with deep context awareness.",
                        icon: Search,
                        accent: "blue"
                    },
                    {
                        title: "Actionable Recommendations",
                        desc: "Receive specific, practical suggestions to strengthen effectiveness and address potential weaknesses.",
                        icon: Lightbulb,
                        accent: "yellow"
                    },
                    {
                        title: "Automated Mapping",
                        desc: "Instantly link policy statements to controls like ISO 27001, NIST CSF, and EU AI Act.",
                        icon: Layers,
                        accent: "purple"
                    },
                    {
                        title: "Clarity & Rephrasing",
                        desc: "Get suggestions to improve wording, remove ambiguity, and ensure perfect consistency.",
                        icon: RefreshCw,
                        accent: "green"
                    }
                ].map((cap, idx) => (
                    <m.div
                        key={idx}
                        whileHover={{ y: -5 }}
                        className="p-8 rounded-[32px] bg-foreground/[0.03] border border-foreground/5 transition-all group"
                    >
                        <div className="w-12 h-12 bg-foreground/5 rounded-2xl flex items-center justify-center text-[var(--color-text)] mb-8 group-hover:bg-[var(--color-accent)] group-hover:text-white transition-all">
                            <cap.icon size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-[var(--color-text)] mb-4">{cap.title}</h3>
                        <p className="text-[var(--color-secondary-surface)] leading-relaxed">
                            {cap.desc}
                        </p>
                    </m.div>
                ))}
            </div>
        </section>
    );
};
