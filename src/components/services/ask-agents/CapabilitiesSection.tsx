"use client";

import React from "react";
import { m } from "framer-motion";
import { Zap, Bot, Search } from "lucide-react";


const data: { title: string, desc: string, desc1: string, icon: any, color: string }[] = [
    {
        title: "Instant Guidance",
        desc: "Get clear answers on specific controls, implementation steps, and documentati,on requirements without digging through 100-page standards. ",
        desc1: "→ Skip the 100-page standards. Get direct guidance on controls, implementation, and documentation.",
        icon: Zap,
        color: "text-amber-500"
    },
    {
        title: "Expert Assistant",
        desc: "Receive deep, context-aware responses tailored to your specific organizational needs, acting as an extension of your compliance team. ",
        desc1: "→ Get tailored, context-aware support that acts as an extension of your compliance team.",
        icon: Bot,
        color: "text-blue-500"
    },
    {
        title: "Accelerate Compliance",
        desc: "Stop wasting time searching through fragmented forums and outdated documents. Get precise information instantly to keep your compliance program moving forward. ",
        desc1: "→ End the search. Get precise compliance info instantly.",
        icon: Search,
        color: "text-purple-500"
    }
]

export const CapabilitiesSection = () => {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-6 tracking-tight">The <span className="text-[var(--color-accent)]">Powerhouse</span></h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {data?.map((cap, idx) => (
                    <m.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                        className="p-10 rounded-[40px] bg-foreground/[0.03] border border-foreground/5 hover:border-[var(--color-accent)]/30 transition-all group"
                    >
                        <div className={`w-14 h-14 bg-foreground/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[var(--color-accent)] group-hover:text-white transition-all ${cap.color}`}>
                            <cap.icon size={28} />
                        </div>
                        <h3 className="text-2xl font-bold text-[var(--color-text)] mb-4">{cap.title}</h3>
                        <p className="text-[var(--color-secondary-surface)] text-lg leading-relaxed">
                            {cap.desc} <span className="italic hover:text-[var(--color-accent)] cursor-pointer">{cap.desc1}</span>
                        </p>
                    </m.div>
                ))}
            </div>
        </section>
    );
};
