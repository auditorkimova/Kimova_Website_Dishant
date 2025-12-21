"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";
import { Button } from "@/components/ui/Button/Button";
import {
    FileText,
    Search,
    Lightbulb,
    Layers,
    ShieldCheck,
    CheckCircle2,
    UploadCloud,
    MousePointer2,
    RefreshCw,
    BarChart2,
    Cpu
} from "lucide-react";

export default function PolicyAnalyserPage() {
    const { scrollYProgress } = useScroll();
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

    return (
        <>
            <Header />
            <main className="min-h-screen bg-[var(--color-surface)] selection:bg-[var(--color-accent)] selection:text-white">

                {/* 1. Hero Section (Banner Image + Premium CSS Background) */}
                <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/gallery/ai-audit-hero.png"
                            alt="Policy Analyser Hero"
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
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 text-[var(--color-accent)] text-sm font-semibold mb-8">
                            <FileText size={16} /> AI-Powered Policy Analysis
                        </div>
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="text-6xl md:text-8xl font-bold tracking-tighter text-[var(--color-text)] mb-6 leading-[1.1]"
                        >
                            Master Your <span className="text-[var(--color-accent)]">Compliance Policies</span>.
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                            className="text-xl md:text-2xl text-[var(--color-secondary-surface)] font-medium max-w-3xl mx-auto"
                        >
                            Instantly analyze policy content to identify gaps, weaknesses, and non-conformities against ISO 27001, ISO 42001, and global standards.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                            className="mt-10 flex flex-wrap justify-center gap-4"
                        >
                            <Button variant="primary-slide" size="lg" className="rounded-2xl h-14 px-8 text-lg shadow-xl shadow-[var(--color-accent)]/20">
                                Analyze My First Policy
                            </Button>
                            <Button variant="outline" size="lg" className="rounded-2xl h-14 px-8 text-lg border-foreground/10 hover:bg-foreground/5">
                                View Sample Report
                            </Button>
                        </motion.div>
                    </motion.div>
                </section>

                {/* 2. Key Capabilities (Bento Grid) */}
                <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-6 tracking-tight">AI-Driven Policy Intelligence</h2>
                        <p className="text-xl text-[var(--color-secondary-surface)] max-w-2xl mx-auto">
                            Our intelligent engine understands context and intent, not just keywords.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            {
                                title: "In-Depth Analysis",
                                desc: "Evaluates policies against best practices and specific compliance requirements with deep context awareness.",
                                icon: Search,
                                accent: "blue"
                            },
                            {
                                title: "Actionable Recommendations",
                                desc: "Receive specific, practical suggestions to strengthen effectiveness and address potential weaknesses.",
                                icon: Lightbulb,
                                accent: "yellow"
                            },
                            {
                                title: "Automated Mapping",
                                desc: "Instantly link policy statements to controls like ISO 27001, NIST CSF, and EU AI Act.",
                                icon: Layers,
                                accent: "purple"
                            },
                            {
                                title: "Clarity & Rephrasing",
                                desc: "Get suggestions to improve wording, remove ambiguity, and ensure perfect consistency.",
                                icon: RefreshCw,
                                accent: "green"
                            }
                        ].map((cap, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -5 }}
                                className="p-8 rounded-[32px] bg-foreground/[0.03] border border-foreground/5 transition-all group"
                            >
                                <div className="w-12 h-12 bg-foreground/5 rounded-2xl flex items-center justify-center text-[var(--color-text)] mb-8 group-hover:bg-[var(--color-accent)] group-hover:text-white transition-all">
                                    <cap.icon size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-[var(--color-text)] mb-4">{cap.title}</h3>
                                <p className="text-[var(--color-secondary-surface)] leading-relaxed">
                                    {cap.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 3. How It Works (Visual Steps) */}
                <section className="py-24 bg-foreground/[0.02]">
                    <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                            <div>
                                <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-10 tracking-tight">From Upload to Optimization</h2>
                                <div className="space-y-8">
                                    {[
                                        { title: "Upload Policy", desc: "Securely upload your document (Word, PDF, Text) to the TurboAudit platform.", icon: UploadCloud },
                                        { title: "AI Analysis", desc: "Our engine evaluates content, structure, and alignment against target standards.", icon: Cpu },
                                        { title: "Review Insights", desc: "Access a detailed report with findings, control maps, and rephrasing suggestions.", icon: BarChart2 },
                                        { title: "Refine & Improve", desc: "Apply actionable insights to update and optimize your policy effortlessly.", icon: CheckCircle2 }
                                    ].map((step, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: idx * 0.1 }}
                                            className="flex gap-6 group"
                                        >
                                            <div className="w-12 h-12 rounded-full bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 flex items-center justify-center shrink-0 text-[var(--color-accent)] font-bold group-hover:bg-[var(--color-accent)] group-hover:text-white transition-all">
                                                {idx + 1}
                                            </div>
                                            <div>
                                                <h4 className="text-xl font-bold text-[var(--color-text)] mb-2">{step.title}</h4>
                                                <p className="text-[var(--color-secondary-surface)]">{step.desc}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                            <div className="relative">
                                <div className="aspect-square bg-gradient-to-br from-[var(--color-accent)]/20 to-blue-600/20 rounded-[60px] blur-[80px] absolute inset-0 -z-10" />
                                <div className="bg-background/80 backdrop-blur-xl border border-foreground/10 rounded-[40px] p-8 shadow-2xl overflow-hidden relative">
                                    {/* Mock Interface */}
                                    <div className="flex items-center gap-2 mb-8 border-b border-foreground/5 pb-4">
                                        <div className="w-3 h-3 rounded-full bg-red-500/50" />
                                        <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                                        <div className="w-3 h-3 rounded-full bg-green-500/50" />
                                        <div className="ml-4 text-xs text-foreground/40 font-mono">policy_eval_v2.ts</div>
                                    </div>
                                    <div className="space-y-4 font-mono text-sm">
                                        <div className="text-green-500/80">&gt; Scanning document...</div>
                                        <div className="text-[var(--color-text)]/60">Section 4.2 identified: &quot;Access Control&quot;</div>
                                        <div className="text-yellow-500/80">! Warning: Ambiguous phrasing in sentence 3.</div>
                                        <div className="text-blue-500/80">+ ISO 27001 Mapping: A.9.1.1, A.9.1.2</div>
                                        <div className="mt-8 p-4 bg-foreground/5 rounded-xl border border-foreground/10">
                                            <span className="text-[var(--color-accent)] font-bold">Suggestion:</span> Replace &quot;as soon as possible&quot; with &quot;within 24 hours&quot; to meet compliance SLAs.
                                        </div>
                                    </div>
                                    <motion.div
                                        animate={{ y: [0, -10, 0] }}
                                        transition={{ repeat: Infinity, duration: 3 }}
                                        className="absolute bottom-10 right-10 bg-[var(--color-accent)] p-3 rounded-2xl shadow-xl shadow-[var(--color-accent)]/20"
                                    >
                                        <MousePointer2 size={24} className="text-white" />
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 4. Who Benefits? */}
                <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-6 tracking-tight">Transforming the Policy Lifecycle</h2>
                        <p className="text-xl text-[var(--color-secondary-surface)]">Empowering teams to ship quality policies faster.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            { title: "Auditors", desc: "Accelerate reviews, verify control adequacy instantly.", icon: ShieldCheck },
                            { title: "Security Teams", desc: "Improve policy clarity, effectiveness, and enforceability.", icon: Layers },
                            { title: "Certification Seekers", desc: "Streamline development for ISMS (ISO 27001) and AIMS (ISO 42001).", icon: Sparkles },
                            { title: "Compliance Managers", desc: "Ensure perfect alignment with ISO, NIST, SOC 2, and GDPR.", icon: BarChart2 }
                        ].map((benefit, idx) => (
                            <div key={idx} className="flex gap-6 p-8 rounded-3xl bg-foreground/[0.03] hover:bg-foreground/[0.05] transition-colors border border-foreground/5">
                                <div className="w-14 h-14 bg-[var(--color-accent)]/10 rounded-2xl flex items-center justify-center shrink-0 text-[var(--color-accent)]">
                                    <benefit.icon size={28} />
                                </div>
                                <div>
                                    <h4 className="text-2xl font-bold text-[var(--color-text)] mb-2">{benefit.title}</h4>
                                    <p className="text-lg text-[var(--color-secondary-surface)] leading-relaxed">{benefit.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 5. CTA Section - Redesigned to be glassy */}
                <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <div className="relative rounded-3xl sm:rounded-[50px] overflow-hidden border border-foreground/10 p-6 sm:p-12 md:p-16 lg:p-24 text-center group">
                        <div className="absolute inset-0 bg-background/50 backdrop-blur-3xl z-0" />
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[var(--color-accent)]/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-[var(--color-accent)]/10 transition-colors" />
                        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-600/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2" />

                        <div className="relative z-10">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[var(--color-text)] mb-6 sm:mb-8 tracking-tighter leading-tight">
                                Stop Reviewing <br className="hidden sm:block" />Start <span className="text-[var(--color-accent)]">Optimizing.</span>
                            </h2>
                            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[var(--color-secondary-surface)] max-w-3xl mx-auto mb-8 sm:mb-12 font-medium px-2">
                                Ready to witness the power of AI Policy Analysis? Join hundreds of organizations moving to automated governance.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-stretch sm:items-center">
                                <Link href="/schedule-demo" className="w-full sm:w-auto">
                                    <Button size="lg" className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 rounded-2xl text-base sm:text-lg font-bold shadow-2xl shadow-[var(--color-accent)]/20" variant="primary-slide">
                                        Book Personalized Demo
                                    </Button>
                                </Link>
                                <Link href="/contact" className="w-full sm:w-auto">
                                    <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 rounded-2xl text-base sm:text-lg font-semibold border-foreground/10 hover:bg-foreground/5 backdrop-blur-md">
                                        Talk to an Expert
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

            </main >
            <Footer />
        </>
    );
}

// Re-using Sparkles icon which I missed in imports but it was in a benefit item map
const Sparkles = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
        <path d="M5 3v4" />
        <path d="M19 17v4" />
        <path d="m3 5 2 2" />
        <path d="m17 19 2 2" />
    </svg>
);
