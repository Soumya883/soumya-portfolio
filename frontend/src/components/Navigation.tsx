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
      <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 hidden md:block">
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
          className="flex items-center gap-1 px-3 py-2 rounded-2xl backdrop-blur-2xl bg-white/5 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4),0_0_1px_rgba(255,255,255,0.1)]"
        >
          {/* Logo / Brand */}
          <Link href="/" className="mr-4 pl-2 flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-xs font-black text-white shadow-[0_0_12px_rgba(168,85,247,0.6)]"
            >
              S
            </motion.div>
            <span className="text-sm font-bold text-white/80 group-hover:text-white transition-colors hidden lg:block">
              Soumya
            </span>
          </Link>

          {/* Divider */}
          <div className="w-px h-5 bg-white/10 mr-2" />

          {/* Nav Links */}
          {links.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.path}
                href={link.path}
                className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  isActive ? "text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-to-r from-purple-600/60 to-cyan-600/40 rounded-xl shadow-[0_0_15px_rgba(168,85,247,0.4)] border border-purple-400/20"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}

          {/* Hire Me CTA */}
          <div className="ml-3 pl-2 border-l border-white/10">
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(168,85,247,0.6)" }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl text-sm font-bold text-white shadow-lg"
              >
                Hire Me
              </motion.button>
            </Link>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Nav */}
      <div className="fixed top-4 left-0 right-0 z-50 flex md:hidden justify-between items-center px-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-sm font-black text-white shadow-[0_0_12px_rgba(168,85,247,0.6)]">
            S
          </div>
          <span className="text-sm font-bold text-white">Soumya</span>
        </Link>

        {/* Hamburger */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setMenuOpen(!menuOpen)}
          className="glass-card p-2 rounded-xl"
        >
          <div className="w-5 h-0.5 bg-white mb-1 transition-all" />
          <div className="w-5 h-0.5 bg-white mb-1 transition-all" />
          <div className="w-5 h-0.5 bg-white transition-all" />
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
            className="fixed top-16 left-4 right-4 z-50 glass-card rounded-2xl p-4 flex flex-col gap-2 md:hidden"
          >
            {links.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  pathname === link.path
                    ? "bg-white/10 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <span>{link.icon}</span>
                {link.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setMenuOpen(false)}>
              <button className="w-full mt-2 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl text-sm font-bold text-white">
                Hire Me
              </button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
