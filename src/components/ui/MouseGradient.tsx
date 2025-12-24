"use client";

import { useMotionTemplate, useMotionValue, motion, animate, useSpring } from "framer-motion";
import { useEffect } from "react";

export const MouseGradient = () => {
    // Elastic spring physics for smooth, laggy follow
    const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
    const mouseX = useSpring(0, springConfig);
    const mouseY = useSpring(0, springConfig);

    // Radius for the gradient with its own spring config
    const radius = useMotionValue(600);
    const radiusSpring = useSpring(radius, { damping: 20, stiffness: 200 });

    useEffect(() => {
        function handleMouseMove({ clientX, clientY }: MouseEvent) {
            mouseX.set(clientX);
            mouseY.set(clientY);
        }

        function handleMouseDown() {
            // Expands aggressively on click
            radius.set(1200);
        }

        function handleMouseUp() {
            // Returns to normal
            radius.set(600);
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

    const background = useMotionTemplate`
        radial-gradient(
            ${radiusSpring}px circle at ${mouseX}px ${mouseY}px,
            rgba(var(--color-accent-rgb), 0.25),
            transparent 80%
        )
    `;

    return (
        <motion.div
            className="pointer-events-none fixed inset-0 z-50 transition-opacity duration-300"
            style={{ background }}
        />
    );
};
