"use client";

import React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";
import { Link2, ShieldCheck, Globe } from "lucide-react";

export default function HyperlinkAgreementPage() {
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
                            alt="Linking and Partnerships"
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
                            Hyperlink <span className="text-[var(--color-accent)]">Agreement</span>
                        </motion.h1>
                        <p className="text-xl md:text-2xl text-[var(--color-secondary-surface)] font-medium">
                            Guidelines for linking to Kimova AI assets.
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
                        <h3>Linking Policy</h3>
                        <p>
                            Kimova AI encourages appropriate links to our website. However, any link to this website
                            must comply with the following rules:
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
                            <div className="p-6 rounded-3xl bg-foreground/[0.03] border border-foreground/5">
                                <Link2 className="w-8 h-8 text-[var(--color-accent)] mb-4" />
                                <h4 className="text-base font-bold mb-2">Direct Links</h4>
                                <p className="text-xs opacity-80 leading-relaxed">
                                    Links should point directly to the Kimova AI homepage or official service pages.
                                </p>
                            </div>
                            <div className="p-6 rounded-3xl bg-foreground/[0.03] border border-foreground/5">
                                <ShieldCheck className="w-8 h-8 text-green-500 mb-4" />
                                <h4 className="text-base font-bold mb-2">No Framing</h4>
                                <p className="text-xs opacity-80 leading-relaxed">
                                    Our content must not be &quot;framed&quot; within another website.
                                </p>
                            </div>
                            <div className="p-6 rounded-3xl bg-foreground/[0.03] border border-foreground/5">
                                <Globe className="w-8 h-8 text-blue-500 mb-4" />
                                <h4 className="text-base font-bold mb-2">Reputation</h4>
                                <p className="text-xs opacity-80 leading-relaxed">
                                    Links must not appear on sites that promote illegal activity or offensive content.
                                </p>
                            </div>
                        </div>

                        <h3>Our Branding</h3>
                        <ul>
                            <li>You may use Kimova AI&apos;s name and logos only in accordance with our Brand Guidelines.</li>
                            <li>Unauthorized use of our trademarks as meta keywords or hidden text is strictly prohibited.</li>
                        </ul>

                        <h3>Termination of Permission</h3>
                        <p>
                            Kimova AI reserves the right to terminate permission to link to this website at any time.
                            If we request the removal of a link, you agree to do so immediately.
                        </p>
                    </motion.div>
                </section>

                <Footer />
            </main>
        </>
    );
}
