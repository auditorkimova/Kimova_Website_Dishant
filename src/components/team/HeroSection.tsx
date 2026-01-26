"use client";

import React from "react";
import Image from "next/image";
import { m, useScroll, useTransform } from "framer-motion";
import { Sparkles } from "lucide-react";

export const HeroSection = () => {
    const { scrollYProgress } = useScroll();
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

    return (
        <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
            {/* Futuristic Backdrop */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/gallery/image3.jpg"
                    alt="Team Kimova AI"
                    fill
                    className="object-cover opacity-60 dark:opacity-40"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-surface)]/20 via-[var(--color-surface)]/60 to-[var(--color-surface)]"></div>

                {/* Futuristic Backdrop Elements - Unified Style */}
                <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-[var(--color-accent)]/10 blur-[150px] rounded-full animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[150px] rounded-full" />

                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-text)_0.03,transparent_1px),linear-gradient(to_bottom,var(--color-text)_0.03,transparent_1px)] bg-[size:40px_40px] opacity-[0.2] dark:opacity-100" />

                {/* Animated Light Beams */}
                <m.div
                    animate={{ x: [-500, 500], opacity: [0, 0.5, 0] }}
                    transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                    className="absolute top-1/4 left-1/2 w-[1px] h-[500px] bg-gradient-to-b from-transparent via-[var(--color-accent)] to-transparent blur-[8px]"
                />
            </div>

            <m.div
                style={{ opacity, scale }}
                className="relative z-10 text-center px-4 max-w-5xl mx-auto"
            >
                <m.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground/5 border border-foreground/10 text-[var(--color-text)]/80 text-sm font-semibold mb-10 backdrop-blur-md"
                >
                    <Sparkles size={16} className="text-[var(--color-accent)]" /> 2025 Visionaries
                </m.div>
                <m.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-7xl md:text-9xl font-bold tracking-tighter text-[var(--color-text)] mb-8 leading-[1]"
                >
                    The Minds <br />Behind <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent)] to-blue-400">Kimova</span>.
                </m.h1>
                <m.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl md:text-2xl text-[var(--color-secondary-surface)] max-w-2xl mx-auto font-medium"
                >
                    A perfect fusion of academic excellence in Artificial Intelligence and deep-rooted domain expertise in global auditing and compliance.
                </m.p>
            </m.div>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-20">
                <div className="w-[1px] h-16 bg-gradient-to-b from-[var(--color-text)] to-transparent" />
            </div>
        </section>
    );
};
