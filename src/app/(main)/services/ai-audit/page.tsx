"use client";

import React from "react";
import dynamic from "next/dynamic";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";

// Lazy loading the sections to reduce initial bundle size
const HeroSection = dynamic(() => import("@/components/services/ai-audit/HeroSection").then(mod => ({ default: mod.HeroSection })), {
    ssr: true, // Keep SSR for SEO on the hero section
});

const WorkbenchSection = dynamic(() => import("@/components/services/ai-audit/WorkbenchSection").then(mod => ({ default: mod.WorkbenchSection })), {
    loading: () => <div className="h-[600px] flex items-center justify-center">Loading...</div>,
    ssr: true,
});

const DeepDiveSection = dynamic(() => import("@/components/services/ai-audit/DeepDiveSection").then(mod => ({ default: mod.DeepDiveSection })), {
    loading: () => <div className="h-[600px] flex items-center justify-center">Loading...</div>,
    ssr: true,
});

const BeneficiariesSection = dynamic(() => import("@/components/services/ai-audit/BeneficiariesSection").then(mod => ({ default: mod.BeneficiariesSection })), {
    loading: () => <div className="h-[400px] flex items-center justify-center">Loading...</div>,
    ssr: true,
});

const CTASection = dynamic(() => import("@/components/services/ai-audit/CTASection").then(mod => ({ default: mod.CTASection })), {
    ssr: true,
});

export default function AIAuditPage() {
    return (
        <>
            <Header />
            <main className="min-h-screen bg-[var(--color-surface)] selection:bg-[var(--color-accent)] selection:text-white">
                <HeroSection />
                <WorkbenchSection />
                <DeepDiveSection />
                <BeneficiariesSection />
                <CTASection />
            </main>
            <Footer />
        </>
    );
}
