"use client";

import React from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { Button } from "@/components/ui/Button/Button";
import { Sparkles } from "lucide-react";

export const CTASection = () => {
    return (
        <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
            <div className="relative rounded-3xl sm:rounded-[50px] overflow-hidden border border-foreground/10 p-6 sm:p-12 md:p-16 lg:p-24 group">
                <div className="absolute inset-0 bg-background/50 backdrop-blur-3xl z-0" />
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[var(--color-accent)]/5 blur-[120px] rounded-full -z-10 group-hover:bg-[var(--color-accent)]/10 transition-colors duration-1000" />

                <div className="relative z-10">
                    <m.div
                        whileInView={{ scale: [1, 1.05, 1] }}
                        transition={{ repeat: Infinity, duration: 4 }}
                        className="w-16 h-16 sm:w-20 sm:h-20 bg-[var(--color-accent)] rounded-2xl sm:rounded-3xl mx-auto flex items-center justify-center text-white shadow-2xl shadow-[var(--color-accent)]/40 mb-8 sm:mb-10"
                    >
                        <Sparkles size={32} className="sm:w-10 sm:h-10" />
                    </m.div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[var(--color-text)] mb-6 sm:mb-8 tracking-tighter leading-tight">
                        Stop Searching.<br />Start <span className="text-[var(--color-accent)]">Asking.</span>
                    </h2>
                    <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[var(--color-secondary-surface)] max-w-2xl mx-auto mb-8 sm:mb-12 font-medium px-2">
                        Experience the power of a world-class compliance expert across every framework and standard, at your fingertips, 24/7.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-stretch sm:items-center">
                        <Link href="/contact" className="w-full sm:w-auto">
                            <Button size="lg" className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 rounded-2xl text-base sm:text-lg font-bold shadow-2xl shadow-[var(--color-accent)]/20" variant="primary-slide">
                                Start Free Chat
                            </Button>
                        </Link>
                        <Link href="/schedule-demo" className="w-full sm:w-auto">
                            <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 rounded-2xl text-base sm:text-lg font-semibold border-foreground/10 hover:bg-foreground/5 backdrop-blur-md">
                                Book Enterprise Demo
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};
