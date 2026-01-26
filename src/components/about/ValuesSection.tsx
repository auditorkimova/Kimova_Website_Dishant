"use client";

import React from "react";
import { m } from "framer-motion";
import { Shield, Eye, Zap } from "lucide-react";

export const ValuesSection = () => {
    return (
        <section className="py-24 bg-[var(--color-secondary)]/5">
            <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-[var(--color-text)] mb-4">Our Core Values</h2>
                    <p className="text-[var(--color-secondary-surface)]">The principles that guide our algorithms and our team.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Value 1 */}
                    <m.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="bg-[var(--color-surface)] p-8 rounded-3xl shadow-sm border border-[var(--color-secondary)]/10"
                    >
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400">
                            <Shield className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-[var(--color-text)] mb-3">Uncompromising Security</h3>
                        <p className="text-[var(--color-secondary-surface)]">
                            We treat model weights and training data as critical assets. Our architecture is secure by design.
                        </p>
                    </m.div>

                    {/* Value 2 */}
                    <m.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="bg-[var(--color-surface)] p-8 rounded-3xl shadow-sm border border-[var(--color-secondary)]/10"
                    >
                        <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-6 text-purple-600 dark:text-purple-400">
                            <Eye className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-[var(--color-text)] mb-3">Radical Transparency</h3>
                        <p className="text-[var(--color-secondary-surface)]">
                            Black boxes have no place in critical decision-making. We illuminate the &quot;why&quot; behind every AI output.
                        </p>
                    </m.div>

                    {/* Value 3 */}
                    <m.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="bg-[var(--color-surface)] p-8 rounded-3xl shadow-sm border border-[var(--color-secondary)]/10"
                    >
                        <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center mb-6 text-emerald-600 dark:text-emerald-400">
                            <Zap className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-[var(--color-text)] mb-3">Velocity with Control</h3>
                        <p className="text-[var(--color-secondary-surface)]">
                            We enable teams to ship AI products faster by automating the compliance bottleneck.
                        </p>
                    </m.div>
                </div>
            </div>
        </section>
    );
};
