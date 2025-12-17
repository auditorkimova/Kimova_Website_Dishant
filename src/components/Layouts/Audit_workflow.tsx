// src/components/sections/AuditWorkflow.tsx
"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Search, ShieldCheck, FileText, Zap, BarChart } from "lucide-react";

const STEPS = [
  {
    title: "Discovery & Scope",
    description: "We analyze your AI models, data pipelines, and compliance gaps to define a precise audit scope.",
    icon: Search,
    color: "bg-blue-500",
  },
  {
    title: "Risk Assessment",
    description: "Our engines quantify risks across security, bias, and performance metrics using ISO 42001 standards.",
    icon: ShieldCheck,
    color: "bg-indigo-500",
  },
  {
    title: "Automated Testing",
    description: "Proprietary agents run thousands of adversarial tests to stress-test your system's robustness.",
    icon: Zap,
    color: "bg-violet-500",
  },
  {
    title: "Compliance Reporting",
    description: "Generate audit-ready reports tailored for regulatory bodies (EU AI Act, NIST, GDPR).",
    icon: FileText,
    color: "bg-purple-500",
  },
  {
    title: "Continuous Monitoring",
    description: "Real-time dashboards track drift and compliance status post-deployment.",
    icon: BarChart,
    color: "bg-fuchsia-500",
  },
];

export const AuditWorkflow: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={containerRef} className="relative bg-background py-32">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

        {/* Section Header */}
        <div className="mb-24 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4"
          >
            The Seamless <span className="text-accent-main">Audit Workflow</span>
          </motion.h2>
          <p className="text-xl text-secondary-surface max-w-2xl mx-auto">
            From discovery to continuous monitoring, our process is designed for speed and precision.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">

          {/* Left: Sticky Visualization */}
          <div className="hidden lg:block lg:w-1/2 sticky top-32 h-[500px]">
            <div className="relative w-full h-full rounded-3xl overflow-hidden border border-secondary/10 bg-secondary/5 backdrop-blur-sm shadow-2xl">
              {STEPS.map((step, index) => {
                // Determine opacity based on scroll range for each step
                // const opacity = useTransform(scrollYProgress, 
                //   [(index) / STEPS.length, (index + 0.5) / STEPS.length, (index + 1) / STEPS.length], 
                //   [0, 1, 0]
                // ); 

                // Simpler logic: show card if scroll is within this step's "zone"
                // Actually framer-motion approach for "sticky reveal" is tricky with just scrollYProgress of container
                // often better to use map and sticky content logic.
                // Let's use a simpler visual approach: All cards stacked, revealing on scroll

                return (
                  <motion.div
                    key={index}
                    className={`absolute inset-0 flex items-center justify-center p-12 text-center h-full w-full bg-gradient-to-br from-background via-background to-secondary/5`}
                    style={{
                      opacity: useTransform(
                        scrollYProgress,
                        [index * 0.2, index * 0.2 + 0.1, index * 0.2 + 0.2 + 0.05], // Reveal, Hold, Fade
                        [0, 1, 0]
                      ),
                      scale: useTransform(
                        scrollYProgress,
                        [index * 0.2, index * 0.2 + 0.1],
                        [0.8, 1]
                      ),
                      zIndex: STEPS.length - index
                    }}
                  >
                    <div className="flex flex-col items-center">
                      <div className={`w-24 h-24 rounded-3xl mb-8 flex items-center justify-center shadow-2xl ${step.color} shadow-${step.color}/20`}>
                        <step.icon className="w-10 h-10 text-white" />
                      </div>
                      <h3 className="text-3xl font-bold text-foreground mb-4">{step.title}</h3>
                      <p className="text-lg text-secondary-surface">{step.description}</p>
                    </div>
                  </motion.div>
                );
              })}

              {/* Default Empty State / Grid Background */}
              <div className="absolute inset-0 z-[-1] opacity-20 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
            </div>
          </div>

          {/* Right: Scrolling Text Steps (For Mobile/Desktop reference) */}
          <div className="lg:w-1/2 flex flex-col space-y-[40vh] pb-[20vh] pt-[10vh]">
            {STEPS.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ margin: "-40% 0px -40% 0px" }}
                className="flex flex-col justify-center"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <span className="text-6xl font-black text-secondary/10">0{index + 1}</span>
                  <div className={`lg:hidden w-12 h-12 rounded-xl flex items-center justify-center ${step.color}`}>
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-foreground mb-4 lg:hidden">{step.title}</h3>
                <h3 className="text-3xl font-bold text-foreground mb-4 hidden lg:block">{step.title}</h3>
                <p className="text-xl text-secondary-surface leading-loose">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
      {/* Spacer to Ensure scroll length */}
      <div className="h-[20vh]" />
    </section>
  );
};
