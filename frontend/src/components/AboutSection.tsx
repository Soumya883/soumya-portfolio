"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 max-w-4xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="glass-card rounded-3xl p-8 md:p-12 text-center"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-6 glow-text-primary">About Me</h2>
        <p className="text-lg md:text-xl leading-relaxed text-gray-300">
          A results-driven developer with an <span className="text-white font-semibold">MCA</span> and a <span className="text-white font-semibold">BSc in Chemistry</span>.
          Detailed expertise in building scalable web applications, REST APIs, and working within Agile development cycles.
          My dual background gives me a unique analytical perspective on solving complex architectural problems in modern web development.
        </p>
      </motion.div>
    </section>
  );
}
