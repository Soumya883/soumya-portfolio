"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { path: "/", label: "Home", icon: "⌂" },
  { path: "/about", label: "About", icon: "👤" },
  { path: "/tech", label: "Skills", icon: "⚡" },
  { path: "/experience", label: "Experience", icon: "💼" },
  { path: "/projects", label: "Projects", icon: "🚀" },
  { path: "/contact", label: "Contact", icon: "✉" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Desktop Nav */}
      <div className="fixed top-0 left-0 right-0 z-50 hidden md:block w-full border-b border-white/10 bg-[#050505]/60 backdrop-blur-xl">
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
          className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5"
        >
          {/* Logo / Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-sm font-black text-white shadow-[0_0_15px_rgba(168,85,247,0.6)]"
            >
              S
            </motion.div>
            <span className="text-lg font-bold text-white tracking-wide group-hover:text-purple-400 transition-colors">
              Soumya
            </span>
          </Link>

          {/* Nav Links in Center */}
          <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-2 py-1.5 rounded-full backdrop-blur-md">
            {links.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                    isActive ? "text-white" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-r from-purple-600/80 to-cyan-600/60 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.4)] border border-purple-400/20"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Hire Me CTA */}
          <div>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(168,85,247,0.8)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-full text-base font-extrabold text-white shadow-lg tracking-wider"
              >
                Hire Me
              </motion.button>
            </Link>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Nav */}
      <div className="fixed top-0 left-0 right-0 z-50 flex md:hidden justify-between items-center px-6 py-4 border-b border-white/10 bg-[#050505]/80 backdrop-blur-xl">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-sm font-black text-white shadow-[0_0_12px_rgba(168,85,247,0.6)]">
            S
          </div>
          <span className="text-base font-bold text-white">Soumya</span>
        </Link>

        {/* Hamburger */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-2 rounded-xl border border-white/10 bg-white/5"
        >
          <div className={`w-5 h-0.5 bg-white mb-1.5 transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <div className={`w-5 h-0.5 bg-white mb-1.5 transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <div className={`w-5 h-0.5 bg-white transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </motion.button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-4 right-4 z-50 glass-card rounded-2xl p-5 flex flex-col gap-2.5 md:hidden"
          >
            {links.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 px-5 py-3.5 rounded-xl text-base font-medium transition-colors ${
                  pathname === link.path
                    ? "bg-white/10 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <span className="text-lg">{link.icon}</span>
                {link.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setMenuOpen(false)}>
              <button className="w-full mt-3 py-3.5 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl text-base font-bold text-white shadow-lg">
                Hire Me
              </button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
