// src/app/(main)/blog/page.tsx
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";
import { ArrowUpRight, Calendar, Search } from "lucide-react";

import { POSTS } from "@/data/blogPosts";


const CATEGORIES = ["All", "Compliance", "Security", "AI Safety", "Product", "Company"];

export default function BlogPage() {
    const { scrollYProgress } = useScroll();
    const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const scaleHero = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const postsPerPage = 6; // Number of posts per page

    const filteredPosts = POSTS.filter(post => {
        const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
        const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Pagination calculations
    const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
    const startIndex = (currentPage - 1) * postsPerPage;
    const endIndex = startIndex + postsPerPage;
    const currentPosts = filteredPosts.slice(startIndex, endIndex);

    // Reset to page 1 when filters change
    React.useEffect(() => {
        setCurrentPage(1);
    }, [selectedCategory, searchQuery]);

    return (
        <>
            <Header />
            <main className="min-h-screen bg-[var(--color-surface)]">

                {/* 1. Cinematic Hero Section */}
                <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/gallery/image1.jpg"
                            alt="Blog Insights"
                            fill
                            className="object-cover opacity-60 dark:opacity-40"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-surface)]/20 via-[var(--color-surface)]/60 to-[var(--color-surface)]"></div>

                        {/* Futuristic Backdrop Elements - Unified Style */}
                        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-[var(--color-accent)]/10 blur-[150px] rounded-full animate-pulse" />
                        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[150px] rounded-full" />

                        {/* Grid Pattern */}
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-text)_0.03,transparent_1px),linear-gradient(to_bottom,var(--color-text)_0.03,transparent_1px)] bg-[size:40px_40px] opacity-[0.2] dark:opacity-100" />
                    </div>

                    <motion.div
                        style={{ opacity: opacityHero, scale: scaleHero }}
                        className="relative z-10 text-center px-4 max-w-7xl mx-auto"
                    >
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="text-6xl md:text-8xl font-bold tracking-tighter text-[var(--color-text)] mb-6"
                        >
                            Insights & <span className="text-[var(--color-accent)]">Updates</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                            className="text-xl md:text-2xl text-[var(--color-secondary-surface)] font-medium max-w-2xl mx-auto mb-12"
                        >
                            The latest news, deep dives, and tutorials from the Kimova AI team.
                        </motion.p>

                        {/* Search Bar */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4 }}
                            className="relative max-w-xl mx-auto mb-16"
                        >
                            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                                <Search className="w-5 h-5 text-[var(--color-secondary-surface)]" />
                            </div>
                            <input
                                type="text"
                                placeholder="Search articles..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-14 pr-8 py-5 rounded-full bg-[var(--color-surface)]/80 backdrop-blur-md border border-[var(--color-secondary)]/20 text-[var(--color-text)] placeholder:text-[var(--color-secondary-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/50 focus:border-transparent shadow-2xl transition-all"
                            />
                        </motion.div>

                        {/* Filter Bar */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="flex flex-wrap justify-center gap-2 md:gap-4"
                        >
                            {CATEGORIES.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300 border ${selectedCategory === category
                                        ? "bg-[var(--color-accent)] text-white border-[var(--color-accent)] shadow-lg shadow-[var(--color-accent)]/20"
                                        : "bg-foreground/5 text-[var(--color-secondary-surface)] border-foreground/10 hover:border-[var(--color-accent)]/30 hover:text-[var(--color-text)]"
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </motion.div>
                    </motion.div>
                </section>

                {/* 2. Blog Grid */}
                <section className="pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <motion.div
                        layout
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        <AnimatePresence>
                            {currentPosts.map((post) => (
                                <Link href={`/blog/${post.slug}`} key={post.id} className="block h-full">
                                    <motion.article
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.3 }}
                                        className="group h-full flex flex-col bg-[var(--color-surface)] rounded-3xl overflow-hidden border border-[var(--color-secondary)]/10 hover:border-[var(--color-accent)]/30 transition-colors shadow-sm hover:shadow-xl hover:shadow-[var(--color-accent)]/5 cursor-pointer"
                                    >
                                        {/* Image Container */}
                                        <div className="relative h-64 overflow-hidden bg-[var(--color-secondary)]/5">
                                            <Image
                                                src={post.image}
                                                alt={post.title}
                                                fill
                                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                            />
                                            <div className="absolute top-4 left-4">
                                                <span className="px-3 py-1 bg-[var(--color-surface)]/80 backdrop-blur-md text-[var(--color-text)] text-xs font-semibold rounded-full border border-[var(--color-secondary)]/10">
                                                    {post.category}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="flex flex-col flex-grow p-8">
                                            <div className="flex items-center space-x-2 text-[var(--color-secondary-surface)] text-sm mb-4">
                                                <Calendar className="w-4 h-4" />
                                                <span>{post.date}</span>
                                            </div>
                                            <h2 className="text-2xl font-bold text-[var(--color-text)] mb-3 group-hover:text-[var(--color-accent)] transition-colors line-clamp-2">
                                                {post.title}
                                            </h2>
                                            <p className="text-[var(--color-secondary-surface)] mb-6 line-clamp-3">
                                                {post.excerpt}
                                            </p>

                                            <div className="mt-auto pt-6 border-t border-[var(--color-secondary)]/10 flex items-center justify-between">
                                                <span className="text-sm font-medium text-[var(--color-text)]">Read Article</span>
                                                <div className="w-8 h-8 rounded-full bg-[var(--color-secondary)]/5 flex items-center justify-center group-hover:bg-[var(--color-accent)] group-hover:text-white transition-colors">
                                                    <ArrowUpRight className="w-4 h-4" />
                                                </div>
                                            </div>
                                        </div>
                                    </motion.article>
                                </Link>
                            ))}
                        </AnimatePresence>
                    </motion.div>

                    {/* Pagination Controls */}
                    {totalPages > 1 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-16 flex items-center justify-center gap-2"
                        >
                            {/* Previous Button */}
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className="px-4 py-2 rounded-full border border-foreground/10 text-[var(--color-text)] hover:bg-foreground/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                            >
                                Previous
                            </button>

                            {/* Page Numbers */}
                            <div className="flex gap-2">
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                    <button
                                        key={page}
                                        onClick={() => setCurrentPage(page)}
                                        className={`w-10 h-10 rounded-full font-semibold transition-all ${currentPage === page
                                                ? "bg-[var(--color-accent)] text-white shadow-lg shadow-[var(--color-accent)]/20"
                                                : "border border-foreground/10 text-[var(--color-text)] hover:bg-foreground/5"
                                            }`}
                                    >
                                        {page}
                                    </button>
                                ))}
                            </div>

                            {/* Next Button */}
                            <button
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages}
                                className="px-4 py-2 rounded-full border border-foreground/10 text-[var(--color-text)] hover:bg-foreground/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                            >
                                Next
                            </button>
                        </motion.div>
                    )}

                    {filteredPosts.length === 0 && (
                        <div className="text-center py-24">
                            <p className="text-xl text-[var(--color-secondary-surface)]">No posts found in this category.</p>
                        </div>
                    )}

                </section>

            </main>
            <Footer />
        </>
    );
}
