// src/app/(main)/blog/[slug]/page.tsx
"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";
import { ArrowLeft, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { POSTS } from "@/data/blogPosts";



export default function BlogDetailPage() {
    const { slug } = useParams();
    const post = POSTS.find((p) => p.slug === slug);

    // Scroll to top when page loads
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [slug]);

    if (!post) {
        return notFound();
    }

    return (
        <>
            <Header />
            <main className="min-h-screen bg-[var(--color-surface)] relative pb-24">

                {/* Navigation & Actions sticky header */}
                <div className="fixed top-24 left-0 right-0 z-30 pointer-events-none">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-start">
                        <Link href="/blog" className="pointer-events-auto inline-flex items-center space-x-2 bg-[var(--color-surface)]/80 backdrop-blur-md border border-[var(--color-secondary)]/10 px-4 py-2 rounded-full text-[var(--color-text)] hover:bg-[var(--color-secondary)]/5 transition-colors shadow-sm">
                            <ArrowLeft className="w-4 h-4" />
                            <span className="text-sm font-medium">Back to Blog</span>
                        </Link>
                    </div>
                </div>

                {/* Hero Section */}
                <div className="relative h-[60vh] min-h-[500px] w-full">
                    <div className="absolute inset-0">
                        <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            className="object-cover"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-surface)] via-[var(--color-surface)]/60 to-transparent"></div>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8 lg:p-12">
                        <div className="pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto ">
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-4xl md:text-5xl lg:text-7xl font-bold text-[var(--color-text)] leading-tight mb-8"
                            >
                                {post.title}
                            </motion.h1>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex flex-wrap items-center gap-4 mb-6"
                            >
                                <span className="px-3 py-1 bg-[var(--color-accent)] text-white text-sm font-bold rounded-full">
                                    {post.category}
                                </span>
                                <div className="flex items-center text-[var(--color-text)]/80 text-sm font-medium bg-[var(--color-surface)]/50 backdrop-blur-sm px-3 py-1 rounded-full">
                                    <Calendar className="w-4 h-4 mr-2" />
                                    {post.date}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* Content Body */}
                <article className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto -mt-12 relative z-10">
                    <div className="bg-[var(--color-surface)] rounded-t-3xl p-1 md:p-0">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="prose prose-lg dark:prose-invert max-w-none text-[var(--color-secondary-surface)]"
                        >
                            <p className="text-xl md:text-2xl font-medium leading-relaxed text-[var(--color-text)] mb-8">
                                {post.excerpt}
                            </p>

                            {/* Placeholder for real rich text content */}
                            <p>
                                Artificial Intelligence is moving faster than regulation, creating a unique challenge for enterprises.
                                In this fast-paced environment, <strong>Governance, Risk, and Compliance (GRC)</strong> teams are often seen as bottlenecks.
                                However, with the right infrastructure, compliance can become an accelerator.
                            </p>

                            <h3>Why Traditional Auditing Fails AI</h3>
                            <p>
                                Stagnant checklists don&apos;t work for probabilistic systems. Large Language Models (LLMs) are non-deterministic, meaning the same input can yield different outputs.
                                Traditional software auditing assumes deterministic behavior.
                            </p>

                            <blockquote>
                                &quot;The goal of AI governance is not just to prevent bad things from happening, but to enable good things to scale securely.&quot;
                            </blockquote>

                            <h3>The Kimova Approach</h3>
                            <p>
                                Our platform, TurboAudit, connects directly to your model endpoints and inference logs. We analyze inputs and outputs in real-time against a policy framework defined by standards like <strong>ISO 42001</strong> and the <strong>EU AI Act</strong>.
                            </p>

                            <ul className="my-8 space-y-2 list-disc list-inside">
                                <li>Real-time bias detection</li>
                                <li>Automated evidence collection</li>
                                <li>Continuous risk scoring</li>
                            </ul>

                            <p>
                                By automating these checks, we allow your data science teams to focus on innovation while ensuring that every deployment is safe and compliant by default.
                            </p>

                            <p className="mt-12 p-6 bg-[var(--color-secondary)]/5 rounded-2xl border border-[var(--color-secondary)]/10 text-sm italic">
                                This is a simulated blog post content for demonstration purposes. In a real application, this content would be fetched from a CMS or Markdown file.
                            </p>

                        </motion.div>
                    </div>
                </article>

                {/* Footer Call to Action */}
                <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
                    <div className="p-12 rounded-3xl bg-gradient-to-br from-[var(--color-accent)] to-blue-600 text-white shadow-2xl">
                        <h3 className="text-3xl font-bold mb-4">Ready to secure your AI?</h3>
                        <p className="text-white/80 mb-8 text-lg">Start your free audit today with Kimova AI.</p>
                        <div className="flex justify-center gap-4">
                            <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-full hover:bg-white/90 transition-colors">
                                Get Started
                            </button>
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </>
    );
}
