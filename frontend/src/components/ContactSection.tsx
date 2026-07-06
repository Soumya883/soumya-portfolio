"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const inputClass =
  "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 transition-colors";

const labelClass = "block text-sm font-medium text-gray-300 mb-2";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <section className="py-12 px-4 max-w-3xl mx-auto relative z-10 min-h-[80vh] flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <h2 className="text-4xl md:text-5xl font-bold glow-text-primary mb-3">
          Get In Touch
        </h2>
        <p className="text-gray-400 text-sm">
          Have a project in mind? Let's build something great together.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="glass-card rounded-3xl p-8 md:p-12"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Name + Phone — side by side on md+ */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className={labelClass}>
                Full Name <span className="text-purple-400">*</span>
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={inputClass}
                placeholder="Soumya Ranjan Behura"
              />
            </div>

            <div>
              <label htmlFor="phone" className={labelClass}>
                Phone Number
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-4 text-gray-400 text-sm font-medium select-none">
                  +91
                </span>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className={`${inputClass} pl-12`}
                  placeholder="9040255187"
                  pattern="[0-9]{10}"
                  maxLength={10}
                />
              </div>
            </div>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className={labelClass}>
              Email Address <span className="text-purple-400">*</span>
            </label>
            <input
              type="email"
              id="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={inputClass}
              placeholder="your@email.com"
            />
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className={labelClass}>
              Message <span className="text-purple-400">*</span>
            </label>
            <textarea
              id="message"
              required
              rows={5}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className={`${inputClass} resize-none`}
              placeholder="Hi Soumya, I'd love to discuss a project with you..."
            />
          </div>

          {/* Submit */}
          <motion.button
            type="submit"
            disabled={status === "loading"}
            whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(168,85,247,0.5)" }}
            whileTap={{ scale: 0.97 }}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-bold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg mt-2"
          >
            {status === "loading" ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4" />
                  <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                Sending…
              </span>
            ) : (
              "Send Message ✉"
            )}
          </motion.button>

          {/* Status messages */}
          {status === "success" && (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-green-400 text-center text-sm font-medium bg-green-500/10 border border-green-500/20 rounded-xl py-3"
            >
              ✅ Message sent successfully! I'll get back to you soon.
            </motion.p>
          )}
          {status === "error" && (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-400 text-center text-sm font-medium bg-red-500/10 border border-red-500/20 rounded-xl py-3"
            >
              ❌ Failed to send. Please try again or reach me directly.
            </motion.p>
          )}
        </form>
      </motion.div>

      {/* Quick contact bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 flex flex-col md:flex-row items-center justify-center gap-6 text-sm text-gray-400"
      >
        <a href="mailto:rsoumya821@gmail.com" className="hover:text-purple-400 transition-colors flex items-center gap-2">
          <span>📧</span> rsoumya821@gmail.com
        </a>
        <span className="hidden md:block text-white/10">|</span>
        <a href="tel:+919040255187" className="hover:text-purple-400 transition-colors flex items-center gap-2">
          <span>📞</span> +91 90402 55187
        </a>
        <span className="hidden md:block text-white/10">|</span>
        <a
          href="https://wa.me/919040255187"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-green-400 transition-colors flex items-center gap-2"
        >
          <span>💬</span> WhatsApp
        </a>
      </motion.div>
    </section>
  );
}
