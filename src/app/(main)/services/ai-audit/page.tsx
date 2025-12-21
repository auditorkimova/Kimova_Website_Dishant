"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";
import { Button } from "@/components/ui/Button/Button";
import {
    ShieldCheck,
    Search,
    FileText,
    BarChart4,
    Users,
    CheckCircle2,
    ArrowRight,
    ClipboardList,
    Zap,
    Target
} from "lucide-react";

export default function AIAuditPage() {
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
                            src="/images/gallery/ai-audit-hero.png"
                            alt="AI Audit Hero"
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
                            <ShieldCheck size={16} /> ISO 27001 Powered by AI
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="text-6xl md:text-8xl font-bold tracking-tighter text-[var(--color-text)] mb-6 leading-[1.1]"
                        >
                            AI-Powered <span className="text-[var(--color-accent)]">ISMS Audits</span>.
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                            className="text-xl md:text-2xl text-[var(--color-secondary-surface)] font-medium max-w-3xl mx-auto"
                        >
                            Revolutionizing the entire audit lifecycle with TurboAudit. Automate document review, evidence synthesis, and risk assessment with precision.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                            className="mt-10 flex flex-wrap justify-center gap-4"
                        >
                            <Link href="/schedule-demo">
                                <Button variant="primary-slide" size="lg" className="rounded-2xl h-14 px-8 text-lg shadow-xl shadow-[var(--color-accent)]/20">
                                    Schedule Your Demo
                                </Button>
                            </Link>
                            <Link href="/contact">
                                <Button variant="outline" size="lg" className="rounded-2xl h-14 px-8 text-lg border-foreground/10 hover:bg-foreground/5">
                                    Contact Sales
                                </Button>
                            </Link>
                        </motion.div>
                    </motion.div>
                </section>

                {/* 2. Unified Audit Workbench (Bento Grid) */}
                <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-6">Unified Audit Workbench</h2>
                        <p className="text-xl text-[var(--color-secondary-surface)] max-w-2xl mx-auto">
                            Manage the entire audit lifecycle from planning and evidence management to real-time task tracking.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="md:col-span-2 bg-foreground/[0.03] border border-foreground/5 rounded-3xl p-10 flex flex-col justify-between overflow-hidden relative group"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-accent)]/5 blur-[80px] rounded-full group-hover:bg-[var(--color-accent)]/10 transition-colors" />
                            <div>
                                <div className="w-14 h-14 bg-[var(--color-accent)]/10 rounded-2xl flex items-center justify-center text-[var(--color-accent)] mb-8">
                                    <Zap size={28} />
                                </div>
                                <h3 className="text-3xl font-bold text-[var(--color-text)] mb-4">AI-Powered Analysis</h3>
                                <p className="text-lg text-[var(--color-secondary-surface)] leading-relaxed max-w-md">
                                    Automate tedious document review and evidence mapping to instantly identify compliance gaps against ISO 27001 controls.
                                </p>
                            </div>
                            <div className="mt-12 flex items-center gap-2 text-[var(--color-accent)] font-semibold">
                                Learn about TurboAudit <ArrowRight size={18} />
                            </div>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-[var(--color-accent)] rounded-3xl p-10 flex flex-col justify-between text-white shadow-2xl shadow-[var(--color-accent)]/20"
                        >
                            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-8">
                                <BarChart4 size={28} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold mb-4">Actionable Reporting</h3>
                                <p className="text-white/80 leading-relaxed">
                                    Generate comprehensive reports with clear findings to accelerate remediation and board-ready insights.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-foreground/[0.03] border border-foreground/5 rounded-3xl p-10 flex flex-col group relative overflow-hidden"
                        >
                            <div className="w-14 h-14 bg-foreground/5 rounded-2xl flex items-center justify-center text-[var(--color-text)] mb-8">
                                <ClipboardList size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-[var(--color-text)] mb-4">Lifecycle Management</h3>
                            <p className="text-[var(--color-secondary-surface)] leading-relaxed">
                                From planning to final task tracking, keep everything in sync in a single collaborative interface.
                            </p>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -10 }}
                            className="md:col-span-2 bg-foreground/[0.03] border border-foreground/5 rounded-3xl p-10 flex flex-col md:flex-row gap-10 items-center overflow-hidden"
                        >
                            <div className="flex-1">
                                <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 mb-8">
                                    <Target size={28} />
                                </div>
                                <h3 className="text-2xl font-bold text-[var(--color-text)] mb-4">Audit Smarter, Not Harder</h3>
                                <p className="text-[var(--color-secondary-surface)] leading-relaxed">
                                    Our Intelligent Assistant handles the heavy lifting, freeing your team to focus on strategic analysis and high-value insights.
                                </p>
                            </div>
                            <div className="flex-1 w-full bg-foreground/5 rounded-2xl p-6 border border-foreground/10 aspect-video flex items-center justify-center">
                                <div className="text-center">
                                    <div className="mb-2 text-4xl font-bold text-[var(--color-text)]">~85%</div>
                                    <div className="text-sm text-[var(--color-secondary-surface)] uppercase tracking-wider font-semibold">Faster Document Review</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* 3. Deep Dive: An Intelligent Assistant */}
                <section className="py-24 bg-foreground/[0.02]">
                    <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-6">An Intelligent Assistant for Every Phase</h2>
                        <p className="text-xl text-[var(--color-secondary-surface)] max-w-3xl mx-auto">
                            TurboAudit automates the most labor-intensive parts of the audit lifecycle, delivering consistency and speed.
                        </p>
                    </div>

                    <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
                        {[
                            {
                                title: "Automate Document Review",
                                description: "TurboAudit&apos;s AI rapidly scans extensive documentation, interprets context, and pinpoints non-compliant areas against ISO 27001 controls.",
                                icon: FileText
                            },
                            {
                                title: "Synthesize Evidence",
                                description: "Transform scattered notes and interview transcripts into coherent evidence trails with automated synthesis and interview question generation.",
                                icon: Zap
                            },
                            {
                                title: "Pinpoint Gaps with Precision",
                                description: "Automatic cross-referencing of policies against hundreds of controls highlights discrepancies to help you prioritize corrective actions.",
                                icon: Search
                            },
                            {
                                title: "Ensure Objective Audits",
                                description: "Minimize human bias and ensure uniform evaluation. The AI provides reliable, repeatable assessments for every audit engagement.",
                                icon: CheckCircle2
                            }
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex items-start gap-6 p-8 rounded-3xl border border-foreground/5 hover:bg-foreground/[0.04] transition-colors group"
                            >
                                <div className="w-16 h-16 bg-[var(--color-accent)]/10 rounded-2xl flex items-center justify-center shrink-0 text-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:text-white transition-all duration-300">
                                    <feature.icon size={30} />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-[var(--color-text)] mb-4">{feature.title}</h3>
                                    <p className="text-lg text-[var(--color-secondary-surface)] leading-relaxed">{feature.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 4. Beneficiaries Section */}
                <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-6">Who Benefits?</h2>
                        <p className="text-xl text-[var(--color-secondary-surface)]">Transforming ISMS audits for every stakeholder.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                category: "Enterprises",
                                items: [
                                    "Accelerate internal audit cycles",
                                    "Continuous compliance readiness",
                                    "Actionable risk insights"
                                ],
                                icon: Target
                            },
                            {
                                category: "Individual Auditors",
                                items: [
                                    "Dramatically reduced manual review",
                                    "Emphasis on strategic analysis",
                                    "Evidence-backed reporting"
                                ],
                                icon: Users
                            },
                            {
                                category: "Audit & Consulting Firms",
                                items: [
                                    "Standardize audit quality",
                                    "Increased engagement profitability",
                                    "Tech-forward competitive edge"
                                ],
                                icon: BarChart4
                            }
                        ].map((benefit, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ scale: 1.02 }}
                                className="bg-foreground/[0.03] border border-foreground/5 rounded-3xl p-10 flex flex-col"
                            >
                                <div className="w-12 h-12 bg-[var(--color-accent)]/10 rounded-xl flex items-center justify-center text-[var(--color-accent)] mb-6">
                                    <benefit.icon size={24} />
                                </div>
                                <h3 className="text-2xl font-bold text-[var(--color-text)] mb-6">{benefit.category}</h3>
                                <ul className="space-y-4">
                                    {benefit.items.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-[var(--color-secondary-surface)]">
                                            <CheckCircle2 size={18} className="text-[var(--color-accent)] mt-1 shrink-0" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 5. CTA Section */}
                <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <div className="relative rounded-3xl sm:rounded-[40px] overflow-hidden bg-gradient-to-br from-[var(--color-accent)]/10 to-blue-600/10 border border-foreground/5 p-6 sm:p-12 md:p-16 lg:p-24 text-center">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[var(--color-accent)]/5 blur-[120px] rounded-full pointer-events-none" />
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[var(--color-text)] mb-6 sm:mb-8 tracking-tighter leading-tight">
                            Ready to Transform Your <br className="hidden sm:block" /><span className="text-[var(--color-accent)]">ISMS Audits?</span>
                        </h2>
                        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[var(--color-secondary-surface)] max-w-3xl mx-auto mb-8 sm:mb-12 font-medium px-2">
                            Experience the power and efficiency of AI-driven ISO 27001 compliance. Schedule a personalized demo of TurboAudit today.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-stretch sm:items-center">
                            <Link href="/schedule-demo" className="w-full sm:w-auto">
                                <Button size="lg" variant="primary-slide" className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 rounded-2xl text-base sm:text-lg font-bold shadow-2xl shadow-[var(--color-accent)]/30">
                                    Book Personalized Demo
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
