"use client";

import React from "react";

export const DeepFeaturesSection = () => {
    return (
        <section className="py-24 bg-foreground/[0.02]">
            <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-6 tracking-tight">Intelligence at Every Stage</h2>
                <p className="text-xl text-[var(--color-secondary-surface)] max-w-3xl mx-auto">
                    Ask ISMS covers the entire ISO 27001 lifecycle, from initial gap assessment to final certification audit.
                </p>
            </div>

            <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
                {[
                    {
                        title: "Control Insights",
                        desc: "Understand what 'Annex A' controls actually mean for your business. Ask ISMS translates complex regulatory language into actionable tasks.",
                        details: ["Clause 4-10 Analysis", "Annex A Control Mapping", "Risk Assessment Guidance"]
                    },
                    {
                        title: "Implementation Strategy",
                        desc: "Get step-by-step roadmaps for deploying new security measures. Know exactly where to start and what documentation is mandatory.",
                        details: ["Step-by-step Roadmaps", "Mandatory Document Lists", "SoA Development"]
                    },
                    {
                        title: "Audit Preparation",
                        desc: "Prepare your team for Stage 1 and Stage 2 audits. Understand common pitfalls and how to demonstrate compliance effectively.",
                        details: ["Internal Audit Prep", "NC Resolution Help", "Mock Interview Q&A"]
                    },
                    {
                        title: "Continuous Governance",
                        desc: "Keep your ISMS alive. Get advice on management reviews, continuous improvement, and evolving security landscape updates.",
                        details: ["Management Review Advice", "KPI & Metric Design", "Version Migration (2013 to 2022)"]
                    }
                ].map((feature, idx) => (
                    <div key={idx} className="flex gap-8 group">
                        <div className="w-1.5 h-auto bg-foreground/5 rounded-full overflow-hidden shrink-0">
                            <div className="w-full h-0 bg-[var(--color-accent)] group-hover:h-full transition-all duration-500" />
                        </div>
                        <div>
                            <h4 className="text-2xl font-bold text-[var(--color-text)] mb-4">{feature.title}</h4>
                            <p className="text-[var(--color-secondary-surface)] mb-6 text-lg leading-relaxed">{feature.desc}</p>
                            <div className="flex flex-wrap gap-x-6 gap-y-2">
                                {feature.details.map((d, i) => (
                                    <div key={i} className="flex items-center gap-2 text-sm font-semibold text-[var(--color-text)]/60">
                                        <div className="w-1 h-1 rounded-full bg-[var(--color-accent)]" />
                                        {d}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
