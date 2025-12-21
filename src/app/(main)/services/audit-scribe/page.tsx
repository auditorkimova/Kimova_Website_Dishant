"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";
import { Button } from "@/components/ui/Button/Button";
import {
    FileEdit,
    UploadCloud,
    Cpu,
    FileCheck2,
    Zap,
    Clock,
    ShieldCheck,
    ArrowRight,
    Sparkles,
    Layers,
    History
} from "lucide-react";

export default function AuditScribePage() {
    const { scrollYProgress } = useScroll();
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

    return (
        <>
            <Header />
            <main className="min-h-screen bg-[var(--color-surface)] selection:bg-[var(--color-accent)] selection:text-white">

                {/* 1. Hero Section */}
                <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/gallery/audit-scribe-hero.png"
                            alt="Audit Scribe Hero"
                            fill
                            className="object-cover opacity-60 dark:opacity-40"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-surface)]/20 via-[var(--color-surface)]/60 to-[var(--color-surface)]"></div>

                        {/* Futuristic Backdrop Elements - Unified Style */}
                        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-[var(--color-accent)]/10 blur-[150px] rounded-full animate-pulse" />
                        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[150px] rounded-full" />

                        {/* Grid Pattern */}
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-text)_0.03,transparent_1px),linear-gradient(to_bottom,var(--color-text)_0.03,transparent_1px)] bg-[size:40px_40px] opacity-[0.2] dark:opacity-100" />
                    </div>

                    <motion.div
                        style={{ opacity, scale }}
                        className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 text-[var(--color-accent)] text-sm font-semibold mb-8"
                        >
                            <Sparkles size={16} /> AI-Powered Report Generation
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="text-6xl md:text-8xl font-bold tracking-tighter text-[var(--color-text)] mb-6 leading-[1.1]"
                        >
                            Transform Notes into <br /><span className="text-[var(--color-accent)]">Audit Reports</span> Instantly.
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                            className="text-xl md:text-2xl text-[var(--color-secondary-surface)] font-medium max-w-3xl mx-auto"
                        >
                            Audit Scribe automates the conversion of raw audit notes into professional, auditor-ready reports for ISO 27001 and ISO 42001 governance in minutes.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                            className="mt-10 flex flex-wrap justify-center gap-4"
                        >
                            <Link href="/contact">
                                <Button variant="primary-slide" size="lg" className="rounded-2xl h-14 px-8 text-lg shadow-xl shadow-[var(--color-accent)]/20">
                                    Try Audit Scribe
                                </Button>
                            </Link>
                            <Button variant="outline" size="lg" className="rounded-2xl h-14 px-8 text-lg border-foreground/10 hover:bg-foreground/5">
                                Calculate Time Saved
                            </Button>
                        </motion.div>
                    </motion.div>
                </section>

                {/* 2. How it Works (Steps) */}
                <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-6 tracking-tight">How AI Report Generation Works</h2>
                        <p className="text-xl text-[var(--color-secondary-surface)] max-w-2xl mx-auto">
                            Our streamlined AI pipeline takes your raw inputs and delivers a polished draft ready for your expert review.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            {
                                step: "01",
                                title: "Upload Inputs",
                                description: "Securely provide your raw audit materials: notes, interview transcripts, or summaries and evidence files.",
                                icon: UploadCloud
                            },
                            {
                                step: "02",
                                title: "AI Processing",
                                description: "TurboAudit&apos;s engine analyzes inputs, identifies key findings, and synthesizes information with evidence.",
                                icon: Cpu
                            },
                            {
                                step: "03",
                                title: "Review & Finalize",
                                description: "Review, refine, and customize the AI-generated draft before exporting your polished, final output.",
                                icon: FileCheck2
                            }
                        ].map((step, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.2 }}
                                className="relative group"
                            >
                                <div className="text-8xl font-black text-foreground/[0.03] absolute -top-10 -left-6 z-0 group-hover:text-[var(--color-accent)]/5 transition-colors">
                                    {step.step}
                                </div>
                                <div className="relative z-10 p-8 rounded-[32px] bg-foreground/[0.02] border border-foreground/5 h-full group-hover:border-[var(--color-accent)]/20 transition-all">
                                    <div className="w-14 h-14 bg-[var(--color-accent)]/10 rounded-2xl flex items-center justify-center text-[var(--color-accent)] mb-8 transition-transform group-hover:scale-110">
                                        <step.icon size={28} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-[var(--color-text)] mb-4">{step.title}</h3>
                                    <p className="text-lg text-[var(--color-secondary-surface)] leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 3. Key Capabilities (Bento) */}
                <section className="py-24 bg-foreground/[0.01]">
                    <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                            <motion.div
                                whileHover={{ y: -5 }}
                                className="lg:col-span-8 bg-foreground/[0.03] border border-foreground/5 rounded-[40px] p-10 md:p-16 flex flex-col md:flex-row gap-10 items-center overflow-hidden group"
                            >
                                <div className="flex-1">
                                    <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 mb-8">
                                        <FileEdit size={32} />
                                    </div>
                                    <h3 className="text-3xl md:text-4xl font-bold text-[var(--color-text)] mb-6 tracking-tight">Transform Raw Notes into Reports</h3>
                                    <p className="text-xl text-[var(--color-secondary-surface)] leading-relaxed">
                                        Automatically process unstructured notes and transcripts. Audit Scribe identifies key findings and organizes them into structured, audit-ready sections for ISO 27001 & ISO 42001.
                                    </p>
                                </div>
                                <div className="flex-1 w-full flex flex-col gap-4">
                                    <div className="p-4 bg-background/50 rounded-xl border border-white/5 text-sm blur-[1px] group-hover:blur-0 transition-all">
                                        # Interview Note: User access reviews are performed quarterly...
                                    </div>
                                    <div className="p-4 bg-[var(--color-accent)]/10 rounded-xl border border-[var(--color-accent)]/20 text-sm font-medium text-[var(--color-accent)] translate-x-4">
                                        Generated Finding: Access Control (A.9.2.4) - Compliance Verified.
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                whileHover={{ y: -5 }}
                                className="lg:col-span-4 bg-[var(--color-accent)] rounded-[40px] p-10 flex flex-col justify-between text-white shadow-2xl shadow-[var(--color-accent)]/20"
                            >
                                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-8">
                                    <Zap size={28} />
                                </div>
                                <div>
                                    <h3 className="text-2xl md:text-3xl font-bold mb-4">Synthesize & Link Evidence</h3>
                                    <p className="text-lg text-white/80 leading-relaxed">
                                        Intelligently cross-reference findings with supporting documents to create a cohesive, evidence-backed audit trail.
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div
                                whileHover={{ y: -5 }}
                                className="lg:col-span-4 bg-foreground/[0.03] border border-foreground/5 rounded-[40px] p-10 flex flex-col"
                            >
                                <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-500 mb-8">
                                    <History size={28} />
                                </div>
                                <h3 className="text-2xl font-bold text-[var(--color-text)] mb-4">Manage Findings</h3>
                                <p className="text-lg text-[var(--color-secondary-surface)] leading-relaxed">
                                    Assign corrective actions, set deadlines, and monitor remediation progress directly within the platform.
                                </p>
                            </motion.div>

                            <motion.div
                                whileHover={{ y: -5 }}
                                className="lg:col-span-8 bg-foreground/[0.03] border border-foreground/5 rounded-[40px] p-10 md:p-16 flex flex-col justify-between overflow-hidden relative group"
                            >
                                <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-[var(--color-accent)]/10 blur-[100px] rounded-full" />
                                <div>
                                    <div className="w-16 h-16 bg-[var(--color-accent)]/10 rounded-2xl flex items-center justify-center text-[var(--color-accent)] mb-8">
                                        <Layers size={32} />
                                    </div>
                                    <h3 className="text-3xl md:text-4xl font-bold text-[var(--color-text)] mb-6 tracking-tight">Tailored Professional Reports</h3>
                                    <p className="text-xl text-[var(--color-secondary-surface)] leading-relaxed max-w-2xl">
                                        Instantly export polished reports while maintaining full control. Customize every section to reflect professional judgment and specific audit nuances.
                                    </p>
                                </div>
                                <div className="mt-10 flex items-center gap-4 text-[var(--color-accent)] font-bold text-lg">
                                    Explore Report Templates <ArrowRight size={20} />
                                </div>
                            </motion.div>

                        </div>
                    </div>
                </section>

                {/* 4. Benefits (Grid) */}
                <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-6 tracking-tight">Elevate Your Reporting Standards</h2>
                        <p className="text-xl text-[var(--color-secondary-surface)]">Why top auditing teams choose Audit Scribe.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Drastic Time Savings",
                                desc: "Reduce report drafting time by up to 75% with automated note conversion.",
                                icon: Clock
                            },
                            {
                                title: "Improved Consistency",
                                desc: "Ensure a standardized professional tone across all reports, regardless of the individual auditor.",
                                icon: ShieldCheck
                            },
                            {
                                title: "Enhanced Accuracy",
                                desc: "Minimize human error in transcription and evidence mapping with AI precision.",
                                icon: FileCheck2
                            },
                            {
                                title: "Strategic Focus",
                                desc: "Free up your experts to focus on strategic analysis and high-value client advisory.",
                                icon: Zap
                            },
                            {
                                title: "Unified Workflow",
                                desc: "Manage notes, transcripts, and evidence in a single, secure collaborative environment.",
                                icon: Layers
                            },
                            {
                                title: "Customizable Output",
                                desc: "Tailor AI-generated content to meet specific audit requirements and nuances.",
                                icon: Sparkles
                            }
                        ].map((benefit, idx) => (
                            <motion.div
                                key={idx}
                                className="p-8 rounded-[32px] bg-foreground/[0.02] border border-foreground/5 hover:bg-foreground/[0.04] transition-all"
                            >
                                <div className="w-12 h-12 bg-[var(--color-accent)]/10 rounded-xl flex items-center justify-center text-[var(--color-accent)] mb-6">
                                    <benefit.icon size={22} />
                                </div>
                                <h4 className="text-2xl font-bold text-[var(--color-text)] mb-4">{benefit.title}</h4>
                                <p className="text-[var(--color-secondary-surface)] text-lg leading-relaxed">{benefit.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 5. CTA Section */}
                <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <div className="relative rounded-3xl sm:rounded-[50px] overflow-hidden bg-[var(--color-surface)] border border-foreground/10 p-6 sm:p-12 md:p-16 lg:p-24 text-center">
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[var(--color-accent)]/5 to-transparent pointer-events-none" />
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[var(--color-text)] mb-6 sm:mb-8 tracking-tighter leading-tight">
                            Ready to Reclaim <br className="hidden sm:block" />Your <span className="text-[var(--color-accent)]">Time?</span>
                        </h2>
                        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[var(--color-secondary-surface)] max-w-3xl mx-auto mb-8 sm:mb-12 font-medium px-2">
                            Join the future of audit reporting. Experience the power of AI-driven ISO 27001 and ISO 42001 report generation today.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-stretch sm:items-center">
                            <Link href="/contact" className="w-full sm:w-auto">
                                <Button size="lg" variant="primary-slide" className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 rounded-2xl text-base sm:text-lg font-bold shadow-2xl shadow-[var(--color-accent)]/30">
                                    Start Using Audit Scribe
                                </Button>
                            </Link>
                            <Link href="/contact" className="w-full sm:w-auto">
                                <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 rounded-2xl text-base sm:text-lg font-semibold border-foreground/10 backdrop-blur-md">
                                    Talk to an Expert
                                </Button>
                            </Link>
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </>
    );
}
