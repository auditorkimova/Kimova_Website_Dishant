"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { m, AnimatePresence } from "framer-motion";
import { Calendar, ArrowUpRight } from "lucide-react";
import { POSTS } from "@/data/blogPosts";

interface BlogExplorerProps {
    searchQuery: string;
    selectedCategory: string;
}

export const BlogExplorer = ({ searchQuery, selectedCategory }: BlogExplorerProps) => {
    const [currentPage, setCurrentPage] = useState(1);
    const postsPerPage = 6;

    const filteredPosts = POSTS.filter(post => {
        const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
        const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
    const startIndex = (currentPage - 1) * postsPerPage;
    const endIndex = startIndex + postsPerPage;
    const currentPosts = filteredPosts.slice(startIndex, endIndex);

    React.useEffect(() => {
        setCurrentPage(1);
    }, [selectedCategory, searchQuery]);

    if (filteredPosts.length === 0) {
        return (
            <div className="text-center py-24 px-4">
                <p className="text-xl text-[var(--color-secondary-surface)]">No posts found in this category.</p>
            </div>
        );
    }

    return (
        <section className="pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <m.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
                <AnimatePresence mode="popLayout">
                    {currentPosts.map((post) => (
                        <Link href={`/blog/${post.slug}`} key={post.id} className="block h-full">
                            <m.article
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="group h-full flex flex-col bg-[var(--color-surface)] rounded-3xl overflow-hidden border border-[var(--color-secondary)]/10 hover:border-[var(--color-accent)]/30 transition-colors shadow-sm hover:shadow-xl hover:shadow-[var(--color-accent)]/5 cursor-pointer"
                            >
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
                            </m.article>
                        </Link>
                    ))}
                </AnimatePresence>
            </m.div>

            {totalPages > 1 && (
                <m.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-16 flex items-center justify-center gap-2"
                >
                    <button
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="px-4 py-2 rounded-full border border-foreground/10 text-[var(--color-text)] hover:bg-foreground/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    >
                        Previous
                    </button>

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

                    <button
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="px-4 py-2 rounded-full border border-foreground/10 text-[var(--color-text)] hover:bg-foreground/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    >
                        Next
                    </button>
                </m.div>
            )}
        </section>
    );
};
