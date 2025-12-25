"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button/Button";
import { CalendarClock } from "lucide-react";
import { motion, useMotionTemplate, useMotionValue, useTransform, useSpring, Variants } from "framer-motion";
import { demo_meeting } from "@/config/env";


export const HeroBanner: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth out the mouse movement for the parallax effect
  const springConfig = { damping: 25, stiffness: 100 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Parallax transforms - different depths for different elements
  const titleX = useTransform(springX, [-0.5, 0.5], [-20, 20]);
  const titleY = useTransform(springY, [-0.5, 0.5], [-20, 20]);



  function handleMouseMove({ clientX, clientY }: React.MouseEvent) {
    if (!ref.current) return;

    const { left, top, width, height } = ref.current.getBoundingClientRect();

    // Calculate normalized mouse position (-0.5 to 0.5) from center of section
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
  }

  // Animation variants for staggered text
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const wordVariants: Variants = {
    hidden: { opacity: 0, y: 10, filter: "blur(5px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  // Optimized Helper to split text into words instead of characters (Performance optimization)
  const AnimatedText = ({ text, className }: { text: string, className?: string }) => (
    <motion.span className={`inline-block whitespace-pre-wrap ${className}`} variants={containerVariants} initial="hidden" animate="visible">
      {text.split(" ").map((word, index) => {
        return (
          <motion.span
            key={index}
            variants={wordVariants}
            className="inline-block mr-[0.25em]"
            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
          >
            {word}
          </motion.span>
        );
      })}
    </motion.span>
  );

  return (
    <section
      ref={ref}
      className="relative min-h-[100vh] flex items-center justify-center overflow-hidden perspective-1000"
      onMouseMove={handleMouseMove}
    >
      {/* 1. Background Interactive Gradient - Mapped differently for the gradient position */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              800px circle at calc(50% + ${useTransform(springX, [-0.5, 0.5], [-100, 100])}px) calc(50% + ${useTransform(springY, [-0.5, 0.5], [-100, 100])}px),
              rgba(var(--color-accent-rgb), 0.08),
              transparent 80%
            )
          `,
        }}
      />

      {/* Main Content */}
      <div className="mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-5xl text-center">

        {/* Primary Headline with Parallax */}
        <motion.div
          style={{ x: titleX, y: titleY, rotateX: useTransform(springY, [-0.5, 0.5], [5, -5]), rotateY: useTransform(springX, [-0.5, 0.5], [-5, 5]) }}
          className="mb-8"
        >
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tighter text-foreground mb-4 leading-[1.1] sm:leading-[1.1]">
            <div className="block"><AnimatedText text="Future-Proof" /></div>
          </h1>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tighter leading-[1.1] sm:leading-[1.1]">
            <span className="text-[var(--color-accent)] bg-clip-text bg-gradient-to-r from-accent-main to-blue-600 block">
              <AnimatedText text="Intelligent Systems" />
            </span>
          </h1>
        </motion.div>

        {/* Subheadline with different Parallax depth */}
        <motion.p
          className="text-lg sm:text-2xl text-secondary-surface mb-10 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          We provide the auditing infrastructure for the AI era.
          Identify risks, ensure compliance, and scale with confidence.
        </motion.p>

        {/* CTA Group */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <Link href="/contact">
            <Button variant="primary-slide" size="lg" className="h-14 px-8 text-lg rounded-full shadow-lg shadow-accent-main/20 flex-nowrap">
              Start Free Audit
            </Button>
          </Link>

          <Link href={demo_meeting.link} target="_blank" className="flex items-center space-x-3 text-foreground font-medium hover:opacity-80 transition group">
            <div className="w-12 h-12 rounded-full border border-secondary/20 flex items-center justify-center group-hover:scale-110 transition duration-300">
              <CalendarClock className="w-5 h-5 flex-shrink-0" size={"30px"} strokeWidth={"2px"} />
            </div>
            <span>Schedule a demo</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
