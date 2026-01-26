"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";

const HeroSection = dynamic(() => import("@/components/blog/HeroSection").then(mod => ({ default: mod.HeroSection })), {
    ssr: true,
});

const BlogExplorer = dynamic(() => import("@/components/blog/BlogExplorer").then(mod => ({ default: mod.BlogExplorer })), {
    loading: () => <div className="h-[600px] flex items-center justify-center">Loading Articles...</div>,
    ssr: true,
});

const CATEGORIES = ["All", "Compliance", "Security", "AI Safety", "Product", "Company"];

export default function BlogPage() {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    return (
        <>
            <Header />
            <main className="min-h-screen bg-[var(--color-surface)]">
                <HeroSection
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                    categories={CATEGORIES}
                />
                <BlogExplorer
                    searchQuery={searchQuery}
                    selectedCategory={selectedCategory}
                />
            </main>
            <Footer />
        </>
    );
}
