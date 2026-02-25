"use client";

import React from "react";
import { m } from "framer-motion";
import { UploadCloud, Cpu, BarChart2, CheckCircle2, MousePointer2 } from "lucide-react";

export const ProcessSection = () => {
    return (
        <section className="py-24 bg-foreground/[0.02]">
            <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-10 tracking-tight">From Upload to Optimization</h2>
                        <div className="space-y-8">
                            {[
                                { title: "Upload Policy", desc: "Securely upload your document (Word, PDF, Text) to the TurboAudit platform.", icon: UploadCloud },
                                { title: "AI Analysis", desc: "Our engine evaluates content, structure, and alignment against target standards.", icon: Cpu },
                                { title: "Review Insights", desc: "Access a detailed report with findings, control maps, and rephrasing suggestions.", icon: BarChart2 },
                                { title: "Refine & Improve", desc: "Apply actionable insights to update and optimize your policy effortlessly.", icon: CheckCircle2 }
                            ].map((step, idx) => (
                                <m.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex gap-6 group"
                                >
                                    <div className="w-12 h-12 rounded-full bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 flex items-center justify-center shrink-0 text-[var(--color-accent)] font-bold group-hover:bg-[var(--color-accent)] group-hover:text-white transition-all">
                                        {idx + 1}
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-[var(--color-text)] mb-2">{step.title}</h4>
                                        <p className="text-[var(--color-secondary-surface)]">{step.desc}</p>
                                    </div>
                                </m.div>
                            ))}
                        </div>
                    </div>
                    <div className="relative">
                        <div className="aspect-square bg-gradient-to-br from-[var(--color-accent)]/20 to-blue-600/20 rounded-[60px] blur-[80px] absolute inset-0 -z-10" />
                        <div className="bg-background/80 backdrop-blur-xl border border-foreground/10 rounded-[40px] p-8 shadow-2xl overflow-hidden relative">
                            {/* Mock Interface */}
                            <div className="flex items-center gap-2 mb-8 border-b border-foreground/5 pb-4">
                                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                                <div className="w-3 h-3 rounded-full bg-green-500/50" />
                                <div className="ml-4 text-xs text-foreground/40 font-mono">policy_eval_v2.ts</div>
                            </div>
                            <div className="space-y-4 font-mono text-sm">
                                <div className="text-green-500/80">&gt; Scanning document...</div>
                                <div className="text-[var(--color-text)]/60">Section 4.2 identified: &quot;Access Control&quot;</div>
                                <div className="text-yellow-500/80">! Warning: Ambiguous phrasing in sentence 3.</div>
                                <div className="text-blue-500/80">+ ISO 27001 Mapping: A.9.1.1, A.9.1.2</div>
                                <div className="mt-8 p-4 bg-foreground/5 rounded-xl border border-foreground/10">
                                    <span className="text-[var(--color-accent)] font-bold">Suggestion:</span> Replace &quot;as soon as possible&quot; with &quot;within 24 hours&quot; to meet compliance SLAs.
                                </div>
                            </div>
                            <m.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 3 }}
                                className="absolute bottom-10 right-10 bg-[var(--color-accent)] p-3 rounded-2xl shadow-xl shadow-[var(--color-accent)]/20"
                            >
                                <MousePointer2 size={24} className="text-white" />
                            </m.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
