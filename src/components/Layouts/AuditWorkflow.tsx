// src/components/sections/AuditWorkflow.tsx
"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { Search, ShieldCheck, FileText, Zap, Database } from "lucide-react";

const STEPS = [
  {
    title: "Plan & Prepare Audit",
    description: "Use Ask ISMS/AIMS agents to explore standards. Analyze your current policies with the Policy Analyzer. Configure your audit structure in the Workbench.",
    icon: Search,
    color: "bg-blue-600",
  },
  {
    title: "Evidence Collection through out audit",
    description: "Upload and tag documents centralised. Link evidence to ISO controls our agents. Collaborate with your team via centralized access.",
    icon: Database,
    color: "bg-indigo-600",
  },
  {
    title: "Audit Fieldwork & Analysis",
    description: "Record findings directly in the Workbench. Use chat assistants for instant guidance. Validate evidence and assess compliance in real-time.",
    icon: Zap,
    color: "bg-violet-600",
  },
  {
    title: "Automated Audit Reporting",
    description: "Transform raw notes into boardroom-ready reports with AI agents, featuring real-time updates and secure, view-only stakeholder access.",
    icon: FileText,
    color: "bg-purple-600",
  },
  {
    title: "Findings Management & Archival",
    description: "Assign findings and track progress in a dedicated auditee portal, maintaining a secure digital archive with a permanent, compliant audit trail.",
    icon: ShieldCheck,
    color: "bg-fuchsia-600",
  },
];

interface WorkflowStepCardProps {
  step: typeof STEPS[number];
  index: number;
  scrollYProgress: MotionValue<number>;
}

const WorkflowStepCard: React.FC<WorkflowStepCardProps> = ({ step, index, scrollYProgress }) => {
  const opacity = useTransform(
    scrollYProgress,
    [index * 0.2, index * 0.2 + 0.1, index * 0.2 + 0.2 + 0.05], // Reveal, Hold, Fade
    [0, 1, 0]
  );

  const scale = useTransform(
    scrollYProgress,
    [index * 0.2, index * 0.2 + 0.1],
    [0.8, 1]
  );

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center p-12 text-center h-full w-full bg-gradient-to-br from-background via-background to-secondary/5"
      style={{
        opacity,
        scale,
        zIndex: STEPS.length - index
      }}
    >
      <div className="flex flex-col items-center">
        <div className={`w-16 h-16 sm:w-24 sm:h-24 rounded-3xl mb-8 flex items-center justify-center shadow-2xl ${step.color} shadow-${step.color}/20`}>
          <step.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">{step.title}</h3>
        <p className="text-base sm:text-lg text-secondary-surface">{step.description}</p>
      </div>
    </motion.div>
  );
};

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
            className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6"
          >
            Seamless <span className="text-accent-main">Audit Workflow</span> Integration
          </motion.h2>
          <p className="text-xl text-secondary-surface max-w-3xl mx-auto leading-relaxed">
            TurboAudit’s Agents are designed to work in harmony across every phase of the audit process.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">

          {/* Left: Sticky Visualization */}
          <div className="hidden lg:block lg:w-1/2 sticky top-32 h-[500px]">
            <div className="relative w-full h-full rounded-3xl overflow-hidden border border-secondary/10 bg-secondary/5 backdrop-blur-sm shadow-2xl">
              {STEPS.map((step, index) => (
                <WorkflowStepCard
                  key={index}
                  step={step}
                  index={index}
                  scrollYProgress={scrollYProgress}
                />
              ))}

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
