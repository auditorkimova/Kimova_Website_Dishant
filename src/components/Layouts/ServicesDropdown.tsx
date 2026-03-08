"use client";

import React, { useState } from "react";
import Link from "next/link";
import { m, AnimatePresence, hover } from "framer-motion";
import { ArrowRight, Cpu, FileCode, FileText, MessageSquare } from "lucide-react";

// Define the services data structure
interface ServiceItem {
  title: string;
  href: string;
  description: string;
  icon: React.ElementType;
  learnMore?: string;
}

export const services: ServiceItem[] = [
  {
    title: "AI Audit Agent",
    href: "/services/ai-audit-agent",
    description: "Comprehensive evaluation of your AI models for bias, robustness, and performance consistency.",
    icon: Cpu,
    learnMore: "https://www.iso.org/standard/27001",
  },
  {
    title: "Policy Analyser Agent",
    href: "/services/policy-analyser-agent",
    description: "Instantly identify policy gaps against ISO 27001 and other industry frameworks with AI-driven precision.",
    icon: FileText,
    learnMore: "https://www.iso.org/standard/27001",
  },
  {
    title: "Ask Agents",
    href: "/services/ask-agents",
    description: "Get instant, expert-like guidance on ISO 27001 controls and implementation steps.",
    icon: MessageSquare,
    learnMore: "https://www.iso.org/standard/27001",
  },
  {
    title: "AuditScribe Agent",
    href: "/services/audit-scribe-agent",
    description: "Transform raw audit notes into professional, auditor-ready reports instantly using advanced AI.",
    icon: FileCode,
    learnMore: "https://www.iso.org/standard/27001",
  },
];

export const ServicesDropdown: React.FC = () => {
  const [hoveredService, setHoveredService] = useState<ServiceItem>(services[0]);

  return (
    <m.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.95 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="absolute top-full left-0 mt-4 w-[600px] bg-[var(--color-surface)] backdrop-blur-6xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden p-2 grid grid-cols-2 gap-2"
    >
      {/* Left Column: List of Services */}
      <div className="flex flex-col space-y-1 p-2">
        {services.map((service) => (
          <Link
            key={service.title}
            href={service.href}
            onMouseEnter={() => setHoveredService(service)}
            className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group ${hoveredService.title === service.title
              ? "bg-secondary/10 text-foreground"
              : "text-secondary-surface hover:text-foreground hover:bg-secondary/5"
              }`}
          >
            <div className="flex items-center space-x-3">
              <service.icon
                className={`w-5 h-5 transition-colors ${hoveredService.title === service.title
                  ? "text-accent-main"
                  : "text-secondary-surface"
                  }`}
              />
              <span className="font-medium">{service.title}</span>
            </div>
            <ArrowRight
              className={`w-4 h-4 transition-transform ${hoveredService.title === service.title
                ? "opacity-100 translate-x-0 text-accent-main"
                : "opacity-0 -translate-x-2"
                }`}
            />
          </Link>
        ))}
      </div>

      {/* Right Column: Dynamic Description Panel */}
      <div className="bg-secondary/5 rounded-xl p-6 flex flex-col justify-center relative overflow-hidden">
        {/* Decorative ambient background */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent-main/10 blur-3xl rounded-full" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-600/10 blur-2xl rounded-full" />

        <AnimatePresence mode="wait">
          <m.div
            key={hoveredService.title}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
            className="relative z-10"
          >
            <div className="mb-4 w-12 h-12 rounded-lg bg-background border border-white/10 flex items-center justify-center shadow-sm">
              <hoveredService.icon className="w-6 h-6 text-accent-main" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">
              {hoveredService.title}
            </h3>
            <p className="text-sm text-secondary-surface leading-relaxed">
              {hoveredService.description}
            </p>
            <Link target="_blank" href={hoveredService?.learnMore ?? "#"} className="mt-6 flex items-center text-xs font-semibold text-accent-main uppercase tracking-wider">
              Learn more <ArrowRight className="w-3 h-3 ml-1" />
            </Link>
          </m.div>
        </AnimatePresence>
      </div>
    </m.div>
  );
};
