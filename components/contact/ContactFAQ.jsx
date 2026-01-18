'use client';

import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';

const faqs = [
  {
    q: 'What is your typical response time?',
    a: 'We aim to respond to all inquiries within 24 hours during business days. For urgent matters, please call us directly.',
  },
  {
    q: 'Do you offer custom solutions?',
    a: 'Yes, we specialize in providing custom engineering solutions tailored to your specific requirements and applications.',
  },
  {
    q: 'What regions do you serve?',
    a: 'We serve clients globally with operations and partnerships across Middle East, Asia Pacific, Europe, Africa, and the Americas.',
  },
  {
    q: 'How do I request a quote?',
    a: 'You can request a quote by contacting us via phone, WhatsApp, or email with your requirements.',
  },
];

export default function ContactFAQ() {
  return (
    <section className="py-24 lg:py-32 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="FAQ"
          title="Frequently Asked Questions"
          description="Find quick answers to common questions about working with Essenco Limited."
        />

        <div className="space-y-4">
          {faqs.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 bg-white rounded-xl shadow-sm"
            >
              <h4 className="font-semibold text-[#0A1628] mb-2">{item.q}</h4>
              <p className="text-slate-600">{item.a}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
