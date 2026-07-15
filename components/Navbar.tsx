"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Car } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/armada", label: "Armada" },
  { href: "/paket", label: "Paket Tour" },
  { href: "/tentang", label: "Tentang" },
  { href: "/kontak", label: "Kontak" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-lg border-b shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-lg md:text-xl font-bold tracking-tight">
            <Car className="w-7 h-7 md:w-8 md:h-8 text-primary" />
            <span className="text-gray-900">Jogja<span className="text-primary">Cruise</span></span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm transition-colors hover:text-primary"
                style={{ color: '#4b5563' }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <Link
            href="/booking"
            className="hidden md:inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white btn-primary"
          >
            Pesan Sekarang
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-3 rounded-xl transition-all duration-300 hover:bg-gray-100 active:scale-95"
            style={{ color: '#1a1a1a' }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-6">
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 transition-transform duration-300" />
              ) : (
                <Menu className="w-6 h-6 transition-transform duration-300" />
              )}
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
            isMobileMenuOpen ? "max-h-screen opacity-100 mt-4" : "max-h-0 opacity-0 mt-0"
          }`}
        >
          <div
            className="pb-6 pt-4 px-4 rounded-2xl shadow-xl border glass"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-base font-medium py-3 px-4 rounded-xl transition-all duration-200 hover:bg-orange-50 hover:text-primary active:scale-[0.98]"
                  style={{ color: '#1a1a1a' }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-4 pt-4 border-t" style={{ borderColor: 'rgba(0,0,0,0.08)' }}>
                <Link
                  href="/booking"
                  className="flex items-center justify-center gap-2 w-full px-6 py-4 rounded-xl font-semibold text-white btn-primary active:scale-[0.98] transition-transform"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>Pesan Sekarang</span>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
