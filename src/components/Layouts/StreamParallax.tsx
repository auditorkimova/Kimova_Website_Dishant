// src/components/Layouts/StreamParallax.tsx
"use client";

import React, { useRef } from "react";
import {
    motion,
    useScroll,
    useSpring,
    useTransform,
    useMotionValue,
    useVelocity,
    useAnimationFrame
} from "framer-motion";
import { wrap } from "@motionone/utils";

interface ParallaxProps {
    children: React.ReactNode;
    baseVelocity: number;
}

function ParallaxText({ children, baseVelocity = 100 }: ParallaxProps) {
    const baseX = useMotionValue(0);
    const { scrollY } = useScroll();
    const scrollVelocity = useVelocity(scrollY);
    const smoothVelocity = useSpring(scrollVelocity, {
        damping: 50,
        stiffness: 400
    });
    const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
        clamp: false
    });

    const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);

    const directionFactor = useRef<number>(1);
    useAnimationFrame((t, delta) => {
        let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

        // Speed up with scroll velocity
        if (velocityFactor.get() < 0) {
            directionFactor.current = -1;
        } else if (velocityFactor.get() > 0) {
            directionFactor.current = 1;
        }

        moveBy += directionFactor.current * moveBy * velocityFactor.get();

        baseX.set(baseX.get() + moveBy);
    });

    return (
        <div className="parallax overflow-hidden m-0 whitespace-nowrap flex flex-nowrap">
            <motion.div className="scroller font-semibold uppercase text-6xl md:text-8xl flex whitespace-nowrap flex-nowrap" style={{ x }}>
                <span className="block mr-12 text-secondary-surface/20">{children} </span>
                <span className="block mr-12 text-secondary-surface/20">{children} </span>
                <span className="block mr-12 text-secondary-surface/20">{children} </span>
                <span className="block mr-12 text-secondary-surface/20">{children} </span>
            </motion.div>
        </div>
    );
}

export const StreamParallax = () => {
    return (
        <section className="py-24 bg-background overflow-hidden space-y-8">
            <div className="relative z-10">
                <ParallaxText baseVelocity={-2}>Significant Time Savings</ParallaxText>
                <ParallaxText baseVelocity={2}>Consistent High-Quality Audits</ParallaxText>
                <ParallaxText baseVelocity={-2}>Reduced Audit Costs</ParallaxText>
                <ParallaxText baseVelocity={2}>Integrated Audit Workflow</ParallaxText>
            </div>
        </section>
    );
};
