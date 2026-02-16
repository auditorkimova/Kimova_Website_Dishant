"use client";

import React from "react";
import { m, Variants } from "framer-motion";

interface TextSmokeEffectProps {
    text: string;
    className?: string;
    delay?: number;
}

export const TextSmokeEffect: React.FC<TextSmokeEffectProps> = ({
    text,
    className = "",
    delay = 0
}) => {
    const words = text.split(" ");

    const container: Variants = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: 0.04 * i + delay },
        }),
    };

    const child: Variants = {
        visible: {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            filter: "blur(20px)",
            y: 20,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
    };

    return (
        <m.h1
            className={`flex flex-wrap overflow-hidden ${className}`}
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
        >
            {words.map((word, index) => (
                <m.span
                    key={index}
                    variants={child}
                    className="mr-3 last:mr-0 inline-block bg-gradient-to-r from-foreground via-foreground/80 to-foreground/50 bg-clip-text text-transparent animate-gradient-flow bg-[length:200%_auto]"
                >
                    {word}
                </m.span>
            ))}
        </m.h1>
    );
};
