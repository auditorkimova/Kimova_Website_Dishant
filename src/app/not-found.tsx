// src/app/not-found.tsx
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";
import { Button } from "@/components/ui/Button/Button";
import { Home, ArrowLeft, Search, AlertTriangle } from "lucide-react";

export default function NotFound() {
    const [particles, setParticles] = React.useState<Array<{ left: string; top: string; duration: number; delay: number }>>([]);

    React.useEffect(() => {
        setParticles(
            [...Array(20)].map(() => ({
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                duration: 3 + Math.random() * 2,
                delay: Math.random() * 2,
            }))
        );
    }, []);

    return (
        <>
            <Header />
            <main className="min-h-screen bg-[var(--color-surface)] flex items-center justify-center relative overflow-hidden pt-20">
                {/* Animated Background Elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {/* Gradient Orbs */}
                    <motion.div
                        className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--color-accent)]/20 rounded-full blur-3xl"
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.5, 0.3],
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                    <motion.div
                        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"
                        animate={{
                            scale: [1.2, 1, 1.2],
                            opacity: [0.5, 0.3, 0.5],
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 1,
                        }}
                    />

                    {/* Floating Particles */}
                    {particles.map((p, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-2 h-2 bg-[var(--color-accent)]/30 rounded-full"
                            style={{
                                left: p.left,
                                top: p.top,
                            }}
                            animate={{
                                y: [0, -30, 0],
                                opacity: [0, 1, 0],
                            }}
                            transition={{
                                duration: p.duration,
                                repeat: Infinity,
                                delay: p.delay,
                            }}
                        />
                    ))}
                </div>

                {/* Main Content */}
                <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    {/* 404 Illustration */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-8"
                    >
                        {/* Large 404 Text with Creative Styling */}
                        <div className="relative inline-block">
                            <motion.h1
                                className="text-[12rem] sm:text-[16rem] md:text-[20rem] font-black leading-none"
                                style={{
                                    background: "linear-gradient(135deg, var(--color-accent) 0%, #3b82f6 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}
                                animate={{
                                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                                }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: "linear",
                                }}
                            >
                                404
                            </motion.h1>

                            {/* Floating Alert Icon */}
                            <motion.div
                                className="absolute -top-8 -right-8 sm:-top-12 sm:-right-12"
                                animate={{
                                    y: [0, -10, 0],
                                    rotate: [0, 5, -5, 0],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                            >
                                <AlertTriangle className="w-16 h-16 sm:w-24 sm:h-24 text-[var(--color-accent)]" />
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Error Message */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mb-8"
                    >
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-4">
                            Page Not Found
                        </h2>
                        <p className="text-lg sm:text-xl text-[var(--color-secondary-surface)] max-w-2xl mx-auto mb-2">
                            Oops! The page you&apos;re looking for seems to have wandered off into the digital void.
                        </p>
                        <p className="text-base text-[var(--color-secondary-surface)]/80">
                            Don&apos;t worry, even the best AI systems encounter unexpected paths sometimes.
                        </p>
                    </motion.div>

                    {/* Glitch Effect Box */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="mb-12 p-6 rounded-2xl bg-[var(--color-secondary)]/5 border border-[var(--color-secondary)]/10 backdrop-blur-sm"
                    >
                        <div className="flex items-center justify-center space-x-2 text-[var(--color-secondary-surface)] text-sm">
                            <Search className="w-4 h-4" />
                            <span>Error Code: 404 | Resource Not Located</span>
                        </div>
                    </motion.div>

                    {/* Action Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Link href="/">
                            <Button
                                variant="primary-slide"
                                size="lg"
                                className="h-14 px-8 text-lg rounded-2xl shadow-xl shadow-[var(--color-accent)]/20 flex items-center space-x-2 flex-nowrap"
                            >
                                <Home className="w-5 h-5" />
                                <span>Back to Home</span>
                            </Button>
                        </Link>

                        <button
                            onClick={() => window.history.back()}
                            className="h-14 px-8 text-lg rounded-2xl border-2 border-[var(--color-secondary)]/20 text-[var(--color-text)] hover:bg-[var(--color-secondary)]/5 transition-all flex items-center space-x-2"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            <span>Go Back</span>
                        </button>
                    </motion.div>

                    {/* Helpful Links */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="mt-16"
                    >
                        <p className="text-sm text-[var(--color-secondary-surface)] mb-4">
                            Or explore these popular pages:
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-4">
                            {[
                                { name: "Services", href: "/services/ai-audit" },
                                { name: "About Us", href: "/about" },
                                { name: "Blog", href: "/blog" },
                                { name: "Contact", href: "/contact" },
                            ].map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-[var(--color-accent)] hover:text-[var(--color-accent1)] transition-colors text-sm font-medium underline underline-offset-4"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Decorative Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-text)_0.5px,transparent_1px),linear-gradient(to_bottom,var(--color-text)_0.5px,transparent_1px)] bg-[size:40px_40px] opacity-[0.02] pointer-events-none" />
            </main>
            <Footer />
        </>
    );
}
