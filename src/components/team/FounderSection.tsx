"use client";

import React from "react";
import Image from "next/image";
import { m } from "framer-motion";
import { Cpu, ShieldAlert, Users, Command, Linkedin, Twitter, Github, Mail } from "lucide-react";

export const FounderSection = () => {
    return (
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
                            <m.div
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
                            </m.div>
                        ))}
                    </div>
                </div>

                {/* Profile Column */}
                <div className="lg:col-span-7 flex justify-center lg:justify-end">
                    <m.div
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
                    </m.div>
                </div>
            </div>
        </section>
    );
};
