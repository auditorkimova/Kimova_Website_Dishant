// src/components/Layouts/HolographicSection.tsx
"use client";

import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ShieldCheck, Bot, Zap, ArrowRight } from "lucide-react";

export const HolographicSection = () => {
    return (
        <section className="py-24 lg:py-40 overflow-hidden flex items-center justify-center perspective-1000 bg-background transition-colors duration-300 relative">
            <div className="container relative z-10 px-4 flex justify-center">
                <TiltCard />
            </div>

            {/* Ambient Background Glimmer */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(var(--color-accent-rgb),0.1),transparent_70%)] pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(var(--color-accent-rgb),0.05),transparent_70%)] pointer-events-none" />
        </section>
    );
};

const TiltCard = () => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 20 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 20 });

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

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["5deg", "-5deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-5deg", "5deg"]);

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            className="relative w-full max-w-7xl rounded-[2.5rem] border border-foreground/[0.05] shadow-2xl bg-foreground/[0.01] backdrop-blur-sm p-6 md:p-12 lg:p-16 group transition-colors duration-300 overflow-hidden"
        >
            {/* 3D Floating Content Layer */}
            <motion.div
                style={{ transform: "translateZ(50px)", transformStyle: "preserve-3d" }}
                className="relative z-20 w-full"
            >
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-4xl md:text-6xl font-bold text-foreground tracking-tight">
                        TurboAudit helps <span className="text-accent-main">auditors and consultancies</span>
                    </h2>
                    <p className="text-secondary-surface/70 max-w-3xl mx-auto text-xl font-medium leading-relaxed">
                        The agentic AI suite that analyzes evidence, manages findings, and drafts professional reports—all with built-in ISO expertise.
                    </p>
                </div>

                {/* Refined Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-6 gap-6">

                    {/* Benefit 1: Time Savings */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="md:col-span-3 rounded-[2rem] bg-foreground/[0.02] border border-foreground/[0.05] p-8 md:p-10 flex flex-col justify-between hover:border-accent-main/20 transition-all duration-500 group/card"
                    >
                        <div className="space-y-6">
                            <div className="w-14 h-14 rounded-2xl bg-accent-main/10 flex items-center justify-center text-accent-main group-hover/card:scale-110 transition-transform">
                                <Zap className="w-7 h-7" />
                            </div>
                            <div className="space-y-3">
                                <h3 className="text-2xl md:text-3xl font-bold text-foreground">Cut Manual Audit Time by 50%</h3>
                                <p className="text-secondary-surface/70 leading-relaxed font-medium">
                                    From raw notes to final reports, our agentic AI automates the manual grind so you can focus on high-level strategic advisory.
                                </p>
                            </div>
                        </div>
                        <div className="mt-10 h-1.5 w-full bg-foreground/[0.05] rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: "50%" }}
                                transition={{ duration: 1.5, delay: 0.2, ease: "circOut" }}
                                className="h-full bg-accent-main shadow-[0_0_15px_rgba(var(--color-accent-rgb),0.5)]"
                            />
                        </div>
                    </motion.div>

                    {/* Benefit 2: Profitability */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="md:col-span-3 rounded-[2rem] bg-accent-main p-8 md:p-10 flex flex-col justify-between text-white shadow-xl shadow-accent-main/20 relative overflow-hidden group/profit h-full"
                    >
                        <Zap className="absolute -right-4 -top-4 w-32 h-32 opacity-10 rotate-12 group-hover/profit:rotate-[30deg] transition-transform duration-700" />
                        <div className="relative z-10 space-y-4">
                            <div>
                                <h3 className="text-3xl font-black mb-1">Boost Profitability</h3>
                                <p className="text-white/80 font-bold leading-tight uppercase tracking-widest text-xs">Reducing Costs 40%</p>
                            </div>
                            <p className="text-white/90 text-lg font-medium leading-snug">
                                Complete more engagements in less time with an AI-driven engine that slashes operational overhead for you and your clients.
                            </p>
                        </div>
                        <div className="relative z-10 bg-white/20 backdrop-blur-md rounded-2xl p-4 mt-6">
                            <div className="flex justify-between items-end">
                                <span className="text-xs font-bold uppercase tracking-tighter">Efficiency gain</span>
                                <span className="text-2xl font-black">+40%</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Benefit 3: Quality */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="md:col-span-2 rounded-[2rem] bg-foreground/[0.02] border border-foreground/[0.05] p-8 flex flex-col items-start gap-4 hover:bg-foreground/[0.04] transition-colors"
                    >
                        <div className="p-3 rounded-xl bg-accent-main/10 text-accent-main">
                            <ShieldCheck className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-foreground text-xl">Ensure Unwavering Audit Quality</h3>
                        <p className="text-sm text-secondary-surface/60 font-medium leading-relaxed">Eliminate human bias with objective AI analysis that maps raw evidence against ISO standards for consistent results.</p>
                    </motion.div>

                    {/* Benefit 4: Lifecycle */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="md:col-span-2 rounded-[2rem] bg-foreground/[0.02] border border-foreground/[0.05] p-8 flex flex-col items-start gap-4 hover:bg-foreground/[0.04] transition-colors"
                    >
                        <div className="p-3 rounded-xl bg-accent-main/10 text-accent-main">
                            <Bot className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-foreground text-xl">Your Entire Audit Lifecycle, Unified</h3>
                        <p className="text-sm text-secondary-surface/60 font-medium leading-relaxed">Ditch the disconnected tools—manage everything from policy analysis to findings and reporting within a single AI workbench.</p>
                    </motion.div>

                    {/* Benefit 5: Security */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="md:col-span-2 rounded-[2rem] bg-foreground/[0.02] border border-foreground/[0.05] p-8 flex flex-col items-start gap-4 hover:bg-foreground/[0.04] transition-colors group/sec"
                    >
                        <div className="p-3 rounded-xl bg-accent-main/10 text-accent-main">
                            <ShieldCheck className="w-6 h-6" />
                        </div>
                        <div className="flex items-center justify-between w-full">
                            <h3 className="font-bold text-foreground text-xl">Secure RBAC Lifecycle</h3>
                            <ArrowRight className="w-5 h-5 text-accent-main opacity-0 -translate-x-2 group-hover/sec:opacity-100 group-hover/sec:translate-x-0 transition-all" />
                        </div>
                        <p className="text-sm text-secondary-surface/60 font-medium leading-relaxed">Maintain total confidentiality with granular access that ensure sensitive audit data is only accessible to authorized stakeholders.</p>
                    </motion.div>

                </div>
            </motion.div>

            {/* Subtle Grid Overlay */}
            <div
                className="absolute inset-0 rounded-[2.5rem] opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)]"
                style={{ transform: "translateZ(0px)" }}
            />
        </motion.div>
    );
};
