"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, FileText, Layout, X, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Fuse from "fuse.js";

// Define searchable items structure
type SearchResult = {
    id: string | number;
    title: string;
    type: "Blog" | "Page";
    href: string;
    content?: string;
};

export const SearchInput = () => {
    const router = useRouter();
    const [query, setQuery] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const [isLoading, setIsLoading] = useState(false);
    const [fuse, setFuse] = useState<Fuse<SearchResult> | null>(null);

    // Fetch Search Index on Mount
    useEffect(() => {
        const initSearch = async () => {
            try {
                setIsLoading(true);
                const res = await fetch("/search-index.json");
                if (!res.ok) throw new Error("Failed to load search index");
                const data: SearchResult[] = await res.json();

                const fuseInstance = new Fuse(data, {
                    keys: [
                        { name: "title", weight: 0.7 },
                        { name: "content", weight: 0.3 },
                    ],
                    threshold: 0.3, // Lower = stricter matches
                    includeScore: true,
                });
                setFuse(fuseInstance);
            } catch (error) {
                console.error("Error loading search index:", error);
            } finally {
                setIsLoading(false);
            }
        };

        // Only fetch if not already loaded (could also fetch on first focus for optimization)
        initSearch();
    }, []);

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

    // Search Logic
    const results = React.useMemo(() => {
        if (!query.trim() || !fuse) return [];
        return fuse.search(query).map(result => result.item);
    }, [query, fuse]);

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
                {/* Loading Indicator or Clear Button */}
                <div className="absolute inset-y-0 right-3 flex items-center">
                    {isLoading ? (
                        <Loader2 className="w-3 h-3 text-[var(--color-accent)] animate-spin" />
                    ) : query ? (
                        <button
                            onClick={() => {
                                setQuery("");
                            }}
                            className="text-[var(--color-secondary-surface)] hover:text-[var(--color-text)]"
                        >
                            <X className="w-3 h-3" />
                        </button>
                    ) : null}
                </div>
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
