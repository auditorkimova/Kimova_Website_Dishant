"use client";

import React from "react";
import dynamic from "next/dynamic";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";

const HeroSection = dynamic(() => import("@/components/team/HeroSection").then(mod => ({ default: mod.HeroSection })), {
    ssr: true,
});

const FounderSection = dynamic(() => import("@/components/team/FounderSection").then(mod => ({ default: mod.FounderSection })), {
    loading: () => <div className="h-[600px] flex items-center justify-center">Loading...</div>,
    ssr: true,
});

const CTASection = dynamic(() => import("@/components/team/CTASection").then(mod => ({ default: mod.CTASection })), {
    ssr: true,
});

export default function TeamPage() {
    return (
        <>
            <Header />
            <main className="min-h-screen bg-[var(--color-surface)] selection:bg-[var(--color-accent)] selection:text-white overflow-hidden">
                <HeroSection />
                <FounderSection />
                <CTASection />
            </main>
            <Footer />
        </>
    );
}
