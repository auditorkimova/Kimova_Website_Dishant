"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";
import { Button } from "@/components/ui/Button/Button";
import {
    Linkedin,
    Twitter,
    Github,
    ExternalLink,
    Mail,
    Sparkles,
    Command,
    Cpu,
    ShieldAlert,
    Users
} from "lucide-react";

export default function TeamPage() {
    const { scrollYProgress } = useScroll();
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

    return (
        <>
            <Header />
            <main className="min-h-screen bg-[var(--color-surface)] selection:bg-[var(--color-accent)] selection:text-white overflow-hidden">

                {/* 1. Creative Hero Section */}
                <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
                    {/* Futuristic Backdrop */}

                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/gallery/image3.jpg"
                            alt="Team Kimova AI"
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

                        {/* Animated Light Beams */}
                        <motion.div
                            animate={{ x: [-500, 500], opacity: [0, 0.5, 0] }}
                            transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                            className="absolute top-1/4 left-1/2 w-[1px] h-[500px] bg-gradient-to-b from-transparent via-[var(--color-accent)] to-transparent blur-[8px]"
                        />
                    </div>

                    <motion.div
                        style={{ opacity, scale }}
                        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground/5 border border-foreground/10 text-[var(--color-text)]/80 text-sm font-semibold mb-10 backdrop-blur-md"
                        >
                            <Sparkles size={16} className="text-[var(--color-accent)]" /> 2025 Visionaries
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-7xl md:text-9xl font-bold tracking-tighter text-[var(--color-text)] mb-8 leading-[1]"
                        >
                            The Minds <br />Behind <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent)] to-blue-400">Kimova</span>.
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl md:text-2xl text-[var(--color-secondary-surface)] max-w-2xl mx-auto font-medium"
                        >
                            A perfect fusion of academic excellence in Artificial Intelligence and deep-rooted domain expertise in global auditing and compliance.
                        </motion.p>
                    </motion.div>

                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-20">
                        <div className="w-[1px] h-16 bg-gradient-to-b from-[var(--color-text)] to-transparent" />
                    </div>
                </section>

                {/* 2. Team Showcase - The Co-Founder Section */}
                <section className="py-32 px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

                        {/* Content Column */}
                        <div className="lg:col-span-5 space-y-12">
                            <div className="space-y-6">
                                <h2 className="text-4xl md:text-6xl font-bold text-[var(--color-text)] tracking-tight leading-[1.1]">
                                    Leading with <br />Academic <span className="text-[var(--color-accent)]">Rigor</span>.
                                </h2>
                                <p className="text-xl text-[var(--color-secondary-surface)] leading-relaxed">
                                    Our technology is built on decades of combined research. We don&apos;t just use AI; we innovate at the intersection of natural and artificial intelligence.
                                </p>
                            </div>

                            <div className="space-y-8">
                                {[
                                    { icon: Cpu, label: "AI & Neural Networks", text: "Expertise in deep learning and advanced reasoning models." },
                                    { icon: ShieldAlert, label: "Risk-Centric Design", text: "Built from the ground up for high-stakes compliance." },
                                    { icon: Users, label: "Customer Focused", text: "Solving real auditor problems with intelligent automation." }
                                ].map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        whileHover={{ x: 10 }}
                                        className="flex gap-6 group"
                                    >
                                        <div className="w-14 h-14 rounded-2xl bg-foreground/5 border border-foreground/10 flex items-center justify-center text-[var(--color-text)]/80 group-hover:bg-[var(--color-accent)] group-hover:text-white transition-all">
                                            <item.icon size={28} />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-[var(--color-text)] mb-1">{item.label}</h4>
                                            <p className="text-[var(--color-secondary-surface)] leading-relaxed">{item.text}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Profile Column */}
                        <div className="lg:col-span-7 flex justify-center lg:justify-end">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="relative group w-full max-w-xl"
                            >
                                {/* Decorative Elements */}
                                <div className="absolute -inset-4 bg-gradient-to-br from-[var(--color-accent)] to-blue-600 rounded-[50px] blur-[80px] opacity-10 group-hover:opacity-20 transition-opacity" />

                                {/* The Card */}
                                <div className="relative bg-foreground/[0.02] dark:bg-white/[0.03] backdrop-blur-3xl border border-foreground/10 dark:border-white/10 rounded-[48px] p-10 md:p-14 overflow-hidden">
                                    <div className="flex flex-col md:flex-row gap-10 items-center md:items-start mb-12">
                                        <div className="relative shrink-0">
                                            <div className="w-40 h-40 rounded-[32px] overflow-hidden border-2 border-[var(--color-accent)] shadow-2xl shadow-[var(--color-accent)]/20 relative">
                                                <Image
                                                    src="/images/team/ceo.jpeg"
                                                    alt="Mohit Vaishnav"
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div className="absolute -bottom-4 -right-4 bg-background/80 backdrop-blur-xl border border-foreground/10 p-3 rounded-2xl text-[var(--color-accent)] shadow-xl">
                                                <Command size={24} />
                                            </div>
                                        </div>
                                        <div className="text-center md:text-left">
                                            <h3 className="text-4xl md:text-5xl font-black text-[var(--color-text)] mb-2 leading-none">Mohit Vaishnav</h3>
                                            <p className="text-lg font-bold text-[var(--color-accent)] uppercase tracking-widest mb-6">Co-Founder & AI Visionary</p>
                                            <div className="flex gap-4 justify-center md:justify-start">
                                                {[Linkedin, Twitter, Github, Mail].map((Icon, i) => (
                                                    <a key={i} href="#" className="w-12 h-12 rounded-xl bg-foreground/5 border border-foreground/10 flex items-center justify-center text-[var(--color-text)]/40 hover:text-white hover:bg-[var(--color-accent)] transition-all">
                                                        <Icon size={20} />
                                                    </a>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <p className="text-xl text-[var(--color-text)]/80 leading-relaxed font-medium italic">
                                            &quot;Our mission is to apply sophisticated AI reasoning to solve real-world compliance problems that were previously unscalable.&quot;
                                        </p>
                                        <hr className="border-foreground/5 dark:border-white/5" />
                                        <div className="space-y-4">
                                            <p className="text-[var(--color-secondary-surface)] leading-relaxed">
                                                Mohit holds a <span className="text-[var(--color-text)]/80 font-bold">Ph.D. in Artificial and Natural Intelligence</span>. He brings deep expertise in developing advanced AI solutions and deep learning models from his research at:
                                            </p>
                                            <div className="flex flex-wrap gap-4 text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
                                                <span className="px-3 py-1.5 bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 rounded-lg">ANITI Toulouse</span>
                                                <span className="px-3 py-1.5 bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 rounded-lg">Brown University</span>
                                                <span className="px-3 py-1.5 bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 rounded-lg">Deep Learning Expert</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* 3. Join Section (Creative CTA) */}
                <section className="py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                    <div className="max-w-7xl mx-auto">
                        <div className="bg-foreground/[0.02] dark:bg-white/[0.03] border border-foreground/10 dark:border-white/10 rounded-[64px] p-16 md:p-32 relative text-center overflow-hidden group">
                            {/* Spinning Orb background */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-[var(--color-accent)]/5 via-blue-500/5 to-transparent blur-[120px] rounded-full pointer-events-none"
                            />

                            <div className="relative z-10">
                                <h2 className="text-5xl md:text-8xl font-black text-[var(--color-text)] mb-10 tracking-tighter leading-tight">
                                    Shaping the <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Future</span> of Compliance.
                                </h2>
                                <p className="text-xl md:text-2xl text-[var(--color-secondary-surface)] max-w-2xl mx-auto mb-16 leading-relaxed">
                                    We&apos;re always looking for brilliant minds in AI and compliance to join our mission.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                                    <Link href="/contact">
                                        <Button size="lg" className="h-20 px-16 rounded-[28px] text-xl font-black shadow-2xl shadow-[var(--color-accent)]/20 hover:scale-105 transition-transform" variant="primary-slide">
                                            View Openings
                                        </Button>
                                    </Link>
                                    <Link href="/contact">
                                        <Button size="lg" variant="outline" className="h-20 px-16 rounded-[28px] text-xl font-bold border-foreground/10 dark:border-white/10 hover:bg-foreground/5 backdrop-blur-xl group">
                                            Contact Team <ExternalLink size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </>
    );
}
