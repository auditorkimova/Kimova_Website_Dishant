"use client";

import React, { useRef } from "react";
import { m, useScroll, useTransform, MotionValue, useSpring } from "framer-motion";
import { Search, ShieldCheck, FileText, Zap, Database } from "lucide-react";

// --- Data ---
const STEPS = [
  {
    title: "Plan & Prepare Audit",
    description: "Use Ask ISMS/AIMS agents to explore standards. Analyze your current policies with the Policy Analyzer. Configure your audit structure in the Workbench.",
    icon: Search,
    color: "from-blue-500 to-cyan-400",
    bg: "bg-blue-500/10",
  },
  {
    title: "Evidence Collection",
    description: "Upload and tag documents centrally. Link evidence to ISO controls with our agents. Collaborate with your team via centralized access.",
    icon: Database,
    color: "from-indigo-500 to-purple-400",
    bg: "bg-indigo-500/10",
  },
  {
    title: "Fieldwork & Analysis",
    description: "Record findings directly in the Workbench. Use chat assistants for instant guidance. Validate evidence and assess compliance in real-time.",
    icon: Zap,
    color: "from-violet-500 to-fuchsia-400",
    bg: "bg-violet-500/10",
  },
  {
    title: "Automated Reporting",
    description: "Transform raw notes into boardroom-ready reports with AI agents, featuring real-time updates and secure, view-only stakeholder access.",
    icon: FileText,
    color: "from-purple-500 to-pink-400",
    bg: "bg-purple-500/10",
  },
  {
    title: "Findings & Archival",
    description: "Assign findings and track progress in a dedicated auditee portal, maintaining a secure digital archive with a permanent, compliant audit trail.",
    icon: ShieldCheck,
    color: "from-fuchsia-500 to-rose-400",
    bg: "bg-fuchsia-500/10",
  },
];

// --- Visual Component (Sticky) ---
// Displays ONLY the abstract visual representation (Icon + Glow + Number)
// No text repetition here.
const StepVisual = ({
  step,
  index,
  scrollYProgress,
}: {
  step: (typeof STEPS)[0];
  index: number;
  scrollYProgress: MotionValue<number>;
}) => {
  // Use a small range around the step's "active" point (e.g., index / length)
  // to control opacity/scale.
  const stepStart = index / STEPS.length;
  const stepEnd = (index + 1) / STEPS.length;
  const stepMid = index / (STEPS.length - 1);

  // opacity: Peak at Mid -> Fade out
  const opacity = useTransform(
    scrollYProgress,
    [stepMid - 0.15, stepMid, stepMid + 0.15],
    [0, 1, 0]
  );

  const scale = useTransform(
    scrollYProgress,
    [stepMid - 0.15, stepMid, stepMid + 0.15],
    [0.85, 1, 0.85]
  );

  const y = useTransform(
    scrollYProgress,
    [stepMid - 0.2, stepMid, stepMid + 0.2],
    [20, 0, -20]
  );

  return (
    <m.div
      style={{ opacity, scale, y }}
      className="absolute inset-0 flex items-center justify-center p-8 pointer-events-none"
    >
      <div className="relative flex items-center justify-center w-64 h-64">
        {/* Animated Glow/Blob Background */}
        <div
          className={`absolute inset-0 rounded-full blur-3xl opacity-40 bg-gradient-to-tr ${step.color}`}
        />

        {/* Central Card/Icon Container */}
        <div className="relative z-10 w-40 h-40 bg-background/50 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl flex items-center justify-center transform rotate-3 transition-transform duration-700 hover:rotate-0">
          <step.icon className="w-16 h-16 text-foreground/80" strokeWidth={1.5} />
        </div>

        {/* Floating Number */}
        <div className="absolute -top-4 -right-4 w-16 h-16 bg-white dark:bg-zinc-900 rounded-full flex items-center justify-center shadow-lg border border-white/10 z-20">
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-gray-900 to-gray-500 dark:from-white dark:to-gray-500">
            0{index + 1}
          </span>
        </div>
      </div>
    </m.div>
  );
};

// --- Narrative Component (Scrolling Text) ---
// Handles the entry/exit motion of the text content.
const StepDetail = ({
  step,
  index,
  scrollYProgress,
}: {
  step: (typeof STEPS)[0];
  index: number;
  scrollYProgress: MotionValue<number>;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  // Calculate steps based on shared scroll progress
  const stepStart = index / STEPS.length;
  const stepEnd = (index + 1) / STEPS.length;
  const stepMid = index / (STEPS.length - 1);

  // Parallax & Curve Logic
  const y = useTransform(scrollYProgress, [stepMid - 0.5, stepMid + 0.5], [50, -50]);

  // opacity: Fade in -> Peak at Mid -> Fade out
  const opacity = useTransform(
    scrollYProgress,
    [stepMid - 0.2, stepMid, stepMid + 0.2],
    [0, 1, 0]
  );

  // x: Gentle "curve"
  const x = useTransform(
    scrollYProgress,
    [stepMid - 0.2, stepMid, stepMid + 0.2],
    [20, 0, -20]
  );

  // scale: Subtle zoom in
  const scale = useTransform(
    scrollYProgress,
    [stepMid - 0.2, stepMid, stepMid + 0.2],
    [0.95, 1, 0.95]
  );

  return (
    <m.div
      ref={ref}
      style={{ opacity, y, x, scale }}
      className="flex flex-col justify-center h-screen py-12 lg:py-24 border-l border-white/10 lg:border-none pl-8 lg:pl-0 origin-left snap-start"
    >
      {/* Mobile Icon (Visible only on small screens) */}
      <div className="lg:hidden mb-6 flex items-center gap-4">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br ${step.color} shadow-lg`}>
          <step.icon className="w-6 h-6 text-white" />
        </div>
        <span className="text-4xl font-bold opacity-10">0{index + 1}</span>
      </div>

      <div className={`${step.bg} w-fit px-4 py-1.5 rounded-full mb-4 hidden lg:inline-block`}>
        <span className={`text-sm font-semibold bg-clip-text text-transparent bg-gradient-to-r ${step.color}`}>
          Step 0{index + 1}
        </span>
      </div>

      <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
        {step.title}
      </h3>

      <p className="text-lg md:text-xl text-muted-foreground leading-loose">
        {step.description}
      </p>
    </m.div>
  );
};

// --- Main Component ---
export const AuditWorkflow: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const springyProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section className="relative bg-background py-24 md:py-32">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20 lg:mb-32">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
              Seamless <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent)] to-violet-500">Audit Workflow</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              TurboAudit agents work in harmony across every phase, transforming complex tasks into a streamlined, automated process.
            </p>
          </m.div>
        </div>

        <div ref={containerRef} className="flex flex-col lg:flex-row gap-8 lg:gap-12 relative">

          {/* Left Panel: Sticky Visuals (Desktop) */}
          {/* Hidden on mobile, visible on lg screens */}
          <div className="hidden lg:block lg:w-1/2 relative">
            <div className="sticky top-0 h-screen w-full flex items-center justify-center">
              <div className="relative w-full h-full rounded-[2.5rem] bg-secondary/5 border border-white/5 overflow-hidden backdrop-blur-sm">

                {/* Background Grid Pattern */}
                <div className="absolute inset-0 z-0 opacity-[0.03] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

                {/* Render Steps Visuals */}
                {STEPS.map((step, index) => (
                  <StepVisual
                    key={index}
                    step={step}
                    index={index}
                    scrollYProgress={springyProgress}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel: Scrolling Narrative with Snapping */}
          <div className="lg:w-1/2 flex flex-col pt-12 lg:pt-0 snap-y snap-mandatory">
            {STEPS.map((step, index) => (
              <StepDetail
                key={index}
                step={step}
                index={index}
                scrollYProgress={springyProgress}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Footer spacer if needed */}
      <div className="h-24 lg:h-0"></div>
    </section>
  );
};
