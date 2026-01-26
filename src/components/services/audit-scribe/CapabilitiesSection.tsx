"use client";

import React from "react";
import { m } from "framer-motion";
import { FileEdit, Zap, History, Layers, ArrowRight } from "lucide-react";

export const CapabilitiesSection = () => {
    return (
        <section className="py-24 bg-foreground/[0.01]">
            <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                    <m.div
                        whileHover={{ y: -5 }}
                        className="lg:col-span-8 bg-foreground/[0.03] border border-foreground/5 rounded-[40px] p-10 md:p-16 flex flex-col md:flex-row gap-10 items-center overflow-hidden group"
                    >
                        <div className="flex-1">
                            <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 mb-8">
                                <FileEdit size={32} />
                            </div>
                            <h3 className="text-3xl md:text-4xl font-bold text-[var(--color-text)] mb-6 tracking-tight">Transform Raw Notes into Reports</h3>
                            <p className="text-xl text-[var(--color-secondary-surface)] leading-relaxed">
                                Automatically process unstructured notes and transcripts. Audit Scribe identifies key findings and organizes them into structured, audit-ready sections for ISO 27001 & ISO 42001.
                            </p>
                        </div>
                        <div className="flex-1 w-full flex flex-col gap-4">
                            <div className="p-4 bg-background/50 rounded-xl border border-white/5 text-sm blur-[1px] group-hover:blur-0 transition-all">
                                # Interview Note: User access reviews are performed quarterly...
                            </div>
                            <div className="p-4 bg-[var(--color-accent)]/10 rounded-xl border border-[var(--color-accent)]/20 text-sm font-medium text-[var(--color-accent)] translate-x-4">
                                Generated Finding: Access Control (A.9.2.4) - Compliance Verified.
                            </div>
                        </div>
                    </m.div>

                    <m.div
                        whileHover={{ y: -5 }}
                        className="lg:col-span-4 bg-[var(--color-accent)] rounded-[40px] p-10 flex flex-col justify-between text-white shadow-2xl shadow-[var(--color-accent)]/20"
                    >
                        <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-8">
                            <Zap size={28} />
                        </div>
                        <div>
                            <h3 className="text-2xl md:text-3xl font-bold mb-4">Synthesize & Link Evidence</h3>
                            <p className="text-lg text-white/80 leading-relaxed">
                                Intelligently cross-reference findings with supporting documents to create a cohesive, evidence-backed audit trail.
                            </p>
                        </div>
                    </m.div>

                    <m.div
                        whileHover={{ y: -5 }}
                        className="lg:col-span-4 bg-foreground/[0.03] border border-foreground/5 rounded-[40px] p-10 flex flex-col"
                    >
                        <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-500 mb-8">
                            <History size={28} />
                        </div>
                        <h3 className="text-2xl font-bold text-[var(--color-text)] mb-4">Manage Findings</h3>
                        <p className="text-lg text-[var(--color-secondary-surface)] leading-relaxed">
                            Assign corrective actions, set deadlines, and monitor remediation progress directly within the platform.
                        </p>
                    </m.div>

                    <m.div
                        whileHover={{ y: -5 }}
                        className="lg:col-span-8 bg-foreground/[0.03] border border-foreground/5 rounded-[40px] p-10 md:p-16 flex flex-col justify-between overflow-hidden relative group"
                    >
                        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-[var(--color-accent)]/10 blur-[100px] rounded-full" />
                        <div>
                            <div className="w-16 h-16 bg-[var(--color-accent)]/10 rounded-2xl flex items-center justify-center text-[var(--color-accent)] mb-8">
                                <Layers size={32} />
                            </div>
                            <h3 className="text-3xl md:text-4xl font-bold text-[var(--color-text)] mb-6 tracking-tight">Tailored Professional Reports</h3>
                            <p className="text-xl text-[var(--color-secondary-surface)] leading-relaxed max-w-2xl">
                                Instantly export polished reports while maintaining full control. Customize every section to reflect professional judgment and specific audit nuances.
                            </p>
                        </div>
                        <div className="mt-10 flex items-center gap-4 text-[var(--color-accent)] font-bold text-lg">
                            Explore Report Templates <ArrowRight size={20} />
                        </div>
                    </m.div>

                </div>
            </div>
        </section>
    );
};
