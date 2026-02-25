"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { m, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/Button/Button";
import { ShieldCheck } from "lucide-react";

export const HeroSection = () => {
    const { scrollYProgress } = useScroll();
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

    return (
        <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/gallery/ai-audit-hero.png"
                    alt="AI Audit Agent Hero"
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
                style={{ opacity, scale }}
                className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20"
            >
                <m.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 text-[var(--color-accent)] text-sm font-semibold mb-8"
                >
                    <ShieldCheck size={16} /> ISO 27001 Powered by AI
                </m.div>
                <m.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-6xl md:text-8xl font-bold tracking-tighter text-[var(--color-text)] mb-6 leading-[1.1]"
                >
                    AI-Powered <span className="text-[var(--color-accent)]">ISMS Audits</span>.
                </m.h1>
                <m.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-xl md:text-2xl text-[var(--color-secondary-surface)] font-medium max-w-3xl mx-auto"
                >
                    Revolutionizing the entire audit lifecycle with TurboAudit. Automate document review, evidence synthesis, and risk assessment with precision.
                </m.p>
                <m.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    className="mt-10 flex flex-wrap justify-center gap-4"
                >
                    <Link href="/schedule-demo">
                        <Button variant="primary-slide" size="lg" className="rounded-2xl h-14 px-8 text-lg shadow-xl shadow-[var(--color-accent)]/20">
                            Schedule Your Demo
                        </Button>
                    </Link>
                    <Link href="/contact">
                        <Button variant="outline" size="lg" className="rounded-2xl h-14 px-8 text-lg border-foreground/10 hover:bg-foreground/5">
                            Contact Sales
                        </Button>
                    </Link>
                </m.div>
            </m.div>
        </section>
    );
};
