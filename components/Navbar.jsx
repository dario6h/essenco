"use client";

import { useState, useEffect, useCallback } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Industries", href: "#industries" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Detect active section based on scroll position
      const sectionIds = navLinks.map((link) => link.href.replace("#", ""));
      const scrollPosition = window.scrollY + 150;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveLink(`#${sectionIds[i]}`);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = useCallback((e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setActiveLink(href);

    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);

    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  }, []);

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:block fixed top-0 left-0 right-0 z-50 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center h-20">
            {/* Centered Floating Pill Navigation with Logo Inside */}
            <div className="top-4">
              <div className="flex items-center gap-1 pl-3 pr-2 py-2 rounded-full border bg-white/80 backdrop-blur-xl border-slate-200 shadow-lg shadow-slate-900/10 transition-all duration-500">
                {/* Logo inside the pill */}
                <a
                  href="#home"
                  onClick={(e) => scrollToSection(e, "#home")}
                  className="flex items-center mr-2 shrink-0"
                >
                  <Image
                    src="/logo.png"
                    alt="Essenco Limited"
                    width={100}
                    height={36}
                    className="h-9 w-auto"
                    priority
                  />
                </a>

                {/* Divider */}
                <div className="h-8 w-px bg-slate-200" />

                {/* Navigation Links */}
                <div className="flex items-center gap-1 ml-1">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => scrollToSection(e, link.href)}
                      className={`relative px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                        activeLink === link.href
                          ? "bg-[#0A1628] text-white"
                          : "text-slate-600 hover:text-[#0A1628] hover:bg-slate-100"
                      }`}
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="lg:hidden fixed top-0 left-0 right-0 z-50 px-4">
        <div className="mt-2">
          {/* Top Bar with Logo and Hamburger */}
          <div className="bg-white/80 backdrop-blur-xl border border-slate-200 shadow-lg rounded-full">
            <div className="flex items-center justify-between h-16 px-3">
              {/* Logo */}
              <a
                href="#home"
                onClick={(e) => scrollToSection(e, "#home")}
                className="flex items-center"
              >
                <Image
                  src="/logo.png"
                  alt="Essenco Limited"
                  width={120}
                  height={40}
                  className="h-10 w-auto"
                  priority
                />
              </a>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 transition-all duration-300 text-[#0A1628] hover:bg-slate-100 rounded-full"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Panel with Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#0A1628]/60 backdrop-blur-sm z-40 lg:hidden"
            />

            {/* Slide-in Menu Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="fixed top-20 right-4 w-64 bg-white/95 backdrop-blur-xl shadow-2xl z-50 lg:hidden border border-slate-200 rounded-2xl"
            >
              {/* Menu Items */}
              <div className="p-3 space-y-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      scrollToSection(e, link.href);
                      setMobileMenuOpen(false);
                    }}
                    className={`block px-5 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                      activeLink === link.href
                        ? "bg-[#0A1628] text-white shadow-lg"
                        : "text-slate-700 hover:bg-slate-100 hover:text-[#0A1628]"
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
