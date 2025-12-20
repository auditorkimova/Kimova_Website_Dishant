
"use client";

import React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";
import { Shield, Eye, Zap } from "lucide-react";

export default function AboutPage() {
    const { scrollYProgress } = useScroll();
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

    return (
        <>
            <Header />
            <main className="min-h-screen bg-[var(--color-surface)] selection:bg-[var(--color-accent)] selection:text-white">

                {/* 1. Hero Section */}
                <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
                    {/* Background Image */}
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/gallery/image2.jpg"
                            alt="About Kimova AI"
                            fill
                            className="object-cover opacity-60 dark:opacity-40"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-surface)]/10 via-[var(--color-surface)]/50 to-[var(--color-surface)]"></div>

                        {/* Futuristic Backdrop Elements - Unified Style */}
                        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-[var(--color-accent)]/10 blur-[150px] rounded-full animate-pulse" />
                        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[150px] rounded-full" />

                        {/* Grid Pattern */}
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-text)_0.03,transparent_1px),linear-gradient(to_bottom,var(--color-text)_0.03,transparent_1px)] bg-[size:40px_40px] opacity-[0.2] dark:opacity-100" />
                    </div>

                    <motion.div
                        style={{ opacity, scale }}
                        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
                    >
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="text-6xl md:text-8xl font-bold tracking-tighter text-[var(--color-text)] mb-6"
                        >
                            Building the <br />
                            <span className="text-[var(--color-accent)]">Trust Layer</span> for AI.
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                            className="text-xl md:text-2xl text-[var(--color-secondary-surface)] font-medium max-w-2xl mx-auto"
                        >
                            We ensure that as Artificial Intelligence advances, it remains safe, compliant, and beneficial for humanity.
                        </motion.p>
                    </motion.div>
                </section>

                {/* 2. Mission Statement */}
                <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-[var(--color-accent)] font-semibold tracking-wider uppercase text-sm mb-4 block">Our Mission</span>
                            <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-6 leading-tight">
                                To enable the safe adoption of AI through automated governance.
                            </h2>
                            <p className="text-lg text-[var(--color-secondary-surface)] leading-relaxed mb-6">
                                At Kimova AI, we believe transparency isn&apos;t just a regulatory requirement&mdash;it&apos;s a competitive advantage. Our TurboAudit platform empowers organizations to prove the reliability of their AI systems instantly.
                            </p>
                        </div>
                        <div className="relative h-[400px] w-full rounded-3xl overflow-hidden shadow-2xl">
                            <Image
                                src="/images/gallery/image3.jpg"
                                alt="Kimova AI Audit Workflow"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </section>

                {/* 3. Values Grid (Bento Style) */}
                <section className="py-24 bg-[var(--color-secondary)]/5">
                    <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold text-[var(--color-text)] mb-4">Our Core Values</h2>
                            <p className="text-[var(--color-secondary-surface)]">The principles that guide our algorithms and our team.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Value 1 */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="bg-[var(--color-surface)] p-8 rounded-3xl shadow-sm border border-[var(--color-secondary)]/10"
                            >
                                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400">
                                    <Shield className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold text-[var(--color-text)] mb-3">Uncompromising Security</h3>
                                <p className="text-[var(--color-secondary-surface)]">
                                    We treat model weights and training data as critical assets. Our architecture is secure by design.
                                </p>
                            </motion.div>

                            {/* Value 2 */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="bg-[var(--color-surface)] p-8 rounded-3xl shadow-sm border border-[var(--color-secondary)]/10"
                            >
                                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-6 text-purple-600 dark:text-purple-400">
                                    <Eye className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold text-[var(--color-text)] mb-3">Radical Transparency</h3>
                                <p className="text-[var(--color-secondary-surface)]">
                                    Black boxes have no place in critical decision-making. We illuminate the &quot;why&quot; behind every AI output.
                                </p>
                            </motion.div>

                            {/* Value 3 */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="bg-[var(--color-surface)] p-8 rounded-3xl shadow-sm border border-[var(--color-secondary)]/10"
                            >
                                <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center mb-6 text-emerald-600 dark:text-emerald-400">
                                    <Zap className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold text-[var(--color-text)] mb-3">Velocity with Control</h3>
                                <p className="text-[var(--color-secondary-surface)]">
                                    We enable teams to ship AI products faster by automating the compliance bottleneck.
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </>
    );
}
