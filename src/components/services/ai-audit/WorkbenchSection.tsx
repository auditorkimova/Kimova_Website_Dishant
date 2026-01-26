"use client";

import React from "react";
import { m } from "framer-motion";
import { Zap, ArrowRight, BarChart4, ClipboardList, Target } from "lucide-react";

export const WorkbenchSection = () => {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-6">Unified Audit Workbench</h2>
                <p className="text-xl text-[var(--color-secondary-surface)] max-w-2xl mx-auto">
                    Manage the entire audit lifecycle from planning and evidence management to real-time task tracking.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <m.div
                    whileHover={{ y: -10 }}
                    className="md:col-span-2 bg-foreground/[0.03] border border-foreground/5 rounded-3xl p-10 flex flex-col justify-between overflow-hidden relative group"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-accent)]/5 blur-[80px] rounded-full group-hover:bg-[var(--color-accent)]/10 transition-colors" />
                    <div>
                        <div className="w-14 h-14 bg-[var(--color-accent)]/10 rounded-2xl flex items-center justify-center text-[var(--color-accent)] mb-8">
                            <Zap size={28} />
                        </div>
                        <h3 className="text-3xl font-bold text-[var(--color-text)] mb-4">AI-Powered Analysis</h3>
                        <p className="text-lg text-[var(--color-secondary-surface)] leading-relaxed max-w-md">
                            Automate tedious document review and evidence mapping to instantly identify compliance gaps against ISO 27001 controls.
                        </p>
                    </div>
                    <div className="mt-12 flex items-center gap-2 text-[var(--color-accent)] font-semibold">
                        Learn about TurboAudit <ArrowRight size={18} />
                    </div>
                </m.div>

                <m.div
                    whileHover={{ y: -10 }}
                    className="bg-[var(--color-accent)] rounded-3xl p-10 flex flex-col justify-between text-white shadow-2xl shadow-[var(--color-accent)]/20"
                >
                    <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-8">
                        <BarChart4 size={28} />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold mb-4">Actionable Reporting</h3>
                        <p className="text-white/80 leading-relaxed">
                            Generate comprehensive reports with clear findings to accelerate remediation and board-ready insights.
                        </p>
                    </div>
                </m.div>

                <m.div
                    whileHover={{ y: -10 }}
                    className="bg-foreground/[0.03] border border-foreground/5 rounded-3xl p-10 flex flex-col group relative overflow-hidden"
                >
                    <div className="w-14 h-14 bg-foreground/5 rounded-2xl flex items-center justify-center text-[var(--color-text)] mb-8">
                        <ClipboardList size={28} />
                    </div>
                    <h3 className="text-2xl font-bold text-[var(--color-text)] mb-4">Lifecycle Management</h3>
                    <p className="text-[var(--color-secondary-surface)] leading-relaxed">
                        From planning to final task tracking, keep everything in sync in a single collaborative interface.
                    </p>
                </m.div>

                <m.div
                    whileHover={{ y: -10 }}
                    className="md:col-span-2 bg-foreground/[0.03] border border-foreground/5 rounded-3xl p-10 flex flex-col md:flex-row gap-10 items-center overflow-hidden"
                >
                    <div className="flex-1">
                        <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 mb-8">
                            <Target size={28} />
                        </div>
                        <h3 className="text-2xl font-bold text-[var(--color-text)] mb-4">Audit Smarter, Not Harder</h3>
                        <p className="text-[var(--color-secondary-surface)] leading-relaxed">
                            Our Intelligent Assistant handles the heavy lifting, freeing your team to focus on strategic analysis and high-value insights.
                        </p>
                    </div>
                    <div className="flex-1 w-full bg-foreground/5 rounded-2xl p-6 border border-foreground/10 aspect-video flex items-center justify-center">
                        <div className="text-center">
                            <div className="mb-2 text-4xl font-bold text-[var(--color-text)]">~85%</div>
                            <div className="text-sm text-[var(--color-secondary-surface)] uppercase tracking-wider font-semibold">Faster Document Review</div>
                        </div>
                    </div>
                </m.div>
            </div>
        </section>
    );
};
