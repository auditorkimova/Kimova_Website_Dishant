"use client";

import React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";
import { UserX } from "lucide-react";

export default function DoNotSellPage() {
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
                            src="/images/gallery/image3.jpg"
                            alt="Data Privacy Rights"
                            fill
                            className="object-cover opacity-60 dark:opacity-40"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-surface)]/20 via-[var(--color-surface)]/60 to-[var(--color-surface)]"></div>

                        {/* Futuristic Backdrop Elements */}
                        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[var(--color-accent)]/10 blur-[150px] rounded-full animate-pulse" />
                        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />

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
                            Your Data <span className="text-[var(--color-accent)]">Rights</span>
                        </motion.h1>
                        <p className="text-xl md:text-2xl text-[var(--color-secondary-surface)] font-medium">
                            Do Not Sell/Share My Personal Information.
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
                        <h3>Your Right to Opt-Out</h3>
                        <p>
                            At Kimova AI, we respect your privacy. We do not sell your personal information to third parties
                            for monetary compensation. However, we may share information with service providers to help
                            us operate our services, which may be considered a &quot;sale&quot; or &quot;sharing&quot; under
                            certain state laws like the CCPA.
                        </p>

                        <div className="my-12 p-8 rounded-[40px] bg-foreground/[0.03] border border-foreground/10 flex flex-col items-center text-center">
                            <UserX className="w-16 h-16 text-[var(--color-accent)] mb-6" />
                            <h3 className="m-0 mb-4">Exercise Your Opt-Out</h3>
                            <p className="mb-0">
                                To exercise your right to opt-out of the &quot;sale&quot; or &quot;sharing&quot; of your
                                personal information, please contact us at:
                            </p>
                            <a href="mailto:privacy@kimova.ai" className="text-2xl font-bold text-[var(--color-accent)] mt-4 hover:underline">
                                privacy@kimova.ai
                            </a>
                        </div>

                        <h3>What This Means</h3>
                        <p>
                            By opting out:
                        </p>
                        <ul>
                            <li>We will no longer share your personal information with analytics and advertising partners for their own commercial use.</li>
                            <li>Please note that essential service providers (like our secure cloud storage) will still receive necessary data to perform their functions.</li>
                        </ul>

                        <h3>Data Verification</h3>
                        <p>
                            We may need to verify your identity before processing your request. This is for your
                            security and the protection of your personal information.
                        </p>
                    </motion.div>
                </section>

                <Footer />
            </main >
        </>
    );
}
