"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX - window.innerWidth / 2) / 20,
        y: (e.clientY - window.innerHeight / 2) / 20,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col md:flex-row items-center justify-center text-center md:text-left px-4 md:px-16 overflow-hidden gap-12 md:gap-24 -mt-24 pt-24">
      {/* Dynamic Background Elements */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-32 h-32 border-2 border-purple-500/20 rounded-xl"
        animate={{
          y: [-20, 20, -20],
          rotate: [0, 90, 180, 270, 360],
          borderRadius: ["20%", "50%", "20%"]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-1/4 left-1/4 w-16 h-16 bg-blue-500/20 rounded-full blur-xl"
        animate={{
          scale: [1, 2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Image Section with 3D Mouse Parallax */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, type: "spring", bounce: 0.4 }}
        className="relative z-10 w-48 h-48 md:w-80 md:h-80 mx-auto md:mx-0 flex-shrink-0"
        style={{
          transform: `perspective(1000px) rotateX(${-mousePosition.y}deg) rotateY(${mousePosition.x}deg)`
        }}
      >
        <motion.div 
          animate={{ y: [-15, 15, -15] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full relative rounded-full p-1.5 bg-gradient-to-br from-purple-500 via-fuchsia-500 to-cyan-500 shadow-[0_0_50px_rgba(168,85,247,0.6)] group"
        >
          {/* Pulsing glow ring */}
          <motion.div 
            className="absolute inset-0 rounded-full bg-purple-500/30 -z-10 blur-xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="w-full h-full rounded-full overflow-hidden bg-[#050505] relative z-10">
            <Image 
              src="/profile.jpg" 
              alt="Soumya Ranjan Behura"
              width={400}
              height={400}
              className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
              priority
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Text Content */}
      <div className="z-10 flex-1 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
        >
          <h1 className="text-4xl md:text-7xl font-extrabold mb-4 glow-text leading-tight tracking-tight">
            Hi, I'm <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
              Soumya Ranjan Behura
            </span>
          </h1>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
        >
          <h2 className="text-lg md:text-3xl text-gray-300 mb-8 font-light glow-text-primary">
            Full Stack Developer | MERN & Java Stack
          </h2>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, type: "spring" }}
          className="flex gap-4 justify-center md:justify-start"
        >
          <Link href="/projects">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(168,85,247,0.8)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-purple-600 border border-purple-500 rounded-full font-bold glow-button transition-all text-white shadow-xl"
            >
              View Projects
            </motion.button>
          </Link>
          <Link href="/about">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/20 rounded-full font-semibold transition-all text-gray-300 hover:text-white"
            >
              About Me
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
