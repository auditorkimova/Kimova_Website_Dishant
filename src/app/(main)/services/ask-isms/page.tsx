"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";
import { Button } from "@/components/ui/Button/Button";
import {
    MessageSquare,
    Search,
    Zap,
    Bot,
    Sparkles,
    Send
} from "lucide-react";

export default function AskISMSPage() {
    const { scrollYProgress } = useScroll();
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

    return (
        <>
            <Header />
            <main className="min-h-screen bg-[var(--color-surface)] selection:bg-[var(--color-accent)] selection:text-white">

                {/* 1. Hero Section (Cinematic UI) */}
                <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden pt-25">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/gallery/image4.jpg"
                            alt="Ask ISMS AI"
                            fill
                            className="object-cover opacity-60 dark:opacity-40"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-surface)]/20 via-[var(--color-surface)]/60 to-[var(--color-surface)]"></div>

                        {/* Futuristic Backdrop Elements - Unified Style */}
                        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-[var(--color-accent)]/10 blur-[150px] rounded-full animate-pulse" />
                        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />

                        {/* Grid Pattern */}
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-text)_0.03,transparent_1px),linear-gradient(to_bottom,var(--color-text)_0.03,transparent_1px)] bg-[size:40px_40px] opacity-[0.2] dark:opacity-100" />
                    </div>

                    <motion.div
                        style={{ opacity, scale }}
                        className="relative z-10 w-full max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
                    >
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-[var(--color-text)] mb-4 leading-[1.1]">
                                Your AI Companion for <span className="text-[var(--color-accent)]">ISO 27001</span>.
                            </h1>
                            <p className="text-lg md:text-xl text-[var(--color-secondary-surface)] font-medium max-w-xl mb-8 leading-relaxed">
                                Get instant, context-aware answers to complex compliance questions, control requirements, and implementation strategies.
                            </p>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 text-[var(--color-accent)] text-sm font-semibold mb-6">
                                <Bot size={16} /> 24/7 ISO 27001 Expert
                            </div>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/contact">
                                    <Button variant="primary-slide" size="lg" className="rounded-2xl h-14 px-8 text-lg shadow-xl shadow-[var(--color-accent)]/20">
                                        Ask Your First Question
                                    </Button>
                                </Link>
                                <Link href="/schedule-demo">
                                    <Button variant="outline" size="lg" className="rounded-2xl h-14 px-8 text-lg border-foreground/10 hover:bg-foreground/5 backdrop-blur-sm">
                                        View Demo Session
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>

                        {/* Mock Chat Interface */}
                        <motion.div
                            initial={{ opacity: 0, y: 50, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="relative group"
                        >
                            <div className="absolute inset-0 bg-[var(--color-accent)]/20 blur-[60px] rounded-[50px] -z-10 group-hover:bg-[var(--color-accent)]/30 transition-colors" />
                            <div className="bg-background/40 dark:bg-white/[0.03] backdrop-blur-2xl border border-foreground/10 dark:border-white/10 rounded-[40px] shadow-2xl overflow-hidden flex flex-col h-[500px]">
                                {/* Header */}
                                <div className="px-8 py-6 border-b border-foreground/5 flex items-center justify-between bg-foreground/[0.02]">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-[var(--color-accent)] flex items-center justify-center text-white shadow-lg shadow-[var(--color-accent)]/30">
                                            <MessageSquare size={20} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-[var(--color-text)]">Ask ISMS</p>
                                            <div className="flex items-center gap-1.5">
                                                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                                <span className="text-[10px] text-foreground/40 uppercase tracking-widest font-bold">Expert Online</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <div className="w-2 h-2 rounded-full bg-foreground/10" />
                                        <div className="w-2 h-2 rounded-full bg-foreground/10" />
                                    </div>
                                </div>

                                {/* Messages */}
                                <div className="flex-1 p-8 space-y-6 overflow-y-auto">
                                    <div className="flex justify-start">
                                        <div className="max-w-[80%] p-4 rounded-2xl bg-foreground/5 border border-foreground/5 text-[var(--color-secondary-surface)] text-sm leading-relaxed">
                                            Hello! I&apos;m your ISO 27001 expert. How can I assist with your compliance journey today?
                                        </div>
                                    </div>
                                    <div className="flex justify-end">
                                        <div className="max-w-[80%] p-4 rounded-2xl bg-[var(--color-accent)] text-white text-sm shadow-lg shadow-[var(--color-accent)]/10 font-medium">
                                            What are the primary requirements for A.9.1.1 Access Control?
                                        </div>
                                    </div>
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 1.5 }}
                                        className="flex justify-start"
                                    >
                                        <div className="max-w-[85%] p-5 rounded-2xl bg-foreground/5 border border-foreground/10 text-[var(--color-text)] text-sm leading-relaxed shadow-sm">
                                            <p className="font-bold text-[var(--color-accent)] mb-2 flex items-center gap-2">
                                                <Zap size={14} /> Expert Analysis:
                                            </p>
                                            Control A.9.1.1 (Access Control Policy) requires a documented policy based on business and security needs. Key elements include:
                                            <ul className="mt-3 space-y-1.5 list-disc pl-4 opacity-80">
                                                <li>User access management</li>
                                                <li>Privileged access controls</li>
                                                <li>Authentication requirements (e.g., MFA)</li>
                                                <li>Regular access reviews</li>
                                            </ul>
                                        </div>
                                    </motion.div>
                                </div>

                                {/* Input Area */}
                                <div className="p-6 bg-foreground/[0.02] border-t border-foreground/5">
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="Type your compliance question..."
                                            className="w-full bg-background/50 border border-foreground/10 rounded-2xl py-4 pl-6 pr-14 text-sm focus:outline-none focus:border-[var(--color-accent)]/50 transition-colors"
                                            disabled
                                        />
                                        <div className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[var(--color-accent)] rounded-xl flex items-center justify-center text-white cursor-not-allowed">
                                            <Send size={18} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </section>

                {/* 2. Key Capabilities */}
                <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Instant Guidance",
                                desc: "Get clear answers on specific controls, implementation steps, and documentation requirements without digging through 100-page standards.",
                                icon: Zap,
                                color: "text-amber-500"
                            },
                            {
                                title: "Expert Assistant",
                                desc: "Receive deep, context-aware responses tailored to your specific organizational needs, acting as an extension of your compliance team.",
                                icon: Bot,
                                color: "text-blue-500"
                            },
                            {
                                title: "Accelerate Compliance",
                                desc: "Stop wasting time searching through fragmented forums. Get precise information instantly to keep your ISO 27001 project moving forward.",
                                icon: Search,
                                color: "text-purple-500"
                            }
                        ].map((cap, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="p-10 rounded-[40px] bg-foreground/[0.03] border border-foreground/5 hover:border-[var(--color-accent)]/30 transition-all group"
                            >
                                <div className={`w-14 h-14 bg-foreground/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[var(--color-accent)] group-hover:text-white transition-all ${cap.color}`}>
                                    <cap.icon size={28} />
                                </div>
                                <h3 className="text-2xl font-bold text-[var(--color-text)] mb-4">{cap.title}</h3>
                                <p className="text-[var(--color-secondary-surface)] text-lg leading-relaxed">
                                    {cap.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 3. Deep Features Grid */}
                <section className="py-24 bg-foreground/[0.02]">
                    <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-6 tracking-tight">Intelligence at Every Stage</h2>
                        <p className="text-xl text-[var(--color-secondary-surface)] max-w-3xl mx-auto">
                            Ask ISMS covers the entire ISO 27001 lifecycle, from initial gap assessment to final certification audit.
                        </p>
                    </div>

                    <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
                        {[
                            {
                                title: "Control Insights",
                                desc: "Understand what 'Annex A' controls actually mean for your business. Ask ISMS translates complex regulatory language into actionable tasks.",
                                details: ["Clause 4-10 Analysis", "Annex A Control Mapping", "Risk Assessment Guidance"]
                            },
                            {
                                title: "Implementation Strategy",
                                desc: "Get step-by-step roadmaps for deploying new security measures. Know exactly where to start and what documentation is mandatory.",
                                details: ["Step-by-step Roadmaps", "Mandatory Document Lists", "SoA Development"]
                            },
                            {
                                title: "Audit Preparation",
                                desc: "Prepare your team for Stage 1 and Stage 2 audits. Understand common pitfalls and how to demonstrate compliance effectively.",
                                details: ["Internal Audit Prep", "NC Resolution Help", "Mock Interview Q&A"]
                            },
                            {
                                title: "Continuous Governance",
                                desc: "Keep your ISMS alive. Get advice on management reviews, continuous improvement, and evolving security landscape updates.",
                                details: ["Management Review Advice", "KPI & Metric Design", "Version Migration (2013 to 2022)"]
                            }
                        ].map((feature, idx) => (
                            <div key={idx} className="flex gap-8 group">
                                <div className="w-1.5 h-auto bg-foreground/5 rounded-full overflow-hidden shrink-0">
                                    <div className="w-full h-0 bg-[var(--color-accent)] group-hover:h-full transition-all duration-500" />
                                </div>
                                <div>
                                    <h4 className="text-2xl font-bold text-[var(--color-text)] mb-4">{feature.title}</h4>
                                    <p className="text-[var(--color-secondary-surface)] mb-6 text-lg leading-relaxed">{feature.desc}</p>
                                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                                        {feature.details.map((d, i) => (
                                            <div key={i} className="flex items-center gap-2 text-sm font-semibold text-[var(--color-text)]/60">
                                                <div className="w-1 h-1 rounded-full bg-[var(--color-accent)]" />
                                                {d}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 4. CTA Section */}
                <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
                    <div className="relative rounded-3xl sm:rounded-[50px] overflow-hidden border border-foreground/10 p-6 sm:p-12 md:p-16 lg:p-24 group">
                        <div className="absolute inset-0 bg-background/50 backdrop-blur-3xl z-0" />
                        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[var(--color-accent)]/5 blur-[120px] rounded-full -z-10 group-hover:bg-[var(--color-accent)]/10 transition-colors duration-1000" />

                        <div className="relative z-10">
                            <motion.div
                                whileInView={{ scale: [1, 1.05, 1] }}
                                transition={{ repeat: Infinity, duration: 4 }}
                                className="w-16 h-16 sm:w-20 sm:h-20 bg-[var(--color-accent)] rounded-2xl sm:rounded-3xl mx-auto flex items-center justify-center text-white shadow-2xl shadow-[var(--color-accent)]/40 mb-8 sm:mb-10"
                            >
                                <Sparkles size={32} className="sm:w-10 sm:h-10" />
                            </motion.div>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[var(--color-text)] mb-6 sm:mb-8 tracking-tighter leading-tight">
                                Stop Searching.<br />Start <span className="text-[var(--color-accent)]">Asking.</span>
                            </h2>
                            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[var(--color-secondary-surface)] max-w-2xl mx-auto mb-8 sm:mb-12 font-medium px-2">
                                Experience the power of a world-class ISO 27001 auditor at your fingertips, 24/7.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-stretch sm:items-center">
                                <Link href="/contact" className="w-full sm:w-auto">
                                    <Button size="lg" className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 rounded-2xl text-base sm:text-lg font-bold shadow-2xl shadow-[var(--color-accent)]/20" variant="primary-slide">
                                        Start Free Chat
                                    </Button>
                                </Link>
                                <Link href="/schedule-demo" className="w-full sm:w-auto">
                                    <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 rounded-2xl text-base sm:text-lg font-semibold border-foreground/10 hover:bg-foreground/5 backdrop-blur-md">
                                        Book Enterprise Demo
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </>
    );
}
