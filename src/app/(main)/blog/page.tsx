// src/app/(main)/blog/page.tsx
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";
import { ArrowUpRight, Calendar, Tag, Search } from "lucide-react";

import { POSTS } from "@/data/blogPosts";


const CATEGORIES = ["All", "Compliance", "Security", "AI Safety", "Product", "Company"];

export default function BlogPage() {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredPosts = POSTS.filter(post => {
        const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
        const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <>
            <Header />
            <main className="min-h-screen bg-[var(--color-surface)]">

                {/* 1. Hero Section */}
                <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-bold text-[var(--color-text)] mb-6 tracking-tight"
                    >
                        Insights & <span className="text-[var(--color-accent)]">Updates</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-[var(--color-secondary-surface)] max-w-2xl mx-auto mb-10"
                    >
                        The latest news, deep dives, and tutorials from the Kimova AI team.
                    </motion.p>

                    {/* Search Bar */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="relative max-w-md mx-auto mb-12"
                    >
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <Search className="w-5 h-5 text-[var(--color-secondary-surface)]" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search articles..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-6 py-4 rounded-full bg-[var(--color-surface)] border border-[var(--color-secondary)]/20 text-[var(--color-text)] placeholder:text-[var(--color-secondary-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/50 focus:border-transparent shadow-lg shadow-[var(--color-accent)]/5 transition-all"
                        />
                    </motion.div>

                    {/* Filter Bar */}
                    <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-16">
                        {CATEGORIES.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${selectedCategory === category
                                    ? "bg-[var(--color-text)] text-[var(--color-surface)] border-[var(--color-text)]"
                                    : "bg-transparent text-[var(--color-secondary-surface)] border-[var(--color-secondary)]/20 hover:border-[var(--color-text)] hover:text-[var(--color-text)]"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </section>

                {/* 2. Blog Grid */}
                <section className="pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <motion.div
                        layout
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        <AnimatePresence>
                            {filteredPosts.map((post) => (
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
