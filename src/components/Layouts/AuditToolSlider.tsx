"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ListChecks, Zap, Search, Bot, ArrowRight } from "lucide-react";
import { Button } from "../ui/Button/Button";

// Data structure for the toolkit items
const TOOLKIT_ITEMS = [
  {
    id: 0,
    icon: ListChecks,
    title: "AI Audit Workbench",
    headline: "Centralized Command",
    description:
      "Manage your audit lifecycle end-to-end: secure document storage, task assignment, and seamless team collaboration.",
    gradient: "from-indigo-500/20 to-blue-600/5",
    border: "border-indigo-500/20",
    href: "/services/ai-audit",
  },
  {
    id: 1,
    icon: Zap,
    title: "Intelligent Reporting",
    headline: "Automated Documentation",
    description:
      "Transform raw audit notes into polished reports. Auto-generate summaries and action plans with guaranteed data integrity.",
    gradient: "from-blue-500/20 to-cyan-500/5",
    border: "border-blue-500/20",
    href: "/services/audit-scribe",
  },
  {
    id: 2,
    icon: Search,
    title: "Policy Analyzer",
    headline: "Real-Time Validation",
    description:
      "Clause-by-clause analysis against standards like ISO 42001. Identify compliance gaps and map evidence instantly.",
    gradient: "from-teal-500/20 to-emerald-500/5",
    border: "border-teal-500/20",
    href: "/services/policy-analyser",
  },
  {
    id: 3,
    icon: Bot,
    title: "Expert Chat Assistants",
    headline: "Instant Guidance",
    description:
      "Access instant, reliable guidance on ISO methodology, control requirements, and AI-specific compliance on-demand.",
    gradient: "from-purple-500/20 to-pink-500/5",
    border: "border-purple-500/20",
    href: "/services/ask-isms",
  },
];

export const AuditToolSlider: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Transform vertical scroll into horizontal movement
  // We scroll -100% of the content width minus the viewport width essentially
  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-75%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-background">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">

        {/* Background Elements */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(var(--color-accent-rgb),0.03),transparent_70%)]"></div>

        {/* Intro Text (Absolute positioned to stay visible or slide out? Let's make it part of the flow but static initially) 
            Actually, for a pure horizontal scroll, usually the title is part of the scroll or fixed.
            Let's put a fixed header that fades out.
        */}
        <div className="absolute top-12 left-0 right-0 z-20 text-center px-4">
          <motion.div style={{ opacity: useTransform(scrollYProgress, [0, 0.2], [1, 0]) }}>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Core <span className="text-accent-main">Modules</span></h2>
            <p className="text-secondary-surface text-lg">Scroll to explore the suite</p>
          </motion.div>
        </div>

        <motion.div style={{ x }} className="flex gap-8 px-12 md:px-24">
          {TOOLKIT_ITEMS.map((item) => (
            <div
              key={item.id}
              className={`group relative h-[60vh] w-[85vw] md:w-[45vw] lg:w-[35vw] flex-shrink-0 rounded-3xl border ${item.border} bg-secondary/5 backdrop-blur-sm overflow-hidden transition-colors hover:border-accent-main/30 flex flex-col justify-between p-8 md:p-12`}
            >
              {/* Gradient BG */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-20 group-hover:opacity-30 transition-opacity`} />

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-foreground/5 flex items-center justify-center mb-8 text-foreground group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-semibold uppercase tracking-widest text-secondary-surface mb-2">{item.title}</h3>
                <h4 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">{item.headline}</h4>
                <p className="text-lg text-secondary-surface leading-relaxed">{item.description}</p>
              </div>

              <div className="relative z-10 mt-8">
                <Link href={item.href}>
                  <Button variant="ghost" className="p-0 hover:bg-transparent text-accent-main group-hover:translate-x-2 transition-transform">
                    Explore Module <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
