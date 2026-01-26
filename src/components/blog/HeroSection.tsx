"use client";

import React from "react";
import Image from "next/image";
import { m, useScroll, useTransform } from "framer-motion";
import { Search } from "lucide-react";

interface HeroSectionProps {
    searchQuery: string;
    setSearchQuery: (val: string) => void;
    selectedCategory: string;
    setSelectedCategory: (val: string) => void;
    categories: string[];
}

export const HeroSection = ({
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    categories
}: HeroSectionProps) => {
    const { scrollYProgress } = useScroll();
    const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const scaleHero = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/gallery/image1.jpg"
                    alt="Blog Insights"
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
            </div>

            <m.div
                style={{ opacity: opacityHero, scale: scaleHero }}
                className="relative z-10 text-center px-4 max-w-7xl mx-auto"
            >
                <m.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-6xl md:text-8xl font-bold tracking-tighter text-[var(--color-text)] mb-6"
                >
                    Insights & <span className="text-[var(--color-accent)]">Updates</span>
                </m.h1>
                <m.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-xl md:text-2xl text-[var(--color-secondary-surface)] font-medium max-w-2xl mx-auto mb-12"
                >
                    The latest news, deep dives, and tutorials from the Kimova AI team.
                </m.p>

                {/* Search Bar */}
                <m.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="relative max-w-xl mx-auto mb-16"
                >
                    <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                        <Search className="w-5 h-5 text-[var(--color-secondary-surface)]" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search articles..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-14 pr-8 py-5 rounded-full bg-[var(--color-surface)]/80 backdrop-blur-md border border-[var(--color-secondary)]/20 text-[var(--color-text)] placeholder:text-[var(--color-secondary-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/50 focus:border-transparent shadow-2xl transition-all"
                    />
                </m.div>

                {/* Filter Bar */}
                <m.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-wrap justify-center gap-2 md:gap-4"
                >
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300 border ${selectedCategory === category
                                ? "bg-[var(--color-accent)] text-white border-[var(--color-accent)] shadow-lg shadow-[var(--color-accent)]/20"
                                : "bg-foreground/5 text-[var(--color-secondary-surface)] border-foreground/10 hover:border-[var(--color-accent)]/30 hover:text-[var(--color-text)]"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </m.div>
            </m.div>
        </section>
    );
};
