"use client";

import React from "react";
import { m } from "framer-motion";
import { Database, FileText, Layers, Workflow, Zap, Code } from "lucide-react";

const features = [
    {
        icon: <FileText className="w-6 h-6" />,
        title: "LlamaParse",
        description: "Industry-leading document parsing for 90+ unstructured file types — including support for embedded images, complex layouts, and tables.",
    },
    {
        icon: <Database className="w-6 h-6" />,
        title: "LlamaExtract",
        description: "Turn unstructured content into structured insights using schema-based, LLM-powered extraction agents.",
    },
    {
        icon: <Layers className="w-6 h-6" />,
        title: "Vector Index",
        description: "Enterprise-grade chunking and embedding pipeline. Built to deliver precision and relevance.",
    },
    {
        icon: <Workflow className="w-6 h-6" />,
        title: "Workflows",
        description: "Async-first workflow engine that orchestrates multi-step AI processes, agents, and document pipelines.",
    },
    {
        icon: <Zap className="w-6 h-6" />,
        title: "Built for Speed",
        description: "Async-first workflows that seamlessly integrate with modern Python apps, like FastAPI.",
    },
    {
        icon: <Code className="w-6 h-6" />,
        title: "Developer-First",
        description: "Fully-featured Python and Typescript SDKs that easily embed into your existing tech stack.",
    },
];

export const FeaturesSection = () => {
    return (
        <section className="py-24 bg-[#02040a] text-white">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <m.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-6"
                    >
                        The only end-to-end platform for redefining <span className="text-blue-500">document workflows</span>
                    </m.h2>
                    <m.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 text-lg"
                    >
                        From high-accuracy parsing to a fully open agent framework — LlamaIndex gives you fully modular components tailored to your data.
                    </m.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <m.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                        >
                            <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                        </m.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
