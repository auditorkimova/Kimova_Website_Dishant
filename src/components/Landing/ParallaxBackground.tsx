"use client";

import React, { useRef } from "react";
import { m, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";

export const ParallaxBackground: React.FC = () => {
    const { scrollY } = useScroll();
    // Parallax values for different layers
    const layer1Y = useTransform(scrollY, [0, 5000], [0, 800 * 0.1]); // Slowest (Background)
    const layer2Y = useTransform(scrollY, [0, 5000], [0, 800 * 0.2]); // Medium
    const layer3Y = useTransform(scrollY, [0, 5000], [0, 800 * 0.4]); // Fastest (Foreground elements)

    return (
        <div className="fixed inset-0 min-h-screen w-full overflow-hidden pointer-events-none z-[-1]">
            {/* Base Layer: Deep Space / Dark Gradient */}
            <div className="absolute inset-0 bg-background" />

            {/* Layer 1: Subtle Grid / Stars */}
            <m.div
                className="absolute inset-0 bg-grid-dots opacity-[0.03]"
                style={{ y: layer1Y }}
            />

            {/* Layer 2: Glowing Orbs (Nebula Effect) */}
            <m.div
                className="absolute top-[-10%] left-[20%] w-[60vw] h-[60vw] rounded-full bg-accent-main/5 blur-[120px]"
                style={{ y: layer2Y }}
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.1, 0.2, 0.1],
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            />
            <m.div
                className="absolute bottom-[-10%] right-[10%] w-[50vw] h-[50vw] rounded-full bg-accent-sub/5 blur-[100px]"
                style={{ y: layer2Y }}
                animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.05, 0.15, 0.05],
                }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />

            {/* Layer 3: Abstract Floating Shapes / Glass Shards */}
            <m.div
                className="absolute top-[20%] right-[15%] w-32 h-32 rounded-xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 backdrop-blur-sm rotate-12"
                style={{ y: layer3Y }}
                animate={{
                    rotate: [12, 25, 12],
                    y: [0, -20, 0],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <m.div
                className="absolute top-[60%] left-[10%] w-24 h-24 rounded-full bg-gradient-to-tr from-accent-main/10 to-transparent border border-accent-main/10 backdrop-blur-sm"
                style={{ y: layer3Y, x: layer2Y }} // Also moves horizontally slightly with scroll via layer2 logic reused or new transform
                animate={{
                    y: [0, 30, 0],
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            />
        </div>
    );
};
