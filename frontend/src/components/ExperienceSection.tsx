"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    role: "Junior Web Developer",
    company: "Sushvine Private Limited",
    duration: "Feb 2026 - Present",
    description: "Developed 4+ responsive web apps (React/Node) and implemented scalable REST APIs serving high-volume traffic.",
  },
  {
    role: "Java Full Stack Intern",
    company: "Web Bocket Software Pvt. Ltd.",
    duration: "Jun 2025 - Nov 2025",
    description: "Built 2 full-scale web apps, optimized complex SQL queries, and improved reporting dashboard data retrieval speeds by 30%.",
  }
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 px-4 max-w-4xl mx-auto relative z-10">
      <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center glow-text-primary">Experience</h2>
      
      <div className="relative border-l-2 border-purple-500/50 pl-8 ml-4 md:ml-0 md:pl-0 md:border-none md:flex md:flex-col md:gap-12">
        {/* Center Line for Desktop */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-purple-500/30 transform -translate-x-1/2"></div>
        
        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            className={`relative flex flex-col md:flex-row items-center justify-between w-full mb-12 md:mb-0 ${idx % 2 === 0 ? "md:flex-row-reverse" : ""}`}
          >
            {/* Timeline Dot */}
            <div className="absolute -left-[41px] md:static md:absolute md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-purple-400 rounded-full glow-button z-10 border-2 border-[#050505]"></div>
            
            {/* Content Card */}
            <div className={`w-full md:w-[45%] glass-card p-6 rounded-2xl`}>
              <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
              <h4 className="text-purple-300 font-medium mb-2">{exp.company}</h4>
              <p className="text-sm text-gray-400 mb-4">{exp.duration}</p>
              <p className="text-gray-300 leading-relaxed">{exp.description}</p>
            </div>
            
            {/* Empty space for the other side */}
            <div className="hidden md:block w-[45%]"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
