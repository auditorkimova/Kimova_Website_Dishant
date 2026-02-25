"use client";
import React, { useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button/Button";
import { CalendarClock } from "lucide-react";
import { m, useMotionTemplate, useMotionValue, useTransform, useSpring } from "framer-motion";
import { demo_meeting } from "@/config/env";
import Image from "next/image";
import { useTheme } from "../providers/ThemeContext";

// GSAP-style Staggered Text Component
const StaggeredText = ({ text, className }: { text: string; className?: string }) => {
  const letters = Array.from(text);

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 50,
      x: -20, // subtle slide in
    },
  };

  return (
    <m.div
      style={{ display: "flex", overflow: "hidden" }}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={className}
    >
      {letters.map((letter, index) => (
        <m.span variants={child} key={index}>
          {letter === " " ? "\u00A0" : letter}
        </m.span>
      ))}
    </m.div>
  );
};

export const HeroBanner: React.FC = () => {
  const { mode } = useTheme();
  const ref = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 35, stiffness: 100 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Parallax transforms for various depths
  const contentX = useTransform(springX, [-0.5, 0.5], [-20, 20]);
  const contentY = useTransform(springY, [-0.5, 0.5], [-10, 10]);

  function handleMouseMove({ clientX, clientY }: React.MouseEvent) {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background bg-grid-dots pt-24 pb-16 lg:pt-28 lg:pb-20"
      onMouseMove={handleMouseMove}
    >

      {/* Background Layers */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">

        {/* ── High-Visibility Smoky Gradient ─────────────────────────────── */}
        <style>{`
          @keyframes orb-drift-a {
            0%   { transform: translate(0px, 0px) scale(1); }
            33%  { transform: translate(220px, -180px) scale(1.15); }
            66%  { transform: translate(-150px, 150px) scale(0.92); }
            100% { transform: translate(0px, 0px) scale(1); }
          }
          @keyframes orb-drift-b {
            0%   { transform: translate(0px, 0px) scale(1); }
            33%  { transform: translate(-280px, 200px) scale(1.1); }
            66%  { transform: translate(180px, -220px) scale(0.9); }
            100% { transform: translate(0px, 0px) scale(1); }
          }
          @keyframes orb-drift-c {
            0%   { transform: translate(0px, 0px) scale(1); }
            50%  { transform: translate(160px, -160px) scale(1.2); }
            100% { transform: translate(0px, 0px) scale(1); }
          }
        `}</style>
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {/* Orb 1 – Blue/Cyan — centered behind the headline */}
          <div
            className="absolute rounded-full"
            style={{
              width: 700,
              height: 700,
              top: "15%",
              left: "50%",
              transform: "translateX(-50%)",
              background: "radial-gradient(circle, rgba(56,189,248,0.45) 0%, transparent 70%)",
              filter: "blur(90px)",
              willChange: "transform",
              animation: "orb-drift-a 16s ease-in-out infinite",
            }}
          />
          {/* Orb 2 – Violet/Purple — bottom-right ambient */}
          <div
            className="absolute rounded-full"
            style={{
              width: 750,
              height: 750,
              bottom: "0%",
              right: "0%",
              background: "radial-gradient(circle, rgba(139,92,246,0.45) 0%, transparent 70%)",
              filter: "blur(100px)",
              willChange: "transform",
              animation: "orb-drift-b 20s ease-in-out infinite",
            }}
          />
          {/* Orb 3 – Pink — subtle mid accent */}
          <div
            className="absolute rounded-full"
            style={{
              width: 450,
              height: 450,
              top: "40%",
              left: "15%",
              background: "radial-gradient(circle, rgba(244,114,182,0.3) 0%, transparent 70%)",
              filter: "blur(80px)",
              willChange: "transform",
              animation: "orb-drift-c 13s ease-in-out infinite",
            }}
          />
        </div>

        {/* Interactive Mouse Gradient Overlay */}
        <m.div
          className="absolute inset-0"
          style={{
            background: useMotionTemplate`
              radial-gradient(
                600px circle at calc(50% + ${useTransform(springX, [-0.5, 0.5], [-300, 300])}px) calc(50% + ${useTransform(springY, [-0.5, 0.5], [-300, 300])}px),
                rgba(var(--color-accent-rgb), 0.1),
                transparent 80%
              )
            `,
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <m.div
          className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-8"
          style={{ x: contentX, y: contentY }}
        >
          {/* Badge — more authoritative */}
          <m.div
            className="flex items-center gap-2.5 py-2 px-4 rounded-full border border-accent-main/30 bg-accent-main/10 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative flex-shrink-0">
              <div className="w-2 h-2 rounded-full bg-accent-main" />
              <div className="absolute inset-0 w-2 h-2 rounded-full bg-accent-main animate-ping" />
            </div>
            <span className="text-xs font-bold tracking-[0.18em] text-accent-main uppercase">
              Agentic AI — Built for Audit Teams
            </span>
          </m.div>

          {/* Heading + secondary brand */}
          <m.div
            className="space-y-3"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          >
            <h1 className="text-6xl sm:text-8xl lg:text-9xl font-black tracking-tight leading-[0.9]">
              <StaggeredText text="TurboAudit" className="text-accent-main justify-center" />
            </h1>

            {/* Brand attribution — clearly secondary, smaller, dimmer */}
            <div className="flex items-center justify-center gap-2 mt-3 opacity-50">
              <span className="text-sm font-normal text-foreground tracking-wide">by</span>
              <Image
                src={mode === "dark" ? "/images/logo_main_dark_.png" : "/images/logo_main_.png"}
                alt="Kimova AI Logo"
                width={120}
                height={30}
                className="h-6 w-auto object-contain"
              />
            </div>

            {/* Subheading — high contrast, benefit-led */}
            <p className="max-w-2xl mx-auto text-xl sm:text-2xl text-foreground/80 leading-relaxed font-medium pt-3">
              Eliminate audit risk. Ensure compliance.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent)] to-violet-400 font-semibold">
                Powered by Agentic AI
              </span>{" "}
              — trusted by leading audit firms.
            </p>
          </m.div>

          {/* CTAs */}
          <m.div
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Link href="/contact" className="w-full sm:w-auto">
              <Button
                variant="primary-slide"
                size="lg"
                className="h-13 px-10 text-base rounded-2xl shadow-xl shadow-accent-main/15 hover:shadow-accent-main/30 transition-all duration-500 w-full sm:w-auto font-bold"
              >
                Start Free Audit
              </Button>
            </Link>

            <Link
              href={demo_meeting.link}
              target="_blank"
              className="group flex items-center justify-center gap-3 px-8 h-13 rounded-2xl border border-foreground/10 bg-foreground/[0.03] hover:bg-foreground/[0.06] hover:border-foreground/20 transition-all duration-300 w-full sm:w-auto"
            >
              <CalendarClock className="w-4 h-4 text-accent-main group-hover:scale-110 transition-transform duration-300" />
              <span className="font-semibold tracking-tight text-foreground/80 text-sm">Schedule a Demo</span>
            </Link>
          </m.div>
        </m.div>
      </div>
    </section>
  );
};