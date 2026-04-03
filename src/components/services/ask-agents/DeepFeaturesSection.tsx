"use client";

import React from "react";

export const DeepFeaturesSection = () => {
    return (
        <section className="py-24 bg-foreground/[0.02]">
            <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-6 tracking-tight">Your Ultimate Compliance Guru</h2>
                <p className="text-xl text-[var(--color-secondary-surface)] max-w-3xl mx-auto">
                    Ask Agents master every framework and cross-reference standards so auditors don&apos;t have to. Designed to provide professional support at every stage of your compliance journey.
                </p>
            </div>

            <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
                {[
                    {
                        title: "Control Insights",
                        desc: "Get in-depth knowledge of every control across any framework. Ask Agents translate complex regulatory language into clear, actionable tasks tailored to your business context.",
                        details: ["Framework Control Analysis", "Cross-Standard Mapping", "Risk Assessment Guidance"]
                    },
                    {
                        title: "Implementation Strategy",
                        desc: "Get step-by-step roadmaps for deploying security and compliance measures. Know exactly where to start and what documentation is required at every stage.",
                        details: ["Step-by-step Roadmaps", "Mandatory Document Lists", "Gap Remediation Planning"]
                    },
                    {
                        title: "Audit Preparation",
                        desc: "Prepare your team for any certification or surveillance audit. Understand common pitfalls across frameworks and learn how to demonstrate compliance effectively.",
                        details: ["Internal Audit Prep", "Non-Conformance Resolution", "Mock Interview Q&A"]
                    },
                    {
                        title: "Continuous Governance",
                        desc: "Keep your compliance program active and evolving. Get expert advice on management reviews, continuous improvement cycles, and the latest regulatory landscape updates.",
                        details: ["Management Review Advice", "KPI & Metric Design", "Regulatory Update Tracking"]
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
