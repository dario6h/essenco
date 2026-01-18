'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({ label, title, description, light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-12"
    >
      {label && (
        <div className="inline-block mb-6">
          <span className="text-[#C9A962] text-2xl md:text-3xl font-bold tracking-wide uppercase">
            {label}
          </span>
          <div className="w-full h-1 bg-[#C9A962] mt-1 rounded-full" />
        </div>
      )}
      <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${light ? 'text-white' : 'text-[#0A1628]'}`}>
        {title}
      </h2>
      {description && (
        <p className={`max-w-2xl mx-auto ${light ? 'text-white/70' : 'text-slate-600'}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
