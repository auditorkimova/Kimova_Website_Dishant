"use client";

import React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";
import { ShieldCheck } from "lucide-react";

export default function TermsOfUsePage() {
    const { scrollYProgress } = useScroll();
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

    return (
        <>
            <Header />
            <main className="min-h-screen bg-[var(--color-surface)] selection:bg-[var(--color-accent)] selection:text-white">

                {/* 1. Hero Section */}
                <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-20">
                    <div className="absolute inset-0 z-0 ">
                        <Image
                            src="/images/gallery/image2.jpg"
                            alt="Terms of Use"
                            fill
                            className="object-cover opacity-60 dark:opacity-40"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-surface)]/20 via-[var(--color-surface)]/60 to-[var(--color-surface)]"></div>

                        {/* Futuristic Backdrop Elements */}
                        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-[var(--color-accent)]/10 blur-[150px] rounded-full animate-pulse" />
                        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />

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
                            Terms of <span className="text-[var(--color-accent)]">Use</span>
                        </motion.h1>
                        <p className="text-xl md:text-2xl text-[var(--color-secondary-surface)] font-medium">
                            Governing the future of AI compliance.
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
                        <h3>Agreement to Terms</h3>
                        <p>
                            By accessing or using Kimova AI, you agree to be bound by these Terms of Use and all
                            applicable laws and regulations. If you do not agree with any of these terms, you
                            are prohibited from using or accessing this site.
                        </p>

                        <h3>Intellectual Property</h3>
                        <p>
                            The content, organization, graphics, design, compilation, and other matters related to
                            Kimova AI are protected under applicable copyrights, trademarks, and other proprietary rights.
                            The copying, redistribution, or use of any such matters is strictly prohibited without
                            our express written permission.
                        </p>

                        <div className="p-8 rounded-3xl bg-[var(--color-accent)]/5 border border-[var(--color-accent)]/10 my-12">
                            <h4 className="flex items-center gap-3 text-[var(--color-accent)]">
                                <ShieldCheck size={20} /> License Information
                            </h4>
                            <p className="text-sm opacity-80 leading-relaxed m-0">
                                User accounts for AI auditing tools are subject to specific licensing agreements.
                                Unauthorized sharing of audit results or platform access is a violation of these terms.
                            </p>
                        </div>

                        <h3>User Conduct</h3>
                        <p>
                            You agree not to:
                        </p>
                        <ul>
                            <li>Use the platform for any unlawful purpose or any purpose prohibited under these Terms.</li>
                            <li>Use the platform in any way that could damage, disable, overburden, or impair the platform.</li>
                        </ul>

                        <h3>Limitation of Liability</h3>
                        <p>
                            In no event shall Kimova AI or its suppliers be liable for any damages arising out
                            of the use or inability to use the materials on Kimova AI&apos;s website.
                        </p>
                    </motion.div>
                </section>

                <Footer />
            </main >
        </>
    );
}
