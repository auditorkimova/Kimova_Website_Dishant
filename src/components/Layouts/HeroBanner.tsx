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

  const bgGlow1X = useTransform(springX, [-0.5, 0.5], [-80, 80]);
  const bgGlow2X = useTransform(springX, [-0.5, 0.5], [80, -80]);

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
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background bg-grid-dots py-20 lg:py-32"
      onMouseMove={handleMouseMove}
    >
      {/* Immersive Background Layers */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Animated Glows */}
        <m.div
          className="absolute top-[10%] left-[20%] w-[50%] h-[50%] rounded-full bg-accent-main/10"
          style={{ x: bgGlow1X, filter: "blur(100px)" }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <m.div
          className="absolute bottom-[10%] right-[20%] w-[40%] h-[40%] rounded-full bg-accent-sub/10"
          style={{ x: bgGlow2X, filter: "blur(100px)" }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />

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
          className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-10"
          style={{ x: contentX, y: contentY }}
        >
          {/* Badge */}
          <m.div
            className="flex items-center gap-2 py-1.5 px-3.5 rounded-full border border-accent-main/20 bg-accent-main/5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative">
              <div className="w-2 h-2 rounded-full bg-accent-main" />
              <div className="absolute inset-0 w-2 h-2 rounded-full bg-accent-main animate-ping" />
            </div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-accent-main uppercase">
              Agentic AI Workbench
            </span>
          </m.div>

          {/* Large Consolidated Heading */}
          <m.div
            className="space-y-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          >
            <h1 className="text-5xl sm:text-8xl lg:text-9xl font-black tracking-tight leading-[0.9] flex flex-col items-center">
              <StaggeredText text="TurboAudit" className="text-accent-main" />
              <span className="flex flex-row items-center justify-center gap-4 text-foreground text-4xl sm:text-5xl lg:text-6xl tracking-tighter mt-4 font-bold opacity-90">
                <span className="opacity-50 font-normal">by</span>
                <Image
                  src={mode === "dark" ? "/images/logo_main_dark_.png" : "/images/logo_main_.png"}
                  alt="Kimova AI Logo"
                  width={240}
                  height={60}
                  className="h-10 sm:h-12 lg:h-14 w-auto object-contain"
                />
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg sm:text-xl text-secondary-surface/70 leading-relaxed font-medium pt-4">
              TurboAudit - The <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent)] to-violet-500">Agentic AI Workbench</span>  for Auditors and Consultancies
              one stop solution for all auditors
            </p>
          </m.div>

          {/* Harmonized CTAs */}
          <m.div
            className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto pt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Link href="/contact" className="w-full sm:w-auto">
              <Button
                variant="primary-slide"
                size="lg"
                className="h-14 px-10 text-lg rounded-2xl shadow-xl shadow-accent-main/10 hover:shadow-accent-main/20 transition-all duration-500 w-full sm:w-auto font-bold"
              >
                Start Free Audit
              </Button>
            </Link>

            <Link
              href={demo_meeting.link}
              target="_blank"
              className="group flex items-center justify-center gap-3 px-10 h-14 rounded-2xl border border-foreground/[0.08] bg-foreground/[0.02] hover:bg-foreground/[0.05] hover:border-foreground/[0.15] transition-all duration-300 w-full sm:w-auto overflow-hidden relative"
            >
              <CalendarClock className="w-5 h-5 text-accent-main group-hover:scale-110 transition-transform duration-300" />
              <span className="font-bold tracking-tight text-foreground/90">Schedule Demo</span>
            </Link>
          </m.div>
        </m.div>
      </div>
    </section>
  );
};
