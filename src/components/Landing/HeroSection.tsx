"use client";

import React, { useEffect, useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button"; // Assuming you have a button component, otherwise I'll use standard HTML button styled with Tailwind
import Link from "next/link";
import { ArrowRight, ChevronRight, Github } from "lucide-react";

export const HeroSection = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#02040a] text-white pt-20"
        >
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px]" />
            </div>

            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.2] z-0" style={{ backgroundSize: "30px 30px" }}></div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center">

                {/* Badge */}
                <m.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors cursor-pointer"
                >
                    <span className="text-xs font-semibold text-blue-400">NEW</span>
                    <span className="text-sm text-gray-300">LlamaCloud is now available</span>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                </m.div>

                {/* Headline */}
                <m.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-5xl md:text-7xl font-bold tracking-tight max-w-4xl mx-auto leading-[1.1]"
                >
                    The new standard for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">complex document processing</span>
                </m.h1>

                {/* Subheadline */}
                <m.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mt-6 text-xl text-gray-400 max-w-2xl mx-auto"
                >
                    LlamaIndex delivers industry-leading agentic document processing and workflow builders to transform complex documents into automated knowledge workflows.
                </m.p>

                {/* Buttons */}
                <m.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="mt-10 flex flex-col sm:flex-row gap-4 items-center"
                >
                    <Link href="/signup" className="group relative px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all hover:scale-105">
                        Get started for free
                        <span className="absolute inset-0 rounded-full ring-2 ring-white/20 group-hover:ring-white/40 transition-all" />
                    </Link>
                    <Link href="/contact" className="px-8 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold transition-all hover:scale-105">
                        Contact Sales
                    </Link>
                </m.div>

                {/* Code Snippet / Visual */}
                <m.div
                    style={{ y: y1 }}
                    className="mt-20 w-full max-w-5xl relative"
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-[#02040a] to-transparent z-10 h-20 bottom-0" />
                    <div className="rounded-xl border border-white/10 bg-[#0A0C14] shadow-2xl overflow-hidden backdrop-blur-sm">
                        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
                            <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                            <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                            <div className="ml-4 text-xs text-gray-500 font-mono">pipeline.py</div>
                        </div>
                        <div className="p-6 overflow-x-auto text-left">
                            <pre className="font-mono text-sm text-gray-300">
                                <code>
                                    {`import { VectorStoreIndex, SimpleDirectoryReader } from "llamaindex";

async function main() {
  // Load data
  const documents = await new SimpleDirectoryReader().loadData({ directoryPath: "./data" });

  // Create index
  const index = await VectorStoreIndex.fromDocuments(documents);

  // Query
  const queryEngine = index.asQueryEngine();
  const response = await queryEngine.query({ query: "What is the new standard?" });
  
  console.log(response.toString());
}`}
                                </code>
                            </pre>
                        </div>
                    </div>

                    {/* Floating Elements for Parallax */}
                    <m.div style={{ y: y2 }} className="absolute -right-20 top-20 hidden lg:block p-4 rounded-lg bg-gray-900/90 border border-white/10 backdrop-blur-md shadow-xl max-w-xs text-left">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 rounded bg-green-500/20 flex items-center justify-center text-green-400">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                            </div>
                            <div>
                                <div className="text-sm font-semibold text-white">Parsed Successfully</div>
                                <div className="text-xs text-gray-400">INV-2024-001.pdf</div>
                            </div>
                        </div>
                        <div className="space-y-1">
                            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-green-500 w-full" />
                            </div>
                        </div>
                    </m.div>

                </m.div>

            </div>
        </section>
    );
};
