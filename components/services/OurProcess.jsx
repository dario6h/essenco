'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';

const processSteps = [
  {
    number: '01',
    title: 'Inquiry & Assessment',
    description: 'We analyze your requirements and provide expert recommendations.',
  },
  {
    number: '02',
    title: 'Proposal & Planning',
    description: 'Detailed quotation with specifications, pricing, and delivery timeline.',
  },
  {
    number: '03',
    title: 'Sourcing & Quality Check',
    description: 'Product sourcing from approved vendors with rigorous quality inspection.',
  },
  {
    number: '04',
    title: 'Delivery & Support',
    description: 'Timely delivery with complete documentation and ongoing support.',
  },
];

export default function OurProcess() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background - Same as Home Section */}
      <div className="absolute inset-0">
        <Image
          src="/images/process-bg.png"
          alt=""
          fill
          quality={85}
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/95 via-[#0A1628]/80 to-[#0A1628]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-transparent to-transparent opacity-50" />
      </div>

      {/* Geometric Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 border border-white/5 rounded-full" />
        <div className="absolute bottom-1/4 right-1/3 w-64 h-64 border border-white/5 rounded-full" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/3 right-1/4 w-[500px] h-[500px] border border-white/10 rounded-full"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="How We Work"
          title="Our Proven Process"
          description="A streamlined approach that ensures quality, efficiency, and complete satisfaction at every step."
          light
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Connector Line */}
              {index < processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-1/2 w-full h-px bg-white/20" />
              )}

              <div className="relative bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10 text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-[#C9A962] to-[#A68B4B] flex items-center justify-center mb-6">
                  <span className="text-xl font-bold text-white">{step.number}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-white/70 text-sm">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
