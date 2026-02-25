"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button/Button";

export const CTASection = () => {
    return (
        <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="relative rounded-3xl sm:rounded-[50px] overflow-hidden border border-foreground/10 p-6 sm:p-12 md:p-16 lg:p-24 text-center group">
                <div className="absolute inset-0 bg-background/50 backdrop-blur-3xl z-0" />
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[var(--color-accent)]/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-[var(--color-accent)]/10 transition-colors" />
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-600/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2" />

                <div className="relative z-10">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[var(--color-text)] mb-6 sm:mb-8 tracking-tighter leading-tight">
                        Stop Reviewing <br className="hidden sm:block" />Start <span className="text-[var(--color-accent)]">Optimizing.</span>
                    </h2>
                    <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[var(--color-secondary-surface)] max-w-3xl mx-auto mb-8 sm:mb-12 font-medium px-2">
                        Ready to witness the power of AI Policy Analysis? Join hundreds of organizations moving to automated governance.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-stretch sm:items-center">
                        <Link href="/schedule-demo" className="w-full sm:w-auto">
                            <Button size="lg" className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 rounded-2xl text-base sm:text-lg font-bold shadow-2xl shadow-[var(--color-accent)]/20" variant="primary-slide">
                                Book Personalized Demo
                            </Button>
                        </Link>
                        <Link href="/contact" className="w-full sm:w-auto">
                            <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 rounded-2xl text-base sm:text-lg font-semibold border-foreground/10 hover:bg-foreground/5 backdrop-blur-md">
                                Talk to an Expert
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};
