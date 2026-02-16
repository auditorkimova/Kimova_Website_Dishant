"use client";

import React, { useRef } from "react";
import { m, useScroll, useTransform, useSpring, MotionValue } from "framer-motion";

interface ParallaxWrapperProps {
  children: React.ReactNode;
  depth?: number; // 0 = no parallax, 1 = normal scroll, >1 = faster, <1 = slower (background)
  offset?: number; // Initial vertical offset in pixels
  className?: string;
  smooth?: boolean; // Whether to apply spring smoothing
}

export const ParallaxWrapper: React.FC<ParallaxWrapperProps> = ({
  children,
  depth = 0.5,
  offset = 0,
  className = "",
  smooth = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Calculate the parallax distance
  // If depth is 0.5, it moves half as fast as the scroll (background feel)
  // If depth is 2, it moves twice as fast (foreground feel)
  // We map the scroll progress (0 to 1) to a translation value
  // A typical section height might be 800px.
  // We want the element to move `depth * distance`.
  const y = useTransform(scrollYProgress, [0, 1], [offset, offset - 200 * depth]);
  
  const springConfig = { damping: 15, stiffness: 100, mass: 0.1 };
  const smoothY = useSpring(y, springConfig);

  return (
    <m.div 
      ref={ref} 
      style={{ y: smooth ? smoothY : y }} 
      className={`relative will-change-transform ${className}`}
    >
      {children}
    </m.div>
  );
};
