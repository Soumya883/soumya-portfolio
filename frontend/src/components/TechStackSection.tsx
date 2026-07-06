"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

type Tech = {
  name: string;
  pct: number;
  color: string;
  glow: string;
  logo: string; // URL to devicon/simpleicons
};

type Category = {
  label: string;
  emoji: string;
  techs: Tech[];
};

const DI = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";
const SI = "https://cdn.simpleicons.org";

const categories: Category[] = [
  {
    label: "Frontend",
    emoji: "🎨",
    techs: [
      { name: "React.js",    pct: 90, color: "#61DAFB", glow: "rgba(97,218,251,0.6)",   logo: `${DI}/react/react-original.svg` },
      { name: "Next.js",     pct: 85, color: "#ffffff", glow: "rgba(255,255,255,0.4)",  logo: `${DI}/nextjs/nextjs-original.svg` },
      { name: "HTML5",       pct: 95, color: "#E34F26", glow: "rgba(227,79,38,0.6)",    logo: `${DI}/html5/html5-original.svg` },
      { name: "CSS3",        pct: 88, color: "#1572B6", glow: "rgba(21,114,182,0.6)",   logo: `${DI}/css3/css3-original.svg` },
      { name: "Bootstrap",   pct: 80, color: "#7952B3", glow: "rgba(121,82,179,0.6)",   logo: `${DI}/bootstrap/bootstrap-original.svg` },
      { name: "TypeScript",  pct: 78, color: "#3178C6", glow: "rgba(49,120,198,0.6)",   logo: `${DI}/typescript/typescript-original.svg` },
      { name: "Tailwind",    pct: 82, color: "#38BDF8", glow: "rgba(56,189,248,0.6)",   logo: `${DI}/tailwindcss/tailwindcss-original.svg` },
    ],
  },
  {
    label: "Backend",
    emoji: "⚙️",
    techs: [
      { name: "Node.js",     pct: 87, color: "#339933", glow: "rgba(51,153,51,0.6)",    logo: `${DI}/nodejs/nodejs-original.svg` },
      { name: "Express.js",  pct: 82, color: "#ffffff", glow: "rgba(255,255,255,0.3)",  logo: `${DI}/express/express-original.svg` },
      { name: "Java",        pct: 80, color: "#F89820", glow: "rgba(248,152,32,0.6)",   logo: `${DI}/java/java-original.svg` },
      { name: "Spring",      pct: 65, color: "#6DB33F", glow: "rgba(109,179,63,0.6)",   logo: `${DI}/spring/spring-original.svg` },
      { name: "JSP/Servlet", pct: 72, color: "#F89820", glow: "rgba(248,152,32,0.6)",   logo: `${DI}/java/java-original.svg` },
    ],
  },
  {
    label: "Database",
    emoji: "🗄️",
    techs: [
      { name: "MongoDB",     pct: 85, color: "#47A248", glow: "rgba(71,162,72,0.6)",    logo: `${DI}/mongodb/mongodb-original.svg` },
      { name: "MySQL",       pct: 82, color: "#4479A1", glow: "rgba(68,121,161,0.6)",   logo: `${DI}/mysql/mysql-original.svg` },
      { name: "PostgreSQL",  pct: 75, color: "#4169E1", glow: "rgba(65,105,225,0.6)",   logo: `${DI}/postgresql/postgresql-original.svg` },
      { name: "Neon DB",     pct: 70, color: "#00E5A0", glow: "rgba(0,229,160,0.6)",    logo: `${SI}/neon/00E5A0` },
    ],
  },
  {
    label: "Tools & DevOps",
    emoji: "🛠️",
    techs: [
      { name: "Git",         pct: 88, color: "#F05032", glow: "rgba(240,80,50,0.6)",    logo: `${DI}/git/git-original.svg` },
      { name: "GitHub",      pct: 85, color: "#ffffff", glow: "rgba(255,255,255,0.4)",  logo: `${DI}/github/github-original.svg` },
      { name: "VS Code",     pct: 95, color: "#007ACC", glow: "rgba(0,122,204,0.6)",    logo: `${DI}/vscode/vscode-original.svg` },
      { name: "Postman",     pct: 85, color: "#FF6C37", glow: "rgba(255,108,55,0.6)",   logo: `${SI}/postman/FF6C37` },
      { name: "Docker",      pct: 60, color: "#2496ED", glow: "rgba(36,150,237,0.6)",   logo: `${DI}/docker/docker-original.svg` },
      { name: "Vercel",      pct: 80, color: "#ffffff", glow: "rgba(255,255,255,0.4)",  logo: `${DI}/vercel/vercel-original.svg` },
    ],
  },
];

/* ── Circular progress ring ─────────────────────────────── */
function CircleProgress({ pct, color, glow }: { pct: number; color: string; glow: string }) {
  const r = 30;
  const circ = 2 * Math.PI * r;
  return (
    <svg className="w-20 h-20 -rotate-90" viewBox="0 0 68 68">
      <circle cx="34" cy="34" r={r} stroke="rgba(255,255,255,0.07)" strokeWidth="6" fill="none" />
      <motion.circle
        cx="34" cy="34" r={r}
        stroke={color}
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
        style={{ filter: `drop-shadow(0 0 8px ${glow})` }}
        initial={{ strokeDasharray: `0 ${circ}` }}
        animate={{ strokeDasharray: `${(pct / 100) * circ} ${circ}` }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
      {/* Percentage label */}
      <text
        x="34" y="34"
        dominantBaseline="middle"
        textAnchor="middle"
        fill={color}
        fontSize="13"
        fontWeight="bold"
        className="rotate-90"
        transform="rotate(90, 34, 34)"
      >
        {pct}%
      </text>
    </svg>
  );
}

/* ── Single tech card ────────────────────────────────────── */
function TechCard({ tech, idx }: { tech: Tech; idx: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, delay: idx * 0.07, type: "spring", bounce: 0.3 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative flex flex-col items-center gap-3 cursor-pointer group"
    >
      {/* Card */}
      <motion.div
        whileHover={{ scale: 1.1, y: -8 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="w-24 h-24 md:w-28 md:h-28 rounded-2xl relative overflow-hidden flex items-center justify-center"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: `1px solid ${hovered ? tech.color + "60" : "rgba(255,255,255,0.08)"}`,
          boxShadow: hovered ? `0 0 30px ${tech.glow}, inset 0 0 20px ${tech.glow}` : "none",
          backdropFilter: "blur(12px)",
          transition: "border 0.3s, box-shadow 0.3s",
        }}
      >
        {/* Hover overlay — proficiency ring */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm rounded-2xl z-10"
            >
              <CircleProgress pct={tech.pct} color={tech.color} glow={tech.glow} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Logo */}
        <motion.div
          animate={{ opacity: hovered ? 0 : 1 }}
          transition={{ duration: 0.15 }}
          className="p-4 flex items-center justify-center w-full h-full"
        >
          <Image
            src={tech.logo}
            alt={tech.name}
            width={52}
            height={52}
            className="object-contain drop-shadow-lg"
            unoptimized
          />
        </motion.div>
      </motion.div>

      {/* Name */}
      <span
        className="text-xs font-semibold text-center transition-colors"
        style={{ color: hovered ? tech.color : "#9ca3af" }}
      >
        {tech.name}
      </span>
    </motion.div>
  );
}

/* ── Main section ────────────────────────────────────────── */
export default function TechStackSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="min-h-screen flex flex-col justify-center px-4 py-16 max-w-6xl mx-auto relative z-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <h2 className="text-4xl md:text-6xl font-extrabold glow-text-primary mb-3 tracking-tight">
          Skills & Tech Stack
        </h2>
        <p className="text-gray-400 text-sm">
          Hover over any icon to see my proficiency level
        </p>
      </motion.div>

      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map((cat, i) => (
          <motion.button
            key={cat.label}
            onClick={() => setActiveTab(i)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative px-6 py-2.5 rounded-full text-sm font-semibold transition-colors ${
              activeTab === i ? "text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            {activeTab === i && (
              <motion.div
                layoutId="tabBg"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-cyan-600"
                style={{ boxShadow: "0 0 20px rgba(168,85,247,0.5)" }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            <span className="relative z-10">
              {cat.emoji} {cat.label}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Tech Grid Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.35 }}
          className="glass-card rounded-3xl p-10 flex-1"
        >
          {/* Category label */}
          <h3 className="text-2xl font-bold text-purple-300 mb-10 text-center">
            {categories[activeTab].emoji} {categories[activeTab].label}
          </h3>

          {/* Icon grid */}
          <div className="flex flex-wrap gap-8 justify-center">
            {categories[activeTab].techs.map((tech, idx) => (
              <TechCard key={tech.name} tech={tech} idx={idx} />
            ))}
          </div>

          {/* Bottom hint */}
          <p className="text-center text-gray-600 text-xs mt-10">
            Hover any card to reveal proficiency · Click tabs to explore
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Overall progress bars — all techs at a glance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-8 glass-card rounded-2xl p-6"
      >
        <h4 className="text-sm font-semibold text-gray-400 mb-4 text-center tracking-widest uppercase">
          Top Proficiencies at a Glance
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "HTML5",   pct: 95, color: "#E34F26" },
            { name: "React",   pct: 90, color: "#61DAFB" },
            { name: "Node.js", pct: 87, color: "#339933" },
            { name: "Git",     pct: 88, color: "#F05032" },
          ].map((item) => (
            <div key={item.name}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-300 font-medium">{item.name}</span>
                <span style={{ color: item.color }}>{item.pct}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: item.color, boxShadow: `0 0 8px ${item.color}` }}
                  initial={{ width: 0 }}
                  animate={{ width: `${item.pct}%` }}
                  transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
