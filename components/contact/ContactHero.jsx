'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function ContactHero() {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-[#0A1628] to-[#1E3A5F] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 border border-white rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-sm font-medium mb-6">
            Contact Us
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Let's Start a Conversation
          </h1>
          <p className="text-lg text-white/70 leading-relaxed">
            Have a project in mind or need engineering solutions? Our team is ready
            to help you find the right products and services for your needs.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
