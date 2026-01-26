"use client";

import React from "react";
import Image from "next/image";

export const MissionSection = () => {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div>
                    <span className="text-[var(--color-accent)] font-semibold tracking-wider uppercase text-sm mb-4 block">Our Mission</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-6 leading-tight">
                        To enable the safe adoption of AI through automated governance.
                    </h2>
                    <p className="text-lg text-[var(--color-secondary-surface)] leading-relaxed mb-6">
                        At Kimova AI, we believe transparency isn&apos;t just a regulatory requirement&mdash;it&apos;s a competitive advantage. Our TurboAudit platform empowers organizations to prove the reliability of their AI systems instantly.
                    </p>
                </div>
                <div className="relative h-[400px] w-full rounded-3xl overflow-hidden shadow-2xl">
                    <Image
                        src="/images/gallery/image3.jpg"
                        alt="Kimova AI Audit Workflow"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>
        </section>
    );
};
