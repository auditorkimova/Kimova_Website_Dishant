"use client";

import React from "react";
import { m } from "framer-motion";
import { Target, Users, BarChart4, CheckCircle2 } from "lucide-react";

export const BeneficiariesSection = () => {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-6">Who Benefits?</h2>
                <p className="text-xl text-[var(--color-secondary-surface)]">Transforming ISMS audits for every stakeholder.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    {
                        category: "Enterprises",
                        items: [
                            "Accelerate internal audit cycles",
                            "Continuous compliance readiness",
                            "Actionable risk insights"
                        ],
                        icon: Target
                    },
                    {
                        category: "Individual Auditors",
                        items: [
                            "Dramatically reduced manual review",
                            "Emphasis on strategic analysis",
                            "Evidence-backed reporting"
                        ],
                        icon: Users
                    },
                    {
                        category: "Audit & Consulting Firms",
                        items: [
                            "Standardize audit quality",
                            "Increased engagement profitability",
                            "Tech-forward competitive edge"
                        ],
                        icon: BarChart4
                    }
                ].map((benefit, idx) => (
                    <m.div
                        key={idx}
                        whileHover={{ scale: 1.02 }}
                        className="bg-foreground/[0.03] border border-foreground/5 rounded-3xl p-10 flex flex-col"
                    >
                        <div className="w-12 h-12 bg-[var(--color-accent)]/10 rounded-xl flex items-center justify-center text-[var(--color-accent)] mb-6">
                            <benefit.icon size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-[var(--color-text)] mb-6">{benefit.category}</h3>
                        <ul className="space-y-4">
                            {benefit.items.map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-[var(--color-secondary-surface)]">
                                    <CheckCircle2 size={18} className="text-[var(--color-accent)] mt-1 shrink-0" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </m.div>
                ))}
            </div>
        </section>
    );
};
