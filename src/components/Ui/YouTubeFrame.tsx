// src/components/Ui/YouTubeFrame.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";

interface YouTubeFrameProps {
    videoId: string;
    title?: string;
    className?: string;
}

export const YouTubeFrame: React.FC<YouTubeFrameProps> = ({
    videoId,
    title = "YouTube Video",
    className = ""
}) => {
    return (
        <div className={`relative group ${className}`}>
            {/* 1. Outer Glow/Border Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[var(--color-accent)] via-purple-500 to-[var(--color-accent)] rounded-3xl opacity-20 group-hover:opacity-40 blur-xl transition-opacity duration-500" />

            {/* 2. Glass Container */}
            <motion.div
                className="relative bg-[var(--color-surface)]/10 backdrop-blur-xl border border-[var(--color-secondary)]/10 rounded-3xl p-2 sm:p-4 overflow-hidden shadow-2xl"
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.4 }}
            >
                {/* 3. Decorative 'Holographic' Corners */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[var(--color-accent)]/30 rounded-tl-2xl pointer-events-none" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[var(--color-accent)]/30 rounded-tr-2xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[var(--color-accent)]/30 rounded-bl-2xl pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[var(--color-accent)]/30 rounded-br-2xl pointer-events-none" />

                {/* 4. Video Aspect Ratio Container */}
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black">
                    <iframe
                        src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
                        title={title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute top-0 left-0 w-full h-full object-cover"
                    />
                </div>
            </motion.div>
        </div>
    );
};
