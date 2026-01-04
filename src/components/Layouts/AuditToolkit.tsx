// src/components/sections/AuditToolkit.tsx
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ShieldAlert, Database, Bot, Zap } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Utility for merging tailwind classes
function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const ITEMS = [
    {
        title: "Agentic AI Suite",
        description: "Analyzes evidence, manages findings, and drafts professional reports—all with built-in ISO expertise.",
        icon: Bot,
        className: "md:col-span-2 bg-gradient-to-br from-blue-500/10 to-transparent border-blue-500/20",
        href: "/services",
    },
    {
        title: "AI-Native Analysis",
        description: "Slash manual audit prep by 70% with an engine that parses policies and manages evidence.",
        icon: Zap,
        className: "md:col-span-1 bg-background border-secondary/10",
        href: "/services/policy-analyser",
    },
    {
        title: "ISO Expertise",
        description: "Grounded in deep ISO 27001 and 42001 expertise for high-quality reporting.",
        icon: ShieldAlert,
        className: "md:col-span-1 bg-background border-secondary/10",
        href: "/services/iso-42001",
    },
    {
        title: "Unified Evidence",
        description: "Auto-generates your reports and manages findings within a single, integrated source of truth.",
        icon: Database,
        className: "md:col-span-2 bg-gradient-to-br from-purple-500/10 to-transparent border-purple-500/20",
        href: "/services/ai-audit",
    },
];

export const ImageGallery: React.FC = () => {
    return (
        <section className="py-24 bg-background">
            <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                <div className="mb-16">
                    <h2 className="text-4xl font-bold text-foreground mb-6">
                        The Auditor&apos;s <span className="text-secondary-surface decoration-accent-main/30 underline-offset-8 decoration-4">Toolkit</span>
                    </h2>
                    <p className="text-xl text-secondary-surface max-w-2xl">
                        To help auditing firms &amp; Consultancies
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[250px]">
                    {ITEMS.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className={cn(
                                "group relative rounded-3xl border p-8 flex flex-col justify-between overflow-hidden transition-all hover:shadow-2xl hover:border-accent-main/30 hover:-translate-y-1",
                                item.className
                            )}
                        >
                            <div className="flex justify-between items-start z-10">
                                <div className="p-3 rounded-2xl bg-foreground/5 backdrop-blur-sm text-foreground">
                                    <item.icon className="w-6 h-6" />
                                </div>
                                <Link href={item.href} className="text-secondary-surface group-hover:text-accent-main transition-colors">
                                    <ArrowUpRight className="w-6 h-6" />
                                </Link>
                            </div>

                            <div className="z-10">
                                <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-accent-main transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-secondary-surface group-hover:text-foreground/80 transition-colors">
                                    {item.description}
                                </p>
                            </div>

                            {/* Hover Glow Effect */}
                            <div
                                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none"
                                style={{
                                    background:
                                        "radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.06), transparent 40%)",
                                }}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
