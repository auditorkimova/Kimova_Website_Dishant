import React from "react";
import Link from "next/link";
import { SearchInput } from "./SearchInput";
import { Button } from "../Ui/Button/Button";

interface MobileMenuProps {
  links: { name: string; href: string }[];
  onClose: () => void;
}

/**
 * Responsive vertical menu for mobile devices.
 */
export const MobileMenu: React.FC<MobileMenuProps> = ({ links, onClose }) => {
  return (
    <div className="px-4 pt-2 pb-4 space-y-4">
      <div className="sm:hidden">
        <SearchInput />
      </div>

      {links.map((link) => (
        <Link
          key={link.name}
          href={link.href}
          onClick={onClose}
          className="block w-full text-lg text-gray-700 hover:text-blue-600 py-2 border-b border-gray-100"
        >
          {link.name}
        </Link>
      ))}

      {/* Secondary Nav Links in Mobile */}
      <Link
        href="/contact"
        onClick={onClose}
        className="block w-full text-lg text-gray-700 hover:text-blue-600 py-2 border-b border-gray-100"
      >
        Contact Us
      </Link>

      {/* Mobile Login Button */}
      <div className="pt-2">
        <Button variant="primary" fullWidth size="md" onClick={onClose}>
          Login
        </Button>
      </div>
    </div>
  );
};
