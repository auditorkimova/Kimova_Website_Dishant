"use client";

import React, { useRef, useEffect, useCallback } from "react";

// ── Types ──────────────────────────────────────────────────────────
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  opacityDir: number;
}

interface MatrixDrop {
  x: number;
  y: number;
  speed: number;
  chars: string[];
  length: number;
  opacity: number;
}

interface NetworkNode {
  x: number;
  y: number;
  label: string;
  connections: number[];
  pulsePhase: number;
}

// ── Constants ──────────────────────────────────────────────────────
const ACCENT = "#439bff";
const ACCENT_DIM = "rgba(67,155,255,0.12)";
const ACCENT_GLOW = "rgba(67,155,255,0.5)";
const ACCENT_BRIGHT = "rgba(120,200,255,0.9)";
const GREEN = "rgba(52,211,153,0.8)";
const GREEN_DIM = "rgba(52,211,153,0.15)";
const AMBER = "rgba(251,191,36,0.8)";
const RED_DIM = "rgba(248,113,113,0.6)";
const PARTICLE_COUNT = 50;
const MATRIX_COLUMNS = 10;
const MATRIX_CHARS = "01RISKAUDITGOVERNCOMPLIANCEISO42001";

// ── Helper ─────────────────────────────────────────────────────────
const rand = (min: number, max: number) => Math.random() * (max - min) + min;

const NETWORK_LABELS = [
  "Risk", "Audit", "ISO 42001", "EU AI Act",
  "SOC 2", "Govern", "Policy", "Monitor",
  "Classify", "Report", "Evidence", "Control",
];

// ── Component ──────────────────────────────────────────────────────
export const TechBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const stateRef = useRef<{
    particles: Particle[];
    matrixDrops: MatrixDrop[];
    networkNodes: NetworkNode[];
    hudAngle: number;
    riskScore: number;
    riskDir: number;
    time: number;
    w: number;
    h: number;
  } | null>(null);


  // ── Animation loop ─────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = window.devicePixelRatio || 1;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initState(w, h);
    };

    resize();
    window.addEventListener("resize", resize);

    const loop = () => {
      draw(ctx);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [initState, draw]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};
