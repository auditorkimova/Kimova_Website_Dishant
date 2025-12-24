"use client";

import React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";
import { ShieldAlert, ShieldCheck } from "lucide-react";

export default function PrivacyPolicyPage() {
    const { scrollYProgress } = useScroll();
    const opacityHero = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
    const scaleHero = useTransform(scrollYProgress, [0, 0.1], [1, 0.95]);

    return (
        <>
            <Header />
            <main className="min-h-screen bg-[var(--color-surface)] selection:bg-[var(--color-accent)] selection:text-white">

                <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/gallery/image1.jpg"
                            alt="Privacy and Data Protection"
                            fill
                            className="object-cover opacity-60 dark:opacity-40"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-surface)]/20 via-[var(--color-surface)]/60 to-[var(--color-surface)]"></div>

                        {/* Futuristic Backdrop Elements */}
                        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-[var(--color-accent)]/10 blur-[150px] rounded-full animate-pulse" />
                        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[150px] rounded-full" />

                        {/* Grid Pattern */}
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-text)_0.03,transparent_1px),linear-gradient(to_bottom,var(--color-text)_0.03,transparent_1px)] bg-[size:40px_40px] opacity-[0.2] dark:opacity-100" />
                    </div>

                    <motion.div
                        style={{ opacity: opacityHero, scale: scaleHero }}
                        className="relative z-10 text-center px-4 max-w-7xl mx-auto"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 text-[var(--color-accent)] text-sm font-semibold mb-8">
                            <ShieldCheck size={16} /> ISO 27001 Certified Protection
                        </div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tighter text-[var(--color-text)] mb-6"
                        >
                            Privacy <span className="text-[var(--color-accent)]">Policy</span>
                        </motion.h1>
                        <p className="text-xl md:text-2xl text-[var(--color-secondary-surface)] font-medium">
                            How we protect your data in the age of AI.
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
                        className="prose prose-lg dark:prose-invert prose-headings:text-[var(--color-text)] prose-p:text-[var(--color-secondary-surface)] prose-strong:text-[var(--color-text)] prose-li:text-[var(--color-secondary-surface)]"
                    >
                        <h3>Introduction</h3>
                        <p>
                            Your privacy and the security of your data are critically important to us at Kimova AI (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;).
                            This Privacy Policy explains what information we collect, how we use and protect it, and your rights
                            regarding your data when you use our website and services, including TurboAudit, Ask ISMS, and Ask AIMS.
                        </p>

                        <h3>1. Information We Collect</h3>
                        <p>To provide and improve our services, we collect several types of information from you:</p>

                        <ul className="list-none pl-0 space-y-8">
                            <li>
                                <h4>1.1. Account & Contact Information</h4>
                                <ul>
                                    <li>When you register, we collect your name, email address, phone number, and job title.</li>
                                    <li>We also collect your company&apos;s name, address, size, and industry to tailor our services.</li>
                                </ul>
                            </li>

                            <li>
                                <h4>1.2. Audit Data (Your Sensitive Information)</h4>
                                <p>
                                    To perform an audit, you provide us with sensitive information about your organization&apos;s security.
                                    This is your most confidential data, and we treat it with the highest level of care. This data includes:
                                </p>
                                <ul>
                                    <li>Security policies, procedures, and network diagrams.</li>
                                    <li>Risk assessments, asset inventories, and incident reports.</li>
                                    <li>Access control records and other compliance-related documentation.</li>
                                </ul>
                                <p>This data is used exclusively to perform the audit and is never used for any other purpose.</p>
                            </li>

                            <li>
                                <h4>1.3. Payment Information</h4>
                                <p>
                                    When you purchase a service, we collect payment information. This is handled securely by our payment gateway providers.
                                    We do not store your full credit card number. We only store basic details like the cardholder&apos;s name,
                                    expiry date, and the last four digits for billing purposes.
                                </p>
                            </li>
                        </ul>

                        <h3>2. How We Use Your Information</h3>
                        <ul>
                            <li><strong>To Provide Our Services:</strong> We use your Audit Data to conduct audits, perform gap assessments, and generate reports.</li>
                            <li><strong>To Manage Your Account:</strong> We use your contact and payment information for billing and account management.</li>
                            <li><strong>To Improve Our Platform:</strong> We analyze usage data to fix issues and develop new features.</li>
                            <li><strong>To Meet Legal Obligations:</strong> We may use your information to comply with regulatory requirements.</li>
                        </ul>

                        <h3>3. Data Storage & Security</h3>
                        <p>
                            We take the security of your data extremely seriously. All your data, especially sensitive Audit Data,
                            is stored in an encrypted format on secure cloud infrastructure provided by Firebase and Google Cloud.
                            We implement robust security measures, including strict access controls and regular security reviews.
                        </p>

                        <h3>4. Data Retention</h3>
                        <p>
                            We retain your data for 3 months after you delete your account. After this period, it is permanently
                            deleted from our systems, unless we are required by law to retain it for a longer period.
                        </p>

                        <h3>5. Your Rights</h3>
                        <p>You have the right to:</p>
                        <ul>
                            <li>Access and correct your personal information at any time.</li>
                            <li>Request deletion of your account and all associated data.</li>
                        </ul>
                        <p>To exercise these rights, please contact our Data Protection Officer at <a href="mailto:dpo@kimova.ai" className="text-[var(--color-accent)]">dpo@kimova.ai</a>.</p>

                        <div className="mt-16 p-8 rounded-3xl bg-blue-500/5 border border-blue-500/10 flex items-center gap-6">
                            <ShieldAlert className="w-12 h-12 text-blue-500 flex-shrink-0" />
                            <div>
                                <h4 className="m-0 text-lg font-bold">Data Sovereignty</h4>
                                <p className="m-0 text-sm opacity-80 leading-relaxed">
                                    Kimova AI ensures all data remains within sovereign borders as requested, maintaining
                                    compliance with GDPR and local data protection laws.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </section>

                <Footer />
            </main>
        </>
    );
}
