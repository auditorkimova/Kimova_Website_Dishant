"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, FileText, Layout, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { POSTS } from "@/data/blogPosts";

// Define searchable items structure
type SearchResult = {
    id: string | number;
    title: string;
    type: "Blog" | "Page";
    href: string;
};

// Static pages to include in search
const STATIC_PAGES: SearchResult[] = [
    { id: "home", title: "Home", type: "Page", href: "/" },
    { id: "about", title: "About Us", type: "Page", href: "/about" },
    { id: "team", title: "Our Team", type: "Page", href: "/team" },
    { id: "blog", title: "Blog & Insights", type: "Page", href: "/blog" },
    { id: "contact", title: "Contact Us", type: "Page", href: "/contact" },
    { id: "demo", title: "Schedule a Demo", type: "Page", href: "/schedule-demo" },

    // Services
    { id: "ai-audit", title: "AI Audit (TurboAudit)", type: "Page", href: "/services/ai-audit" },
    { id: "policy-analyser", title: "Policy Analyser", type: "Page", href: "/services/policy-analyser" },
    { id: "ask-isms", title: "Ask ISMS Expert", type: "Page", href: "/services/ask-isms" },
    { id: "audit-scribe", title: "Audit Scribe (AI Reports)", type: "Page", href: "/services/audit-scribe" },

    // Legal
    { id: "impressum", title: "Impressum (Legal Disclosure)", type: "Page", href: "/legal/impressum" },
    { id: "privacy", title: "Privacy Policy", type: "Page", href: "/legal/privacy" },
    { id: "cookies", title: "Cookie Policy", type: "Page", href: "/legal/cookies" },
    { id: "terms", title: "Terms of Use", type: "Page", href: "/legal/terms" },
    { id: "donotsell", title: "Do Not Sell My Info", type: "Page", href: "/legal/donotsell" },
    { id: "hyperlink", title: "Hyperlink Agreement", type: "Page", href: "/legal/hyperlink" },
];

export const SearchInput = () => {
    const router = useRouter();
    const [query, setQuery] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Search Logic (Refactored to use useMemo to avoid cascading renders)
    const results = React.useMemo(() => {
        if (!query.trim()) return [];

        const lowerQuery = query.toLowerCase();

        // 1. Search Pages
        const matchedPages = STATIC_PAGES.filter((page) =>
            page.title.toLowerCase().includes(lowerQuery)
        );

        // 2. Search Blogs
        const matchedBlogs: SearchResult[] = POSTS.filter((post) =>
            post.title.toLowerCase().includes(lowerQuery)
        ).map((post) => ({
            id: post.id,
            title: post.title,
            type: "Blog",
            href: `/blog/${post.slug}`,
        }));

        return [...matchedPages, ...matchedBlogs];
    }, [query]);

    const handleSelect = (href: string) => {
        router.push(href);
        setQuery("");
        setIsOpen(false);
    };

    return (
        <div ref={containerRef} className="relative w-full sm:w-auto">
            {/* Search Bar Input */}
            <div className="relative group">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Search className="w-4 h-4 text-[var(--color-secondary-surface)] group-focus-within:text-[var(--color-accent)] transition-colors" />
                </div>
                <input
                    type="text"
                    placeholder="Search..."
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setIsOpen(true);
                    }}
                    onFocus={() => setIsOpen(true)}
                    className="w-48 lg:w-64 pl-10 pr-4 py-2 bg-[var(--color-surface)]/50 backdrop-blur-md border border-[var(--color-secondary)]/20 rounded-full text-sm text-[var(--color-text)] placeholder:text-[var(--color-secondary-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/50 focus:w-64 lg:focus:w-72 transition-all duration-300"
                />
                {query && (
                    <button
                        onClick={() => {
                            setQuery("");
                        }}
                        className="absolute inset-y-0 right-3 flex items-center text-[var(--color-secondary-surface)] hover:text-[var(--color-text)]"
                    >
                        <X className="w-3 h-3" />
                    </button>
                )}
            </div>

            {/* Results Dropdown */}
            <AnimatePresence>
                {isOpen && query && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full right-0 mt-3 w-80 bg-[var(--color-surface)]/90 backdrop-blur-xl border border-[var(--color-secondary)]/10 rounded-2xl shadow-2xl overflow-hidden z-50 py-2"
                    >
                        {results.length > 0 ? (
                            <div className="max-h-[60vh] overflow-y-auto custom-scrollbar">
                                {results.map((result) => (
                                    <button
                                        key={`${result.type}-${result.id}`}
                                        onClick={() => handleSelect(result.href)}
                                        className="w-full text-left px-4 py-3 hover:bg-[var(--color-secondary)]/10 transition-colors flex items-center space-x-3 group"
                                    >
                                        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-[var(--color-secondary)]/5 flex items-center justify-center text-[var(--color-secondary-surface)] group-hover:text-[var(--color-accent)] group-hover:bg-[var(--color-accent)]/10 transition-colors">
                                            {result.type === "Blog" ? (
                                                <FileText className="w-4 h-4" />
                                            ) : (
                                                <Layout className="w-4 h-4" />
                                            )}
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-medium text-[var(--color-text)] line-clamp-1">
                                                {result.title}
                                            </h4>
                                            <span className="text-xs text-[var(--color-secondary-surface)]">
                                                {result.type}
                                            </span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <div className="px-4 py-8 text-center text-[var(--color-secondary-surface)]">
                                <p className="text-sm">No results found for &quot;{query}&quot;</p>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
