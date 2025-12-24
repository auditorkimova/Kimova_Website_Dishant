"use client";

import React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";
import { Building2, Mail, Globe, Scale } from "lucide-react";

export default function ImpressumPage() {
    const { scrollYProgress } = useScroll();
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

    return (
        <>
            <Header />
            <main className="min-h-screen bg-[var(--color-surface)] selection:bg-[var(--color-accent)] selection:text-white">

                {/* 1. Hero Section */}
                <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/gallery/image2.jpg"
                            alt="Legal Disclosure"
                            fill
                            className="object-cover opacity-60 dark:opacity-40"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-surface)]/20 via-[var(--color-surface)]/60 to-[var(--color-surface)]"></div>

                        {/* Futuristic Backdrop Elements */}
                        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-[var(--color-accent)]/10 blur-[150px] rounded-full animate-pulse" />
                        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />

                        {/* Grid Pattern */}
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-text)_0.03,transparent_1px),linear-gradient(to_bottom,var(--color-text)_0.03,transparent_1px)] bg-[size:40px_40px] opacity-[0.2] dark:opacity-100" />
                    </div>

                    <motion.div
                        style={{ opacity, scale }}
                        className="relative z-10 text-center px-4 max-w-7xl mx-auto"
                    >
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tighter text-[var(--color-text)] mb-6"
                        >
                            Legal <span className="text-[var(--color-accent)]">Disclosure</span>
                        </motion.h1>
                        <p className="text-xl md:text-2xl text-[var(--color-secondary-surface)] font-medium">
                            Impressum & Company Information
                        </p>
                    </motion.div>
                </section>

                {/* 2. Content Section */}
                <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="prose prose-lg dark:prose-invert prose-headings:text-[var(--color-text)] prose-p:text-[var(--color-secondary-surface)] prose-strong:text-[var(--color-text)]"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 flex items-center justify-center text-[var(--color-accent)] flex-shrink-0">
                                        <Building2 size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">Company Name</h3>
                                        <p>Kimova AI OÜ</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 flex items-center justify-center text-[var(--color-accent)] flex-shrink-0">
                                        <Globe size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">Registered Office</h3>
                                        <p>Harju maakond, Tallinn,<br />Lasnamäe linnaosa, Lõõtsa tn 5-11,<br />11415 Estonia</p>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 flex items-center justify-center text-[var(--color-accent)] flex-shrink-0">
                                        <Scale size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">Registration Details</h3>
                                        <p>Register Court: Harju County Court registration department (Harju Maakohtu registriosakond)</p>
                                        <p>Register Number: 16986492</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 flex items-center justify-center text-[var(--color-accent)] flex-shrink-0">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">Contact</h3>
                                        <p>Email: <a href="mailto:info@kimova.ai" className="text-[var(--color-accent)] hover:underline">info@kimova.ai</a></p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="border-t border-foreground/10 pt-12">
                            <h3>Professional Representation</h3>
                            <p>
                                Kimova AI is the leading AI tool for auditing and automating ISO 27001 and ISO 42001 compliance.
                                Our platform offers:
                            </p>
                            <ul>
                                <li>TurboAudit for automated gap analysis.</li>
                                <li>AI Policy Analyzer.</li>
                                <li>AI AuditScribe.</li>
                                <li>Ask ISMS and Ask AIMS for expert guidance and AI governance.</li>
                            </ul>

                            <h3>Disclaimer</h3>
                            <p>
                                The information provided on this website is for general informational purposes only.
                                While we strive to keep the information up to date and correct, we make no representations
                                or warranties of any kind, express or implied, about the completeness, accuracy, reliability,
                                suitability or availability with respect to the website or the information, products,
                                services, or related graphics contained on the website for any purpose.
                            </p>
                        </div>
                    </motion.div>
                </section>

                <Footer />
            </main>
        </>
    );
}
