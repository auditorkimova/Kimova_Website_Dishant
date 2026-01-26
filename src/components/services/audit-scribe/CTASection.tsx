"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button/Button";

export const CTASection = () => {
    return (
        <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="relative rounded-3xl sm:rounded-[50px] overflow-hidden bg-[var(--color-surface)] border border-foreground/10 p-6 sm:p-12 md:p-16 lg:p-24 text-center">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[var(--color-accent)]/5 to-transparent pointer-events-none" />
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[var(--color-text)] mb-6 sm:mb-8 tracking-tighter leading-tight">
                    Ready to Reclaim <br className="hidden sm:block" />Your <span className="text-[var(--color-accent)]">Time?</span>
                </h2>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[var(--color-secondary-surface)] max-w-3xl mx-auto mb-8 sm:mb-12 font-medium px-2">
                    Join the future of audit reporting. Experience the power of AI-driven ISO 27001 and ISO 42001 report generation today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-stretch sm:items-center">
                    <Link href="/contact" className="w-full sm:w-auto">
                        <Button size="lg" variant="primary-slide" className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 rounded-2xl text-base sm:text-lg font-bold shadow-2xl shadow-[var(--color-accent)]/30">
                            Start Using Audit Scribe
                        </Button>
                    </Link>
                    <Link href="/contact" className="w-full sm:w-auto">
                        <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 rounded-2xl text-base sm:text-lg font-semibold border-foreground/10 backdrop-blur-md">
                            Talk to an Expert
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
};
