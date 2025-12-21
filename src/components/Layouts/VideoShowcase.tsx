// src/components/Layouts/VideoShowcase.tsx
"use client";

import React from "react";
import { YouTubeFrame } from "../ui/YouTubeFrame";
import { motion } from "framer-motion";
import { PlayCircle } from "lucide-react";
import { company, youtube } from "@/config/env";

export const VideoShowcase: React.FC = () => {
    return (
        <section className="relative py-24 sm:py-32 overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[var(--color-accent)]/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">

                {/* Header Text */}
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)] text-sm font-medium mb-4"
                    >
                        <PlayCircle className="w-4 h-4" />
                        <span>Platform Demo</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--color-text)] mb-6"
                    >
                        See {company.name.split(' ')[0]} <span className="text-[var(--color-accent)]">In Action</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg text-[var(--color-secondary-surface)] max-w-2xl mx-auto"
                    >
                        Watch how our intelligent agents audit, secure, and optimize your AI infrastructure in real-time.
                    </motion.p>
                </div>

                {/* Video Frame */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 40 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-5xl mx-auto"
                >
                    {/* Using video ID from environment configuration */}
                    <YouTubeFrame videoId={youtube.introVideoId} title={`${company.name} Platform Demo`} />
                </motion.div>
            </div>
        </section>
    );
};
