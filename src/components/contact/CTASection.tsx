"use client";

import React from "react";
import Link from "next/link";
import { m } from "framer-motion";

export const CTASection = () => {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="rounded-[40px] overflow-hidden bg-[var(--color-secondary)]/5 border border-foreground/5 p-12 md:p-20 text-center relative">
                {/* Subtle Background Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[var(--color-accent)]/5 blur-[120px] rounded-full pointer-events-none" />

                <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-8 tracking-tight">
                    Ready to secure your <br /><span className="text-[var(--color-accent)]">AI future?</span>
                </h2>
                <p className="text-xl text-[var(--color-secondary-surface)] max-w-2xl mx-auto mb-10">
                    Join hundreds of enterprises that trust Kimova AI for their compliance and auditing needs.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/schedule-demo">
                        <m.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-10 py-5 bg-[var(--color-accent)] text-white font-bold rounded-2xl shadow-xl shadow-[var(--color-accent)]/20 hover:brightness-110 transition-all"
                        >
                            Schedule a Demo
                        </m.button>
                    </Link>
                    <Link href="/contact">
                        <m.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-10 py-5 bg-foreground/[0.05] text-[var(--color-text)] font-semibold border border-foreground/10 rounded-2xl hover:bg-foreground/[0.08] transition-all"
                        >
                            View Documentation
                        </m.button>
                    </Link>
                </div>
            </div>
        </section>
    );
};
