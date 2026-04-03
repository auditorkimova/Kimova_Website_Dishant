"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { m, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button/Button";
import { MessageSquare, Bot, Zap } from "lucide-react";

export const HeroSection = () => {
    const { scrollYProgress } = useScroll();
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

    return (
        <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden pt-25">
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/gallery/image4.jpg"
                    alt="Ask Agents AI"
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

            <m.div
                style={{ opacity, scale }}
                className="relative z-10 w-full max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
                <m.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-[var(--color-text)] mb-4 leading-[1.1]">
                        Your AI Companion for <span className="text-[var(--color-accent)]">Compliance</span>.
                    </h1>
                    <p className="text-lg md:text-xl text-[var(--color-secondary-surface)] font-medium max-w-xl mb-8 leading-relaxed">
                        Get instant, context-aware answers to complex compliance questions, control requirements, and implementation strategies — across any framework or standard.
                    </p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 text-[var(--color-accent)] text-sm font-semibold mb-6">
                        <Bot size={16} /> 24/7 Compliance Expert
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
                </m.div>

                {/* Mock Chat Interface */}
                <m.div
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
                                    <p className="font-bold text-[var(--color-text)]">Ask Agents</p>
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
                                    Hello! I&apos;m your compliance expert. How can I assist with your compliance journey today?
                                </div>
                            </div>
                            <div className="flex justify-end">
                                <div className="max-w-[80%] p-4 rounded-2xl bg-[var(--color-accent)] text-white text-sm shadow-lg shadow-[var(--color-accent)]/10 font-medium">
                                    What are the key requirements for a data retention policy?
                                </div>
                            </div>
                            <m.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.5 }}
                                className="flex justify-start"
                            >
                                <div className="max-w-[85%] p-5 rounded-2xl bg-foreground/5 border border-foreground/10 text-[var(--color-text)] text-sm leading-relaxed shadow-sm">
                                    <p className="font-bold text-[var(--color-accent)] mb-2 flex items-center gap-2">
                                        <Zap size={14} /> Expert Analysis:
                                    </p>
                                    A robust data retention policy should be aligned with applicable regulations and business needs. Key elements include:
                                    <ul className="mt-3 space-y-1.5 list-disc pl-4 opacity-80">
                                        <li>Defined retention periods per data category</li>
                                        <li>Secure disposal & destruction procedures</li>
                                        <li>Legal & regulatory compliance mapping</li>
                                        <li>Regular policy review cycle</li>
                                    </ul>
                                </div>
                            </m.div>
                        </div>
                    </div>
                </m.div>
            </m.div>
        </section>
    );
};
