// src/components/layouts/SecondaryNav.tsx

import React from "react";
import Link from "next/link";

const SECONDARY_LINKS = [
  { name: "ISO 27001", href: "/iso-27001" },
  { name: "ISO 42001", href: "/iso-42001-sec" },
  { name: "About", href: "/about-sec" },
  { name: "Blog", href: "/blog-sec" },
  { name: "Contact Us", href: "/contact" },
];

/**
 * Secondary navigation row with an active indicator bar.
 */
export const SecondaryNav: React.FC = () => {
  // NOTE: In a real app, you would determine the active link based on the current Next.js route
  const activePath = "/iso-27001"; // Example active path

  return (
    <nav className="flex space-x-6 border-t border-gray-100 -mt-px pt-2">
      {SECONDARY_LINKS.map((link) => {
        const isActive = link.href === activePath;
        return (
          <Link
            key={link.name}
            href={link.href}
            className={`
              relative pb-2 text-sm font-medium transition duration-150 
              ${
                isActive ? "text-blue-600" : "text-gray-600 hover:text-gray-900"
              }
            `}
          >
            {link.name}
            {/* Active Indicator Line */}
            {isActive && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600" />
            )}
          </Link>
        );
      })}
    </nav>
  );
};
