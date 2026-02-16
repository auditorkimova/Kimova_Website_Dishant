// src/components/Layouts/VideoShowcase.tsx
"use client";

import React, { useRef, useState, useEffect } from "react";
import { YouTubeFrame } from "../ui/YouTubeFrame";
import { m, useMotionValue, useSpring } from "framer-motion";
import { PlayCircle } from "lucide-react";
import { company, youtube } from "@/config/env";

export const VideoShowcase: React.FC = () => {
    // Custom Cursor Logic
    const [isHovering, setIsHovering] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
    };

    return (
        <section
            className="relative py-10 sm:py-20 overflow-hidden"
        >
            {/* Background Ambience - Reduced opacity for subtle blend */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[800px] bg-[var(--color-accent)]/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">

                {/* Header Text - More compact */}
                <div className="text-center mb-10 sm:mb-14">
                    <m.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center justify-center space-x-2 px-3 py-1 rounded-full bg-[var(--color-accent)]/5 text-[var(--color-accent)] text-xs font-medium tracking-wide mb-3 border border-[var(--color-accent)]/10"
                    >
                        <span>Platform Demo</span>
                    </m.div>

                    <m.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--color-text)] mb-4"
                    >
                        See <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent)] to-violet-500">TurboAudit</span> In Action
                    </m.h2>

                    <m.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg text-[var(--color-secondary-surface)] max-w-2xl mx-auto leading-relaxed"
                    >
                        Experience the power of the most advanced agentic AI workbench.
                    </m.p>
                </div>

                {/* Video Frame */}
                <m.div
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                    onMouseMove={handleMouseMove}
                    onClick={() => setIsPlaying(true)}
                    initial={{ opacity: 0, scale: 0.98, y: 20 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative max-w-6xl mx-auto rounded-xl overflow-hidden shadow-2xl shadow-accent-main/10 border border-white/5 bg-black/50 cursor-none"
                    // Add a slight hover scale effect for the container itself optionally
                    whileHover={{ scale: 1.01 }}
                >
                    {/* Custom Cursor Tooltip - absolute inside the container */}
                    <m.div
                        style={{
                            x: springX,
                            y: springY,
                            translateX: "-50%",
                            translateY: "-150%", // Offset to be above cursor
                        }}
                        className="absolute top-0 left-0 z-50 pointer-events-none hidden md:flex items-center gap-2 bg-accent-main/90 text-background px-4 py-2 rounded-full backdrop-blur-md shadow-lg border border-accent-main/20"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{
                            opacity: isHovering && !isPlaying ? 1 : 0,
                            scale: isHovering && !isPlaying ? 1 : 0.8
                        }}
                        transition={{ duration: 0.2 }}
                    >
                        <PlayCircle className="w-4 h-4 fill-current" />
                        <span className="text-sm font-bold whitespace-nowrap">Play Intro</span>
                    </m.div>

                    {/* Using video ID from environment configuration */}
                    <YouTubeFrame videoId={youtube.introVideoId} title={`${company.name} Platform Demo`} />
                </m.div>
            </div>
        </section>
    );
};
