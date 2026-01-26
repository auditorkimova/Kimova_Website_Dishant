"use client";

import React from "react";
import { ShieldCheck, Layers, Sparkles, BarChart2 } from "lucide-react";

export const BenefitsSection = () => {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-6 tracking-tight">Transforming the Policy Lifecycle</h2>
                <p className="text-xl text-[var(--color-secondary-surface)]">Empowering teams to ship quality policies faster.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                    { title: "Auditors", desc: "Accelerate reviews, verify control adequacy instantly.", icon: ShieldCheck },
                    { title: "Security Teams", desc: "Improve policy clarity, effectiveness, and enforceability.", icon: Layers },
                    { title: "Certification Seekers", desc: "Streamline development for ISMS (ISO 27001) and AIMS (ISO 42001).", icon: Sparkles },
                    { title: "Compliance Managers", desc: "Ensure perfect alignment with ISO, NIST, SOC 2, and GDPR.", icon: BarChart2 }
                ].map((benefit, idx) => (
                    <div key={idx} className="flex gap-6 p-8 rounded-3xl bg-foreground/[0.03] hover:bg-foreground/[0.05] transition-colors border border-foreground/5">
                        <div className="w-14 h-14 bg-[var(--color-accent)]/10 rounded-2xl flex items-center justify-center shrink-0 text-[var(--color-accent)]">
                            <benefit.icon size={28} />
                        </div>
                        <div>
                            <h4 className="text-2xl font-bold text-[var(--color-text)] mb-2">{benefit.title}</h4>
                            <p className="text-lg text-[var(--color-secondary-surface)] leading-relaxed">{benefit.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
