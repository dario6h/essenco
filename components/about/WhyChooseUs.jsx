"use client";

import { motion } from "framer-motion";
import { Shield, Award, Globe, CheckCircle } from "lucide-react";

const certifications = [
  {
    icon: Shield,
    title: "ISO 9001:2015",
    description: "Quality Management Certified",
  },
  {
    icon: Award,
    title: "ISO 14001",
    description: "Environmental Standards",
  },
  {
    icon: Globe,
    title: "International Standards",
    description: "ASME, API, DIN Compliant",
  },
  {
    icon: CheckCircle,
    title: "Quality Assured",
    description: "100% Inspection Policy",
  },
];

const values = [
  "Rigorous quality control on all products",
  "Certified and traceable materials",
  "Compliance with international trade regulations",
  "Transparent pricing and documentation",
  "Dedicated technical support team",
  "Long-term partnership approach",
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 lg:py-32 bg-[#0A1628] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-sm font-medium mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Built on Trust & Excellence
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            We maintain the highest standards of quality and compliance,
            ensuring your complete confidence in every transaction.
          </p>
        </div>

        {/* Certifications */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="w-14 h-14 mx-auto rounded-xl bg-[#C9A962]/20 flex items-center justify-center mb-4">
                <cert.icon className="w-7 h-7 text-[#C9A962]" />
              </div>
              <h4 className="text-white font-semibold mb-1">{cert.title}</h4>
              <p className="text-white/60 text-sm">{cert.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Values Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {values.map((value, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10"
            >
              <CheckCircle className="w-5 h-5 text-[#C9A962] flex-shrink-0" />
              <span className="text-white/80">{value}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
