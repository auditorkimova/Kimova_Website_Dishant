import React from "react";
import { Header } from "@/components/Layouts/Header";
import { Footer } from "@/components/Layouts/Footer";
import { ScheduleDemoForm } from "@/components/ui/ScheduleDemoForm";


export const metadata = {
    title: "Schedule a Demo | Kimova AI",
    description: "Experience the future of intelligent auditing. Book a personalized demo with our experts.",
};

export default function ScheduleDemoPage() {
    return (
        <div className="min-h-screen bg-background selection:bg-accent-main/30 overflow-hidden">
            <Header />

            <main className="pt-24 sm:pt-32 pb-20 px-4">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                    {/* Left Column: Content */}
                    <div className="space-y-6 sm:space-y-8 text-center lg:text-left flex flex-col items-center lg:items-start">
                        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-accent-main/10 border border-accent-main/20 text-accent-main text-[10px] sm:text-xs font-bold tracking-widest uppercase">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-main opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-main"></span>
                            </span>
                            <span>Live Experience</span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter leading-tight">
                            See <span className="text-accent-main">Intelligence</span> <br /> in Action.
                        </h1>

                        <p className="text-lg sm:text-xl text-secondary-surface max-w-lg leading-relaxed">
                            Discover how Kimova AI can transform your auditing infrastructure with precision, speed, and absolute compliance.
                        </p>

                        <div className="space-y-4 sm:space-y-6 pt-4 w-full max-w-md lg:max-w-lg">
                            {[
                                "Personalized walkthrough of our platform",
                                "Deep dive into AI-driven risk assessment",
                                "Custom solution architecting for your needs",
                                "Q&A with our senior technology partners"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center space-x-4 text-left">
                                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent-main/20 border border-accent-main/30 flex items-center justify-center text-accent-main">
                                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <span className="text-foreground/80 font-medium text-sm sm:text-base">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Form */}
                    <div className="relative">
                        {/* Background glows */}
                        <div className="absolute -top-20 -left-20 w-64 h-64 bg-accent-main/10 blur-[100px] rounded-full" />
                        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-600/10 blur-[100px] rounded-full" />

                        <ScheduleDemoForm />
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    );
}
