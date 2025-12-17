"use client";

import { useMotionTemplate, useMotionValue, motion, animate } from "framer-motion";
import { useEffect } from "react";

export const MouseGradient = () => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const radius = useMotionValue(600); // Default radius

    useEffect(() => {
        function handleMouseMove({ clientX, clientY }: MouseEvent) {
            mouseX.set(clientX);
            mouseY.set(clientY);
        }

        function handleMouseDown() {
            // Animate to larger size on click/hold
            animate(radius, 900, { duration: 0.6, type: "spring" });
        }

        function handleMouseUp() {
            // Animate back to default size on release
            animate(radius, 600, { duration: 0.6, type: "spring" });
        }

        // Listen to window mouse events
        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mousedown", handleMouseDown);
        window.addEventListener("mouseup", handleMouseUp);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mousedown", handleMouseDown);
            window.removeEventListener("mouseup", handleMouseUp);
        };
    }, [mouseX, mouseY, radius]);

    return (
        <motion.div
            className="pointer-events-none fixed inset-0 z-50 transition-opacity duration-300"
            style={{
                background: useMotionTemplate`
          radial-gradient(
            ${radius}px circle at ${mouseX}px ${mouseY}px,
            rgba(var(--color-accent-rgb), 0.30),
            transparent 80%
          )
        `,
            }}
        />
    );
};
