"use client";

import React from "react";
import { Mail, Phone, MapPin, Linkedin, Twitter, Github, MessageSquare } from "lucide-react";
import { ContactForm } from "@/components/ui/ContactForm";

export const InfoSection = () => {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 -mt-20">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

                {/* Contact Info (Left - 2 Cols) */}
                <div className="lg:col-span-2 space-y-10">
                    <div>
                        <h2 className="text-3xl font-bold text-[var(--color-text)] mb-6">Contact Information</h2>
                        <p className="text-[var(--color-secondary-surface)] text-lg mb-8">
                            Fill out the form and our team will get back to you within 24 hours.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {/* Email */}
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-[var(--color-accent)]/10 rounded-2xl flex items-center justify-center shrink-0 text-[var(--color-accent)]">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h4 className="text-sm font-semibold text-[var(--color-secondary-surface)] uppercase tracking-wider mb-1">Email Us</h4>
                                <p className="text-lg font-medium text-[var(--color-text)]">hello@kimova.ai</p>
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-[var(--color-accent)]/10 rounded-2xl flex items-center justify-center shrink-0 text-[var(--color-accent)]">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h4 className="text-sm font-semibold text-[var(--color-secondary-surface)] uppercase tracking-wider mb-1">Call Us</h4>
                                <p className="text-lg font-medium text-[var(--color-text)]">+1 (555) 123-4567</p>
                            </div>
                        </div>

                        {/* Location */}
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-[var(--color-accent)]/10 rounded-2xl flex items-center justify-center shrink-0 text-[var(--color-accent)]">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h4 className="text-sm font-semibold text-[var(--color-secondary-surface)] uppercase tracking-wider mb-1">Location</h4>
                                <p className="text-lg font-medium text-[var(--color-text)]">
                                    123 AI Boulevard, Silicon Valley<br />
                                    California, USA
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="pt-8">
                        <h4 className="text-sm font-semibold text-[var(--color-secondary-surface)] uppercase tracking-wider mb-6">Follow Our Journey</h4>
                        <div className="flex gap-4">
                            {[
                                { icon: Linkedin, href: "#", name: "LinkedIn" },
                                { icon: Twitter, href: "#", name: "Twitter" },
                                { icon: Github, href: "#", name: "GitHub" },
                                { icon: MessageSquare, href: "#", name: "Discord" }
                            ].map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    className="w-12 h-12 bg-foreground/[0.05] hover:bg-[var(--color-accent)]/20 hover:text-[var(--color-accent)] border border-foreground/10 rounded-2xl flex items-center justify-center transition-all duration-300 group"
                                    aria-label={social.name}
                                >
                                    <social.icon size={20} className="transition-transform group-hover:scale-110" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Contact Form (Right - 3 Cols) */}
                <div className="lg:col-span-3">
                    <ContactForm />
                </div>
            </div>
        </section>
    );
};
