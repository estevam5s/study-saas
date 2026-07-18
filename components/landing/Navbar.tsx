"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, BookOpen, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Recursos", href: "#recursos" },
  { label: "Inteligência Artificial", href: "#ia" },
  { label: "Demonstração", href: "#demo" },
  { label: "Preços", href: "/precos" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#faf9f5]/95 backdrop-blur-md shadow-sm border-b border-[#e6dfd8]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-[#cc785c] flex items-center justify-center shadow-sm group-hover:bg-[#a9583e] transition-colors duration-200">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <span className="font-display text-xl font-medium text-[#141413] tracking-tight">
                StudyFlow
              </span>
            </a>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="relative text-sm font-medium text-[#6c6a64] hover:text-[#141413] transition-colors duration-200 after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#cc785c] after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* CTA cluster */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="/login"
                className="text-sm font-medium text-[#6c6a64] hover:text-[#141413] transition-colors duration-200"
              >
                Entrar
              </a>
              <a
                href="/login"
                className="inline-flex items-center gap-1.5 h-9 px-4 bg-[#cc785c] text-white text-sm font-medium rounded-lg hover:bg-[#a9583e] transition-colors duration-200"
              >
                Começar grátis
              </a>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg text-[#6c6a64] hover:text-[#141413] hover:bg-[#efe9de] transition-all duration-200"
              aria-label="Abrir menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 bg-[#faf9f5]/98 backdrop-blur-xl border-b border-[#e6dfd8] shadow-lg md:hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-[#3d3d3a] py-2 border-b border-[#ebe6df]"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex flex-col gap-3 pt-2">
                <a href="/login" className="w-full text-center py-2.5 text-sm font-medium text-[#6c6a64] border border-[#e6dfd8] rounded-lg">
                  Entrar
                </a>
                <a href="/login" className="w-full text-center py-2.5 text-sm font-medium text-white bg-[#cc785c] rounded-lg hover:bg-[#a9583e] transition-colors">
                  Começar grátis
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
