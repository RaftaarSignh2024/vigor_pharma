"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Products", href: "/products" },
  { name: "PCD Franchise", href: "/franchise" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/";
  // If we are not on the home page, or if we have scrolled, we want the "solid" look
  const isSolid = !isHome || isScrolled;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isSolid
          ? "bg-white/95 backdrop-blur-md border-gray-200 shadow-sm py-3"
          : "bg-transparent border-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[var(--color-medical-blue)] to-[var(--color-healthcare-green)] flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-105 transition-transform">
            V
          </div>
          <span className={cn(
            "font-bold text-xl tracking-tight transition-colors",
            isSolid ? "text-[var(--color-medical-blue-dark)]" : "text-[var(--color-medical-blue-dark)] lg:text-white"
          )}>
            Vigor Life Care
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-medium hover:text-[var(--color-healthcare-green)] transition-colors",
                isSolid ? "text-gray-700" : "text-white/90 hover:text-white"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <div className={cn(
            "flex items-center gap-2 text-sm font-medium",
            isSolid ? "text-gray-600" : "text-white/80"
          )}>
            <Phone className="w-4 h-4" />
            <span>+91 98765 43210</span>
          </div>
          <Button variant={isSolid ? "default" : "white"}>
            Get a Quote
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 text-gray-600"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu className={cn(!isSolid && "text-white")} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b shadow-lg py-4 px-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-800 font-medium py-2 border-b border-gray-50"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 flex flex-col gap-4">
            <div className="flex items-center gap-2 text-gray-600 font-medium">
              <Phone className="w-4 h-4" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 font-medium">
              <Mail className="w-4 h-4" />
              <span>info@vigorlifecare.com</span>
            </div>
            <Button className="w-full">Get a Quote</Button>
          </div>
        </div>
      )}
    </header>
  );
}
