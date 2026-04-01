"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Search, Flame } from "lucide-react";

const navLinks = [
  { href: "/", label: "首页" },
  { href: "/characters", label: "角色" },
  { href: "/weapons", label: "武器" },
  { href: "/enemies", label: "敌人" },
  { href: "/chapters", label: "章节" },
  { href: "/collectibles", label: "收集品" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/80 backdrop-blur-md border-b border-[#2a2a3a]">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Flame className="w-6 h-6 text-[#c9a45c] transition-transform group-hover:scale-110" />
            <span className="font-serif text-lg font-bold text-white tracking-wide">
              TLOU
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-[#a0a0b0] hover:text-[#c9a45c] transition-colors duration-200 tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-4">
            <Link
              href="/search"
              className="p-2 text-[#a0a0b0] hover:text-[#c9a45c] transition-colors"
              aria-label="搜索"
            >
              <Search className="w-5 h-5" />
            </Link>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-[#a0a0b0] hover:text-white transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-[#2a2a3a]">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-[#a0a0b0] hover:text-[#c9a45c] transition-colors py-2"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
