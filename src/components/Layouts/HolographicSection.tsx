// src/components/Layouts/HolographicSection.tsx
"use client";

import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ShieldCheck, FileText, Bot, Zap, Lock, BarChart } from "lucide-react";

export const HolographicSection = () => {
    return (
        <section className="py-32 overflow-hidden flex items-center justify-center perspective-1000 bg-[var(--color-surface)] transition-colors duration-300">
            <div className="relative z-10">
                <TiltCard />
            </div>

            {/* Ambient Background using Accent Color */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(var(--color-accent-rgb),0.15),transparent_70%)] pointer-events-none" />
        </section>
    );
};

const TiltCard = () => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

    function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
        const rect = event.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXPos = event.clientX - rect.left;
        const mouseYPos = event.clientY - rect.top;

        const xPct = mouseXPos / width - 0.5;
        const yPct = mouseYPos / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    }

    function handleMouseLeave() {
        x.set(0);
        y.set(0);
    }

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-10deg", "10deg"]);

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            className="relative w-[90vw] max-w-7xl rounded-[2.5rem] border border-[var(--color-secondary)]/20 shadow-2xl bg-[var(--color-surface)] p-8 md:p-12 group transition-colors duration-300"
        >
            {/* 3D Floating Content Layer */}
            <motion.div
                style={{ transform: "translateZ(50px)", transformStyle: "preserve-3d" }}
                className="relative z-20 w-full"
            >
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-6xl font-bold text-[var(--color-text)] mb-4 tracking-tight">
                        TurboAudit <span className="text-[var(--color-accent)]">Workbench</span>
                    </h2>
                    <p className="text-[var(--color-secondary-surface)] max-w-2xl mx-auto text-lg">
                        The centralized command center for modern AI auditing.
                    </p>
                </div>

                {/* Uneven Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[180px]">

                    {/* Tile 1: Large (2x2) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="md:col-span-2 md:row-span-2 rounded-3xl bg-[var(--color-surface)] border border-[var(--color-secondary)]/10 p-8 flex flex-col justify-between hover:border-[var(--color-accent)]/30 transition-colors shadow-lg shadow-[var(--color-accent)]/5"
                    >
                        <div>
                            <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 flex items-center justify-center mb-6 text-[var(--color-accent)]">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <h3 className="text-2xl font-bold text-[var(--color-text)] mb-2">Secure Storage</h3>
                            <p className="text-[var(--color-secondary-surface)]">
                                Enterprise-grade encryption for your sensitive audit evidence and findings.
                            </p>
                        </div>
                        <div className="mt-4 h-2 w-full bg-[var(--color-secondary)]/10 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: "75%" }}
                                transition={{ duration: 1, delay: 0.5 }}
                                className="h-full bg-[var(--color-accent)]"
                            />
                        </div>
                    </motion.div>

                    {/* Tile 2: Wide (2x1) */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="md:col-span-2 md:row-span-1 rounded-3xl bg-[var(--color-text)] text-[var(--color-surface)] p-8 flex items-center justify-between"
                    >
                        <div>
                            <h3 className="text-xl font-bold mb-1">Intelligent Reports</h3>
                            <p className="opacity-80 text-sm">Auto-generate compliant docs.</p>
                        </div>
                        <FileText className="w-10 h-10 opacity-50" />
                    </motion.div>

                    {/* Tile 3: Standard (1x1) */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="md:col-span-1 md:row-span-1 rounded-3xl bg-[var(--color-surface)] border border-[var(--color-secondary)]/10 p-6 flex flex-col justify-center items-center text-center hover:scale-105 transition-transform"
                    >
                        <Bot className="w-8 h-8 text-[var(--color-accent1)] mb-3" />
                        <h3 className="font-bold text-[var(--color-text)]">ISO AI</h3>
                    </motion.div>

                    {/* Tile 4: Standard (1x1) */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="md:col-span-1 md:row-span-1 rounded-3xl bg-[var(--color-surface)] border border-[var(--color-secondary)]/10 p-6 flex flex-col justify-center items-center text-center hover:scale-105 transition-transform"
                    >
                        <Zap className="w-8 h-8 text-yellow-500 mb-3" />
                        <h3 className="font-bold text-[var(--color-text)]">Instant</h3>
                    </motion.div>

                </div>

            </motion.div>

            {/* Grid Overlay for Texture */}
            <div
                className="absolute inset-0 rounded-[2.5rem] opacity-30 pointer-events-none bg-[linear-gradient(to_right,var(--color-secondary)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-secondary)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)]"
                style={{ transform: "translateZ(0px)" }}
            ></div>

        </motion.div>
    );
};
