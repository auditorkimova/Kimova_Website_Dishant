"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button/Button";
import { CalendarClock, ArrowRight } from "lucide-react";
import { m, useScroll, useTransform, useSpring } from "framer-motion";
import { demo_meeting } from "@/config/env";
import { useTheme } from "../providers/ThemeContext";
import { ParallaxWrapper } from "@/components/ui/ParallaxWrapper";
import { TextSmokeEffect } from "@/components/ui/TextSmokeEffect";

export const HeroSectionNew: React.FC = () => {
    const { mode } = useTheme();
    const containerRef = useRef<HTMLElement>(null);

    return (
        <section
            ref={containerRef}
            className="relative min-h-[140vh] flex flex-col items-center justify-start overflow-hidden pt-32 lg:pt-48"
        >
            {/* Main Content Wrapper - Moves slightly faster than background for depth */}
            <ParallaxWrapper depth={0.4} className="z-10 container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">

                {/* Badge */}
                <m.div
                    className="mb-8 flex items-center gap-2 py-2 px-4 rounded-full border border-accent-main/20 bg-accent-main/5 backdrop-blur-md"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <div className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-main opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-main"></span>
                    </div>
                    <span className="text-xs font-bold tracking-[0.2em] text-accent-main uppercase">
                        Agentic AI Workbench
                    </span>
                </m.div>

                {/* Hero Typography */}
                <div className="relative z-20 mb-8">
                    <TextSmokeEffect
                        text="TurboAudit"
                        className="text-6xl sm:text-8xl lg:text-9xl font-black tracking-tighter justify-center leading-none mb-2"
                    />
                    <m.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-row items-center justify-center gap-4 mt-2"
                    >
                        <span className="text-2xl sm:text-4xl lg:text-5xl font-light text-foreground/60">by</span>
                        <Image
                            src={mode === "dark" ? "/images/logo_main_dark_.png" : "/images/logo_main_.png"}
                            alt="Kimova AI Logo"
                            width={200}
                            height={50}
                            className="h-8 sm:h-12 lg:h-14 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity"
                        />
                    </m.div>
                </div>

                {/* Description */}
                <ParallaxWrapper depth={0.2} className="max-w-3xl mx-auto mb-12">
                    <p className="text-lg sm:text-xl md:text-2xl text-secondary-surface/80 leading-relaxed font-medium">
                        The <span className="text-accent-main font-semibold">Agentic AI Workbench</span> for Auditors and Consultancies.
                        <br className="hidden sm:block" />
                        <span className="text-foreground/60 text-base mt-2 block">
                            One stop solution for all auditors.
                        </span>
                    </p>
                </ParallaxWrapper>

                {/* CTAs */}
                <m.div
                    className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <Link href="/contact" className="w-full sm:w-auto">
                        <Button
                            variant="primary-slide"
                            size="lg"
                            className="h-14 px-8 text-lg rounded-full shadow-[0_0_40px_-10px_rgba(var(--color-accent-rgb),0.5)] hover:shadow-[0_0_60px_-10px_rgba(var(--color-accent-rgb),0.6)] transition-all duration-300 w-full sm:w-auto font-bold border border-accent-main/20"
                        >
                            Start Free Audit
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </Link>

                    <Link
                        href={demo_meeting.link}
                        target="_blank"
                        className="group flex items-center justify-center gap-3 px-8 h-14 rounded-full border border-foreground/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-foreground/20 transition-all duration-300 w-full sm:w-auto"
                    >
                        <CalendarClock className="w-5 h-5 text-accent-main group-hover:scale-110 transition-transform" />
                        <span className="font-semibold tracking-tight text-foreground/90">Schedule Demo</span>
                    </Link>
                </m.div>

            </ParallaxWrapper>

            {/* Scroll Indicator */}
            <m.div
                className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-foreground to-transparent" />
                <span className="text-[10px] tracking-widest uppercase text-foreground/50">Scroll</span>
            </m.div>

        </section>
    );
};
