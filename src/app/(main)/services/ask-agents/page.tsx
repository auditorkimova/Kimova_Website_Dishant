"use client";

import React from "react";
import dynamic from "next/dynamic";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";

const HeroSection = dynamic(() => import("@/components/services/ask-agents/HeroSection").then(mod => ({ default: mod.HeroSection })), {
    ssr: true,
});

const CapabilitiesSection = dynamic(() => import("@/components/services/ask-agents/CapabilitiesSection").then(mod => ({ default: mod.CapabilitiesSection })), {
    loading: () => <div className="h-[400px] flex items-center justify-center">Loading...</div>,
    ssr: true,
});

const DeepFeaturesSection = dynamic(() => import("@/components/services/ask-agents/DeepFeaturesSection").then(mod => ({ default: mod.DeepFeaturesSection })), {
    loading: () => <div className="h-[600px] flex items-center justify-center">Loading...</div>,
    ssr: true,
});

const CTASection = dynamic(() => import("@/components/services/ask-agents/CTASection").then(mod => ({ default: mod.CTASection })), {
    ssr: true,
});

export default function AskAgentsPage() {
    return (
        <>
            <Header />
            <main className="min-h-screen bg-[var(--color-surface)] selection:bg-[var(--color-accent)] selection:text-white">
                <HeroSection />
                <CapabilitiesSection />
                <DeepFeaturesSection />
                <CTASection />
            </main>
            <Footer />
        </>
    );
}
