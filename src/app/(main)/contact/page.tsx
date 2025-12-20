"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";
import { ContactForm } from "@/components/ui/ContactForm";
import { Mail, MapPin, Phone, MessageSquare, Twitter, Linkedin, Github } from "lucide-react";

export default function ContactPage() {
    const { scrollYProgress } = useScroll();
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

    return (
        <>
            <Header />
            <main className="min-h-screen bg-[var(--color-surface)] selection:bg-[var(--color-accent)] selection:text-white">

                {/* 1. Hero Section */}
                <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/gallery/contact-hero.png"
                            alt="Contact Kimova AI"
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
                        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
                    >
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="text-6xl md:text-8xl font-bold tracking-tighter text-[var(--color-text)] mb-6"
                        >
                            Get in <span className="text-[var(--color-accent)]">Touch</span>.
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                            className="text-xl md:text-2xl text-[var(--color-secondary-surface)] font-medium max-w-2xl mx-auto"
                        >
                            Have questions about AI audits or compliance? Our team of experts is here to help you navigate the future of AI governance.
                        </motion.p>
                    </motion.div>
                </section>

                {/* 2. Contact Grid */}
                <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 -mt-20">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

                        {/* Contact Info (Left - 2 Cols) */}
                        <div className="lg:col-span-2 space-y-10">
                            <div>
                                <h2 className="text-3xl font-bold text-[var(--color-text)] mb-6">Contact Information</h2>
                                <p className="text-[var(--color-secondary-surface)] text-lg mb-8">
                                    Fill out the form and our team will get back to you within 24 hours.
                                </p>
                            </div>

                            <div className="space-y-6">
                                {/* Email */}
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-[var(--color-accent)]/10 rounded-2xl flex items-center justify-center shrink-0 text-[var(--color-accent)]">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-semibold text-[var(--color-secondary-surface)] uppercase tracking-wider mb-1">Email Us</h4>
                                        <p className="text-lg font-medium text-[var(--color-text)]">hello@kimova.ai</p>
                                    </div>
                                </div>

                                {/* Phone */}
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-[var(--color-accent)]/10 rounded-2xl flex items-center justify-center shrink-0 text-[var(--color-accent)]">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-semibold text-[var(--color-secondary-surface)] uppercase tracking-wider mb-1">Call Us</h4>
                                        <p className="text-lg font-medium text-[var(--color-text)]">+1 (555) 123-4567</p>
                                    </div>
                                </div>

                                {/* Location */}
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-[var(--color-accent)]/10 rounded-2xl flex items-center justify-center shrink-0 text-[var(--color-accent)]">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-semibold text-[var(--color-secondary-surface)] uppercase tracking-wider mb-1">Location</h4>
                                        <p className="text-lg font-medium text-[var(--color-text)]">
                                            123 AI Boulevard, Silicon Valley<br />
                                            California, USA
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div className="pt-8">
                                <h4 className="text-sm font-semibold text-[var(--color-secondary-surface)] uppercase tracking-wider mb-6">Follow Our Journey</h4>
                                <div className="flex gap-4">
                                    {[
                                        { icon: Linkedin, href: "#", name: "LinkedIn" },
                                        { icon: Twitter, href: "#", name: "Twitter" },
                                        { icon: Github, href: "#", name: "GitHub" },
                                        { icon: MessageSquare, href: "#", name: "Discord" }
                                    ].map((social) => (
                                        <a
                                            key={social.name}
                                            href={social.href}
                                            className="w-12 h-12 bg-foreground/[0.05] hover:bg-[var(--color-accent)]/20 hover:text-[var(--color-accent)] border border-foreground/10 rounded-2xl flex items-center justify-center transition-all duration-300 group"
                                            aria-label={social.name}
                                        >
                                            <social.icon size={20} className="transition-transform group-hover:scale-110" />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Contact Form (Right - 3 Cols) */}
                        <div className="lg:col-span-3">
                            <ContactForm />
                        </div>
                    </div>
                </section>

                {/* 3. Map / CTA Section */}
                <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <div className="rounded-[40px] overflow-hidden bg-[var(--color-secondary)]/5 border border-foreground/5 p-12 md:p-20 text-center relative">
                        {/* Subtle Background Glow */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[var(--color-accent)]/5 blur-[120px] rounded-full pointer-events-none" />

                        <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-8 tracking-tight">
                            Ready to secure your <br /><span className="text-[var(--color-accent)]">AI future?</span>
                        </h2>
                        <p className="text-xl text-[var(--color-secondary-surface)] max-w-2xl mx-auto mb-10">
                            Join hundreds of enterprises that trust Kimova AI for their compliance and auditing needs.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/schedule-demo">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-10 py-5 bg-[var(--color-accent)] text-white font-bold rounded-2xl shadow-xl shadow-[var(--color-accent)]/20 hover:brightness-110 transition-all"
                                >
                                    Schedule a Demo
                                </motion.button>
                            </Link>
                            <Link href="/contact">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-10 py-5 bg-foreground/[0.05] text-[var(--color-text)] font-semibold border border-foreground/10 rounded-2xl hover:bg-foreground/[0.08] transition-all"
                                >
                                    View Documentation
                                </motion.button>
                            </Link>
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </>
    );
}
