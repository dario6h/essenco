'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { CheckCircle } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const services = [
  {
    image: '/images/services/technical-consulting.png',
    title: 'Technical Consulting',
    description: 'Expert engineering advice to help you select the right products and solutions for your specific applications.',
    features: [
      'Equipment specification development',
      'Material selection guidance',
      'Application engineering support',
      'Technical feasibility studies',
    ],
  },
  {
    image: '/images/services/procurement-support.png',
    title: 'Procurement Support',
    description: 'End-to-end procurement assistance from sourcing to delivery, ensuring you get the best value and quality.',
    features: [
      'Vendor identification and qualification',
      'Price negotiation',
      'Quality inspection coordination',
      'Documentation management',
    ],
  },
  {
    image: '/images/services/supply-chain.png',
    title: 'Supply Chain Management',
    description: 'Comprehensive logistics and supply chain solutions to ensure timely delivery of your orders worldwide.',
    features: [
      'Global logistics coordination',
      'Inventory management',
      'Just-in-time delivery',
      'Customs clearance support',
    ],
  },
  {
    image: '/images/services/project-support.png',
    title: 'Project Support',
    description: 'Dedicated project management and coordination for large-scale procurement and engineering projects.',
    features: [
      'Project planning and scheduling',
      'Multi-vendor coordination',
      'Progress tracking and reporting',
      'Risk management',
    ],
  },
  {
    image: '/images/services/documentation.png',
    title: 'Documentation Services',
    description: 'Complete documentation packages including certificates, test reports, and compliance documents.',
    features: [
      'Material certificates',
      'Test and inspection reports',
      'Compliance documentation',
      'Technical data sheets',
    ],
  },
  {
    image: '/images/services/after-sales.png',
    title: 'After-Sales Support',
    description: 'Ongoing technical support and assistance to ensure optimal performance of supplied equipment.',
    features: [
      'Technical troubleshooting',
      'Spare parts support',
      'Warranty coordination',
      'Performance optimization',
    ],
  },
];

export default function ServicesGrid() {
  return (
    <section className="pt-16 lg:pt-20 pb-24 lg:pb-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Our Services"
          title="End-to-End Engineering Support"
          description="We provide comprehensive services that cover every aspect of your engineering procurement and project needs."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group rounded-2xl border border-slate-200 hover:border-[#1E3A5F]/30 hover:shadow-xl transition-all duration-500 overflow-hidden"
            >
              <div className="relative w-full h-40 bg-slate-200">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-[#0A1628] mb-3">{service.title}</h3>
              <p className="text-slate-600 mb-6">{service.description}</p>

              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-slate-500">
                    <CheckCircle className="w-4 h-4 text-[#C9A962]" />
                    {feature}
                  </li>
                ))}
              </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
