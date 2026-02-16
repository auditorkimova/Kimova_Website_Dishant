"use client";

import React from "react";
import { HeroSection } from "./HeroSection";
import { FeaturesSection } from "./FeaturesSection";
import { Footer } from "./Footer";

export const LandingPage = () => {
    return (
        <main className="min-h-screen bg-[#02040a] selection:bg-blue-500/30">
            <HeroSection />
            <FeaturesSection />
            <Footer />
        </main>
    );
};
