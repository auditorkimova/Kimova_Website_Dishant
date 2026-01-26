"use client";

import React from "react";
import dynamic from "next/dynamic";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";

const HeroSection = dynamic(() => import("@/components/contact/HeroSection").then(mod => ({ default: mod.HeroSection })), {
    ssr: true,
});

const InfoSection = dynamic(() => import("@/components/contact/InfoSection").then(mod => ({ default: mod.InfoSection })), {
    loading: () => <div className="h-[600px] flex items-center justify-center">Loading Contact Info...</div>,
    ssr: true,
});

const CTASection = dynamic(() => import("@/components/contact/CTASection").then(mod => ({ default: mod.CTASection })), {
    ssr: true,
});

export default function ContactPage() {
    return (
        <>
            <Header />
            <main className="min-h-screen bg-[var(--color-surface)] selection:bg-[var(--color-accent)] selection:text-white">
                <HeroSection />
                <InfoSection />
                <CTASection />
            </main>
            <Footer />
        </>
    );
}
