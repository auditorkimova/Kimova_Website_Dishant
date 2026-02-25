// src/components/sections/AuditToolkit.tsx
"use client";

import React from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { ArrowUpRight, Bot, Zap, ListCheck, SearchCheck } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Button } from "@/components/ui/Button/Button";

// Utility for merging tailwind classes
function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const ITEMS = [
    {
        title: "AI Audit Workbench",
        description: "Manage your entire audit in one place: securely store documents, assign tasks, track findings, and collaborate with your team. The Workbench connects all phases of the audit lifecycle seamlessly.",
        icon: ListCheck,
        className: "md:col-span-2 bg-gradient-to-br from-blue-500/10 to-transparent border-blue-500/20",
        href: "/services/ai-audit-agent",
    },
    {
        title: "AuditScribe Agent",
        description: "Convert structured or rough audit notes into polished reports. Auto-generate executive summaries, assign findings, and export to Word, PDF, or PowerPoint—all with audit integrity preserved.", icon: Zap,
        className: "md:col-span-1 bg-gradient-to-br from-blue-500/10 to-transparent border-blue-500/20",
        href: "/services/audit-scribe-agent",
    },
    {
        title: "Policy Analyser Agent",
        description: "Analyze policies clause-by-clause against ISO 27001. Identify gaps, get improvement suggestions, and map evidence—all backed by AI consistency checking.",
        icon: SearchCheck,
        className: "md:col-span-1 bg-gradient-to-br from-blue-500/10 to-transparent border-blue-500/20",
        href: "/services/policy-analyser-agent",
    },
    {
        title: "AI Chat Agent",
        description: "Ask Agents and Ask AIMS provide instant answers on ISO 27001/42001, audit methodology, control guidance, and AI-specific compliance—right when you need it.",
        icon: Bot,
        className: "md:col-span-2 bg-gradient-to-br from-purple-500/10 to-transparent border-purple-500/20",
        href: "/services/ask-agents",
    },
];

export const ImageGallery: React.FC = () => {
    return (
        <section className="py-24 bg-background">
            <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                            TurboAudit's Comprehensive
                            <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent)] to-violet-500">Audit Toolkit</span>
                        </h2>
                        <p className="text-md text-secondary-surface max-w-2xl leading-relaxed">
                            From evidence management to final report, TurboAudit provides a unified suite of AI-powered tools designed to streamline every phase of your audit.
                        </p>
                    </div>
                    <Link href="/services">
                        <Button variant="primary-slide" size="lg" className="rounded-2xl font-bold">
                            Explore More
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">
                    {ITEMS.map((item, i) => (
                        <m.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className={cn(
                                "group relative rounded-3xl border p-8 flex flex-col justify-between overflow-hidden transition-all hover:shadow-2xl hover:border-accent-main/30 hover:-translate-y-1",
                                item.className
                            )}
                        ><Link href={item.href} target="_blank" className="text-secondary-surface group-hover:text-accent-main transition-colors">
                                <div className="flex justify-between items-start z-10">
                                    <div className="p-3 rounded-2xl bg-foreground/5 backdrop-blur-sm text-foreground">
                                        <item.icon className="w-6 h-6" />
                                    </div>

                                    <ArrowUpRight className="w-6 h-6" />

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
                            </Link>
                        </m.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
