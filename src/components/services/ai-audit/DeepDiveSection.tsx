"use client";

import React from "react";
import { m } from "framer-motion";
import { FileText, Zap, Search, CheckCircle2 } from "lucide-react";

export const DeepDiveSection = () => {
    return (
        <section className="py-24 bg-foreground/[0.02]">
            <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-6">An Intelligent Assistant for Every Phase</h2>
                <p className="text-xl text-[var(--color-secondary-surface)] max-w-3xl mx-auto">
                    TurboAudit automates the most labor-intensive parts of the audit lifecycle, delivering consistency and speed.
                </p>
            </div>

            <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
                {[
                    {
                        title: "Automate Document Review",
                        description: "TurboAudit's AI rapidly scans extensive documentation, interprets context, and pinpoints non-compliant areas against ISO 27001 controls.",
                        icon: FileText
                    },
                    {
                        title: "Synthesize Evidence",
                        description: "Transform scattered notes and interview transcripts into coherent evidence trails with automated synthesis and interview question generation.",
                        icon: Zap
                    },
                    {
                        title: "Pinpoint Gaps with Precision",
                        description: "Automatic cross-referencing of policies against hundreds of controls highlights discrepancies to help you prioritize corrective actions.",
                        icon: Search
                    },
                    {
                        title: "Ensure Objective Audits",
                        description: "Minimize human bias and ensure uniform evaluation. The AI provides reliable, repeatable assessments for every audit engagement.",
                        icon: CheckCircle2
                    }
                ].map((feature, idx) => (
                    <m.div
                        key={idx}
                        initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex items-start gap-6 p-8 rounded-3xl border border-foreground/5 hover:bg-foreground/[0.04] transition-colors group"
                    >
                        <div className="w-16 h-16 bg-[var(--color-accent)]/10 rounded-2xl flex items-center justify-center shrink-0 text-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:text-white transition-all duration-300">
                            <feature.icon size={30} />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-[var(--color-text)] mb-4">{feature.title}</h3>
                            <p className="text-lg text-[var(--color-secondary-surface)] leading-relaxed">{feature.description}</p>
                        </div>
                    </m.div>
                ))}
            </div>
        </section>
    );
};
