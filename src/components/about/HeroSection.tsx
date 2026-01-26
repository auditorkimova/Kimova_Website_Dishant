"use client";

import React from "react";
import Image from "next/image";
import { m, useScroll, useTransform } from "framer-motion";

export const HeroSection = () => {
    const { scrollYProgress } = useScroll();
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/gallery/image2.jpg"
                    alt="About Kimova AI"
                    fill
                    className="object-cover opacity-60 dark:opacity-40"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-surface)]/10 via-[var(--color-surface)]/50 to-[var(--color-surface)]"></div>

                {/* Futuristic Backdrop Elements - Unified Style */}
                <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-[var(--color-accent)]/10 blur-[150px] rounded-full animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[150px] rounded-full" />

                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-text)_0.03,transparent_1px),linear-gradient(to_bottom,var(--color-text)_0.03,transparent_1px)] bg-[size:40px_40px] opacity-[0.2] dark:opacity-100" />
            </div>

            <m.div
                style={{ opacity, scale }}
                className="relative z-10 text-center px-4 max-w-5xl mx-auto"
            >
                <m.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-6xl md:text-8xl font-bold tracking-tighter text-[var(--color-text)] mb-6"
                >
                    Building the <br />
                    <span className="text-[var(--color-accent)]">Trust Layer</span> for AI.
                </m.h1>
                <m.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-xl md:text-2xl text-[var(--color-secondary-surface)] font-medium max-w-2xl mx-auto"
                >
                    We ensure that as Artificial Intelligence advances, it remains safe, compliant, and beneficial for humanity.
                </m.p>
            </m.div>
        </section>
    );
};
