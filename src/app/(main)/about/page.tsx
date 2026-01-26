"use client";

import React from "react";
import dynamic from "next/dynamic";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";

const HeroSection = dynamic(() => import("@/components/about/HeroSection").then(mod => ({ default: mod.HeroSection })), {
    ssr: true,
});

const MissionSection = dynamic(() => import("@/components/about/MissionSection").then(mod => ({ default: mod.MissionSection })), {
    loading: () => <div className="h-[400px] flex items-center justify-center">Loading...</div>,
    ssr: true,
});

const ValuesSection = dynamic(() => import("@/components/about/ValuesSection").then(mod => ({ default: mod.ValuesSection })), {
    loading: () => <div className="h-[400px] flex items-center justify-center">Loading...</div>,
    ssr: true,
});

export default function AboutPage() {
    return (
        <>
            <Header />
            <main className="min-h-screen bg-[var(--color-surface)] selection:bg-[var(--color-accent)] selection:text-white">
                <HeroSection />
                <MissionSection />
                <ValuesSection />
            </main>
            <Footer />
        </>
    );
}
