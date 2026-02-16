// src/components/layouts/Footer.tsx
"use client";

import React from "react";
import Link from "next/link";
import { m } from "framer-motion";
import {
  Facebook,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
  Phone,
  Mail,
} from "lucide-react";
import { company, contact, social } from "@/config/env";
import { ColorSchemeSwitcher } from "@/components/ui/ColorSchemeSwitcher";

// Data structure for the footer navigation
const FOOTER_LINKS = [
  {
    title: "Connect",
    links: [
      { name: "Request a Meeting", href: "/contact/meeting" },
      { name: "Subscribe to Newsletter", href: "/subscribe" },
      { name: "Contact Us", href: "/contact" },
      { name: "Submit RFP", href: "/contact/rfp" },
      { name: "Careers", href: "/careers" },
      { name: "Partnerships", href: "/partnerships" },
    ],
  },
  {
    title: "About",
    links: [
      { name: "About Kimova AI", href: "/about" },
      { name: "Leadership", href: "/about/leadership" },
      { name: "Newsroom", href: "/news" },
      { name: "Code of Conduct", href: "/legal/conduct" },
      { name: "Alumni", href: "/alumni" },
      { name: "Offices", href: "/contact/offices" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Impressum", href: "/legal/impressum" },
      { name: "Privacy Policy", href: "/legal/privacy" },
      { name: "Cookie Policy", href: "/legal/cookies" },
      { name: "Terms of Use", href: "/legal/terms" },
      {
        name: "Do Not Sell My Information",
        href: "/legal/donotsell",
      },
      { name: "Hyperlink Agreement", href: "/legal/hyperlink" },
    ],
  },
];

/**
 * Professional, multi-column footer component with legal and social links.
 */
export const Footer: React.FC = () => {
  return (
    <footer className="bg-background text-foreground border-none transition-colors duration-300">
      {" "}
      {/* Use a deep, corporate blue/blue for a strong contrast */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 border-b border-gray-700 pb-12">
          {/* Columns 1-3: Navigation Links */}
          {FOOTER_LINKS.map((section, index) => (
            <m.div
              key={index}
              className="col-span-1"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <h4 className="text-lg font-bold uppercase mb-4 tracking-wider border-b border-blue-500/50 pb-2">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-secondary-surface hover:text-accent-main transition duration-200 text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </m.div>
          ))}

          {/* Column 4/5: Follow Us & Contact Info */}
          <m.div
            className="col-span-2 md:col-span-1 lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h4 className="text-lg font-bold uppercase mb-4 tracking-wider border-b border-blue-500/50 pb-2 text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent)] to-violet-500">
              Follow Us
            </h4>
            <div className="flex space-x-4 mb-8">
              <a
                href={social.linkedin}
                aria-label="LinkedIn"
                className="text-secondary-surface hover:text-accent-main transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href={social.twitter}
                aria-label="Twitter"
                className="text-gray-300 hover:text-blue-300 transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter className="w-6 h-6" />
              </a>
              <a
                href={social.facebook}
                aria-label="Facebook"
                className="text-gray-300 hover:text-blue-500 transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a
                href={social.instagram}
                aria-label="Instagram"
                className="text-gray-300 hover:text-pink-400 transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a
                href={social.youtube}
                aria-label="YouTube"
                className="text-secondary-surface hover:text-accent-main transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Youtube className="w-6 h-6" />
              </a>
            </div>

            {/* Color Scheme Switcher */}
            <div className="mb-8">
              <ColorSchemeSwitcher />
            </div>

            <h4 className="text-lg font-bold uppercase mb-4 tracking-wider border-b border-blue-500/50 pb-2">
              Contact
            </h4>
            <div className="space-y-2">
              <a
                href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}
                className="flex items-center text-secondary-surface hover:text-accent-main text-sm"
              >
                <Phone className="w-4 h-4 mr-2" /> {contact.phone}
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center text-secondary-surface hover:text-accent-main text-sm"
              >
                <Mail className="w-4 h-4 mr-2" /> {contact.email}
              </a>
            </div>
          </m.div>
        </div>

        {/* Legal Disclaimer and Copyright */}
        <div className="pt-8 space-y-4 text-gray-400 text-sm">
          <p>
            {company.name} is an independent AI Auditing and Compliance firm. We
            provide attestation services for AI Management Systems (AIMS) and
            specialize in ISO 42001, enterprise risk management, and data
            governance. Our services are advisory and do not constitute legal
            advice.
          </p>
          <p>
            The use of AI auditing tools, including TurboAudit, is subject to
            specific licensing agreements. All information provided on this site
            is for general informational purposes only.
          </p>
          <p className="mt-6">
            &copy; {new Date().getFullYear()} {company.name}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
