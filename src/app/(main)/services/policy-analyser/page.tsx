"use client";

import React from "react";
import dynamic from "next/dynamic";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";

const HeroSection = dynamic(() => import("@/components/services/policy-analyser/HeroSection").then(mod => ({ default: mod.HeroSection })), {
    ssr: true,
});

const CapabilitiesSection = dynamic(() => import("@/components/services/policy-analyser/CapabilitiesSection").then(mod => ({ default: mod.CapabilitiesSection })), {
    loading: () => <div className="h-[400px] flex items-center justify-center">Loading...</div>,
    ssr: true,
});

const ProcessSection = dynamic(() => import("@/components/services/policy-analyser/ProcessSection").then(mod => ({ default: mod.ProcessSection })), {
    loading: () => <div className="h-[600px] flex items-center justify-center">Loading...</div>,
    ssr: true,
});

const BenefitsSection = dynamic(() => import("@/components/services/policy-analyser/BenefitsSection").then(mod => ({ default: mod.BenefitsSection })), {
    loading: () => <div className="h-[400px] flex items-center justify-center">Loading...</div>,
    ssr: true,
});

const CTASection = dynamic(() => import("@/components/services/policy-analyser/CTASection").then(mod => ({ default: mod.CTASection })), {
    ssr: true,
});

export default function PolicyAnalyserPage() {
    return (
        <>
            <Header />
            <main className="min-h-screen bg-[var(--color-surface)] selection:bg-[var(--color-accent)] selection:text-white">
                <HeroSection />
                <CapabilitiesSection />
                <ProcessSection />
                <BenefitsSection />
                <CTASection />
            </main>
            <Footer />
        </>
    );
}
