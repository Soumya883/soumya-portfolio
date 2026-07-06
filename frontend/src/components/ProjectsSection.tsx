"use client";

import { motion } from "framer-motion";
import Image from "next/image";

type Project = {
  title: string;
  subtitle: string;
  stack: string;
  description: string;
  color: string;
  image: string | null;
  link: string;
  features?: string[];
  badge?: string;
};

const projects: Project[] = [
  {
    title: "Praxium",
    subtitle: "Smart ERP · CRM · Coaching Autopilot",
    stack: "Next.js · Node.js · Neon DB · Resend · Razorpay · Gemini AI",
    description:
      "A next-level, full-stack coaching business automation platform that puts your entire operation on autopilot. Features role-based auth (Admin / Coach / Student), a live analytics dashboard, CRM with bulk email via Resend, Course & Module Management, an AI-powered session scheduler with automated 24 h reminders, Razorpay payment collection, auto-generated PDF invoices, and a Gemini AI Assistant that produces personalised learning paths and weekly progress reports.",
    color: "from-teal-500/20 to-teal-700/20",
    image: null,
    link: "https://praxium-teal.vercel.app",
    badge: "🚀 Live",
    features: [
      "Role-based Auth",
      "Live Analytics",
      "CRM + Bulk Email",
      "AI Learning Paths",
      "Session Scheduler",
      "Razorpay Payments",
      "PDF Invoices",
      "Progress Reports",
    ],
  },
  {
    title: "FarmGenius",
    subtitle: "Smart Agriculture Advisory Platform",
    stack: "MERN Stack",
    description:
      "Features a real-time crop advisory engine and secure JWT authentication for farmers and admins.",
    color: "from-green-500/20 to-emerald-700/20",
    image: "/farmgenius.png",
    link: "#",
  },
  {
    title: "CarePlus",
    subtitle: "Smart Healthcare Management System",
    stack: "Java / MySQL",
    description:
      "Telehealth web application enabling online consultations and patient health record management.",
    color: "from-blue-500/20 to-cyan-700/20",
    image: "/careplus.png",
    link: "#",
  },
  {
    title: "E-SCHOOL",
    subtitle: "Online Teacher Transfer System",
    stack: "Core Java / MySQL",
    description:
      "Government-facing platform that automates teacher transfers and features a transparent fund allocation module.",
    color: "from-purple-500/20 to-fuchsia-700/20",
    image: "/eschool.png",
    link: "#",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.18 } },
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 50, scale: 0.92 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", bounce: 0.4, duration: 0.8 },
  },
};

export default function ProjectsSection() {
  return (
    <section className="py-12 px-4 max-w-7xl mx-auto relative z-10 min-h-[80vh] flex flex-col justify-center">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold mb-16 text-center glow-text-primary"
      >
        Featured Projects
      </motion.h2>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8"
      >
        {projects.map((project, idx) => (
          <motion.a
            href={project.link}
            target={project.link !== "#" ? "_blank" : "_self"}
            rel="noopener noreferrer"
            key={idx}
            variants={itemVariants}
            whileHover={{ y: -14, scale: 1.02 }}
            className="glass-card rounded-3xl relative overflow-hidden group cursor-pointer transition-all duration-300 h-full flex flex-col"
          >
            {/* Hover gradient */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`}
            />

            {/* Image / animated fallback */}
            <div className="w-full h-48 relative overflow-hidden bg-black/40 border-b border-white/5 flex items-center justify-center">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 group-hover:opacity-80 transition-all duration-700"
                />
              ) : (
                /* Animated teal "Praxium" graphic placeholder */
                <motion.div
                  className="flex flex-col items-center gap-2"
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <span className="text-5xl font-black bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(20,184,166,0.8)]">
                    P
                  </span>
                  <span className="text-xs tracking-[0.3em] text-teal-400/60 uppercase">
                    Praxium
                  </span>
                </motion.div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent" />

              {/* Live badge */}
              {project.badge && (
                <span className="absolute top-3 right-3 bg-teal-500/80 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-[0_0_10px_rgba(20,184,166,0.6)]">
                  {project.badge}
                </span>
              )}
            </div>

            {/* Card body */}
            <div className="p-6 flex flex-col flex-grow gap-3">
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-teal-300 transition-colors">
                  {project.title}
                </h3>
                <h4 className="text-xs font-medium text-gray-400 mt-0.5">
                  {project.subtitle}
                </h4>
              </div>

              {/* Tech stack pill — scroll on small cards */}
              <p className="text-[10px] font-semibold text-teal-400/80 tracking-wide truncate">
                {project.stack}
              </p>

              {/* Description */}
              <p className="text-gray-300 leading-relaxed text-xs flex-grow">
                {project.description}
              </p>

              {/* Feature tags — only for Praxium */}
              {project.features && (
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {project.features.map((f) => (
                    <span
                      key={f}
                      className="text-[10px] px-2 py-0.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 font-medium"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              )}

              {/* CTA */}
              <div className="mt-4 pt-3 border-t border-white/10 flex justify-between items-center text-xs font-medium text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span>
                  {project.link !== "#" ? "Visit Website" : "View Details"}
                </span>
                <span className="text-base">→</span>
              </div>
            </div>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
}
