"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "HOME" },
  { href: "/rooms", label: "ROOMS & SUITES" },
  { href: "/dining", label: "DINING" },
  { href: "/experiences", label: "EXPERIENCES" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-luxury-black/95 border-b border-luxury-gold/10 py-4 shadow-lg"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo / Brand Name */}
          <Link href="/" className="group flex flex-col">
            <span className="font-serif text-xl md:text-2xl tracking-[0.25em] text-luxury-ivory transition-colors group-hover:text-luxury-gold">
              SUNKOSHI OASIS
            </span>
            <span className="text-[8px] md:text-[10px] tracking-[0.4em] text-luxury-stone font-sans mt-0.5">
              SINDHULI, NEPAL
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-10">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs tracking-widest font-sans transition-colors duration-300 hover:text-luxury-gold ${
                    isActive ? "text-luxury-gold" : "text-luxury-ivory"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden md:block">
            <Link
              href="/reserve"
              className="px-6 py-2.5 bg-luxury-gold hover:bg-luxury-goldHover text-luxury-black text-xs tracking-widest font-sans font-medium transition-all duration-300 hover:tracking-[0.25em]"
            >
              RESERVE
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-luxury-ivory hover:text-luxury-gold transition-colors focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-0 z-40 bg-luxury-black flex flex-col justify-center items-center transition-transform duration-700 ease-in-out md:hidden ${
          isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="flex flex-col items-center space-y-8 text-center">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-lg tracking-widest font-serif transition-colors ${
                  isActive ? "text-luxury-gold" : "text-luxury-ivory"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/reserve"
            onClick={() => setIsMobileMenuOpen(false)}
            className="px-8 py-3 bg-luxury-gold hover:bg-luxury-goldHover text-luxury-black text-sm tracking-widest font-sans font-medium transition-all duration-300 mt-4"
          >
            RESERVE NOW
          </Link>
        </div>
      </div>
    </>
  );
}
