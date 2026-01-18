"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      id="about"
      className="pt-32 pb-20 bg-gradient-to-br from-[#0A1628] to-[#1E3A5F] relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 border border-white rounded-full" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 border border-white rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-sm font-medium mb-6">
            About Essenco
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Engineering Excellence Since 1998
          </h1>
          <p className="text-lg text-white/70 leading-relaxed">
            For over two decades, Essenco Limited has been at the forefront of
            international engineering products trading and services, delivering
            precision, quality, and reliability to industrial clients worldwide.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
