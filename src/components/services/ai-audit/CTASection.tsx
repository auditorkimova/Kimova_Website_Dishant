"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button/Button";

export const CTASection = () => {
    return (
        <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="relative rounded-3xl sm:rounded-[40px] overflow-hidden bg-gradient-to-br from-[var(--color-accent)]/10 to-blue-600/10 border border-foreground/5 p-6 sm:p-12 md:p-16 lg:p-24 text-center">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[var(--color-accent)]/5 blur-[120px] rounded-full pointer-events-none" />
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[var(--color-text)] mb-6 sm:mb-8 tracking-tighter leading-tight">
                    Ready to Transform Your <br className="hidden sm:block" /><span className="text-[var(--color-accent)]">ISMS Audits?</span>
                </h2>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[var(--color-secondary-surface)] max-w-3xl mx-auto mb-8 sm:mb-12 font-medium px-2">
                    Experience the power and efficiency of AI-driven ISO 27001 compliance. Schedule a personalized demo of TurboAudit today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-stretch sm:items-center">
                    <Link href="/schedule-demo" className="w-full sm:w-auto">
                        <Button size="lg" variant="primary-slide" className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 rounded-2xl text-base sm:text-lg font-bold shadow-2xl shadow-[var(--color-accent)]/30">
                            Book Personalized Demo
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
