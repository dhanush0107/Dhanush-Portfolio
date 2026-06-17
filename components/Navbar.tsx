"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X } from "lucide-react";

const links = [
  { label: "About", n: "01" },
  { label: "Experience", n: "02" },
  { label: "Projects", n: "03" },
  { label: "Skills", n: "04" },
  { label: "Contact", n: "05" },
];

export default function Navbar({ theme, toggleTheme }: { theme: string; toggleTheme: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: scrolled ? "var(--paper)" : "transparent",
        borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
        transition: "background-color 0.3s ease, border-color 0.3s ease",
      }}
    >
      <nav className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <span
          className="font-display text-xl italic font-medium cursor-pointer"
          style={{ color: "var(--ink)" }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          D. A<span style={{ color: "var(--gold)" }}>.</span>&nbsp;<span className="font-mono not-italic text-xs align-middle" style={{ color: "var(--muted)" }}>/ portfolio</span>
        </span>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-9">
          {links.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.label)}
              className="link-reveal flex items-baseline gap-1.5 text-sm font-medium"
              style={{ color: "var(--ink)" }}
            >
              <span className="font-mono text-xs" style={{ color: "var(--gold)" }}>{link.n}</span>
              {link.label}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <motion.button
            onClick={toggleTheme}
            whileTap={{ scale: 0.9 }}
            className="p-2.5 rounded-full"
            style={{ border: "1px solid var(--line-strong)", color: "var(--gold)" }}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </motion.button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2.5 rounded-full"
            style={{ border: "1px solid var(--line-strong)", color: "var(--ink)" }}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={15} /> : <Menu size={15} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden"
            style={{ background: "var(--paper)", borderTop: "1px solid var(--line)" }}
          >
            <div className="px-6 py-5 flex flex-col gap-4">
              {links.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.label)}
                  className="text-left text-sm font-medium py-1 flex items-baseline gap-2"
                  style={{ color: "var(--ink)" }}
                >
                  <span className="font-mono text-xs" style={{ color: "var(--gold)" }}>{link.n}</span>
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
