"use client";

import React from "react";
import { m } from "framer-motion";
import { Clock, ShieldCheck, FileCheck2, Zap, Layers, Sparkles } from "lucide-react";

export const BenefitsSection = () => {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-6 tracking-tight">Elevate Your Reporting Standards</h2>
                <p className="text-xl text-[var(--color-secondary-surface)]">Why top auditing teams choose Audit Scribe.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                    {
                        title: "Drastic Time Savings",
                        desc: "Reduce report drafting time by up to 75% with automated note conversion.",
                        icon: Clock
                    },
                    {
                        title: "Improved Consistency",
                        desc: "Ensure a standardized professional tone across all reports, regardless of the individual auditor.",
                        icon: ShieldCheck
                    },
                    {
                        title: "Enhanced Accuracy",
                        desc: "Minimize human error in transcription and evidence mapping with AI precision.",
                        icon: FileCheck2
                    },
                    {
                        title: "Strategic Focus",
                        desc: "Free up your experts to focus on strategic analysis and high-value client advisory.",
                        icon: Zap
                    },
                    {
                        title: "Unified Workflow",
                        desc: "Manage notes, transcripts, and evidence in a single, secure collaborative environment.",
                        icon: Layers
                    },
                    {
                        title: "Customizable Output",
                        desc: "Tailor AI-generated content to meet specific audit requirements and nuances.",
                        icon: Sparkles
                    }
                ].map((benefit, idx) => (
                    <m.div
                        key={idx}
                        className="p-8 rounded-[32px] bg-foreground/[0.02] border border-foreground/5 hover:bg-foreground/[0.04] transition-all"
                    >
                        <div className="w-12 h-12 bg-[var(--color-accent)]/10 rounded-xl flex items-center justify-center text-[var(--color-accent)] mb-6">
                            <benefit.icon size={22} />
                        </div>
                        <h4 className="text-2xl font-bold text-[var(--color-text)] mb-4">{benefit.title}</h4>
                        <p className="text-[var(--color-secondary-surface)] text-lg leading-relaxed">{benefit.desc}</p>
                    </m.div>
                ))}
            </div>
        </section>
    );
};
