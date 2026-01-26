"use client";

import React from "react";
import { m } from "framer-motion";
import { UploadCloud, Cpu, FileCheck2 } from "lucide-react";

export const ProcessSection = () => {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-6 tracking-tight">How AI Report Generation Works</h2>
                <p className="text-xl text-[var(--color-secondary-surface)] max-w-2xl mx-auto">
                    Our streamlined AI pipeline takes your raw inputs and delivers a polished draft ready for your expert review.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {[
                    {
                        step: "01",
                        title: "Upload Inputs",
                        description: "Securely provide your raw audit materials: notes, interview transcripts, or summaries and evidence files.",
                        icon: UploadCloud
                    },
                    {
                        step: "02",
                        title: "AI Processing",
                        description: "TurboAudit's engine analyzes inputs, identifies key findings, and synthesizes information with evidence.",
                        icon: Cpu
                    },
                    {
                        step: "03",
                        title: "Review & Finalize",
                        description: "Review, refine, and customize the AI-generated draft before exporting your polished, final output.",
                        icon: FileCheck2
                    }
                ].map((step, idx) => (
                    <m.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.2 }}
                        className="relative group"
                    >
                        <div className="text-8xl font-black text-foreground/[0.03] absolute -top-10 -left-6 z-0 group-hover:text-[var(--color-accent)]/5 transition-colors">
                            {step.step}
                        </div>
                        <div className="relative z-10 p-8 rounded-[32px] bg-foreground/[0.02] border border-foreground/5 h-full group-hover:border-[var(--color-accent)]/20 transition-all">
                            <div className="w-14 h-14 bg-[var(--color-accent)]/10 rounded-2xl flex items-center justify-center text-[var(--color-accent)] mb-8 transition-transform group-hover:scale-110">
                                <step.icon size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-[var(--color-text)] mb-4">{step.title}</h3>
                            <p className="text-lg text-[var(--color-secondary-surface)] leading-relaxed">
                                {step.description}
                            </p>
                        </div>
                    </m.div>
                ))}
            </div>
        </section>
    );
};
