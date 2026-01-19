'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight, CheckCircle } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const industries = [
  {
    id: 'oil-gas',
    name: 'Oil & Gas',
    description: 'Comprehensive solutions for upstream, midstream, and downstream operations including exploration, production, refining, and petrochemical facilities.',
    image: '/images/industries/oil-gas.png',
    applications: [
      'Drilling equipment and components',
      'Pipeline valves and fittings',
      'Refinery process equipment',
      'Offshore platform supplies',
      'Safety and fire protection systems',
    ],
    stats: { projects: '500+', countries: '25+' },
  },
  {
    id: 'energy-power',
    name: 'Energy & Power',
    description: 'Supporting power generation, transmission, and distribution with reliable equipment and components for conventional and renewable energy projects.',
    image: '/images/industries/energy-power.png',
    applications: [
      'Turbine components and spares',
      'Electrical switchgear and transformers',
      'Control and instrumentation systems',
      'Renewable energy components',
      'Grid infrastructure equipment',
    ],
    stats: { projects: '300+', countries: '20+' },
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    description: 'Enabling efficient manufacturing operations with industrial automation, process equipment, and precision components.',
    image: '/images/industries/manufacturing.png',
    applications: [
      'Industrial automation systems',
      'Process machinery and equipment',
      'Material handling systems',
      'Quality control instruments',
      'Maintenance and spare parts',
    ],
    stats: { projects: '400+', countries: '30+' },
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure',
    description: 'Supporting construction and civil engineering projects with structural materials, mechanical systems, and specialized equipment.',
    image: '/images/industries/infrastructure.png',
    applications: [
      'Structural steel and materials',
      'HVAC systems and components',
      'Plumbing and sanitary equipment',
      'Electrical distribution systems',
      'Safety and security systems',
    ],
    stats: { projects: '200+', countries: '15+' },
  },
  {
    id: 'industrial-plants',
    name: 'Industrial Plants',
    description: 'Complete supply solutions for industrial plants including chemical, pharmaceutical, food processing, and water treatment facilities.',
    image: '/images/industries/industrial-plants.png',
    applications: [
      'Process vessels and reactors',
      'Heat exchangers and cooling systems',
      'Pumps and compressors',
      'Filtration and separation equipment',
      'Instrumentation and control systems',
    ],
    stats: { projects: '350+', countries: '22+' },
  },
  {
    id: 'marine',
    name: 'Marine & Shipbuilding',
    description: 'Supplying marine-grade equipment and components for shipbuilding, offshore structures, and maritime operations.',
    image: '/images/industries/marine.png',
    applications: [
      'Marine propulsion components',
      'Deck machinery and equipment',
      'Navigation and communication systems',
      'Safety and life-saving equipment',
      'Corrosion-resistant materials',
    ],
    stats: { projects: '150+', countries: '18+' },
  },
];

export default function IndustriesList() {
  return (
    <section className="pt-16 lg:pt-20 pb-24 lg:pb-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Industries We Serve"
          title="Sector-Specific Expertise"
          description="We understand the unique challenges of each industry and deliver tailored solutions that meet your specific requirements and standards."
        />

        <div className="space-y-24">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image */}
              <div className={`relative ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative w-full h-72 lg:h-[380px] rounded-none shadow-xl overflow-hidden bg-slate-200">
                  <Image
                    src={industry.image}
                    alt={industry.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#C9A962]/20 rounded-none -z-10" />

                {/* Stats Overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex gap-4">
                    <div className="px-6 py-4 bg-white/95 backdrop-blur-sm rounded-none shadow-lg">
                      <div className="text-2xl font-bold text-[#0A1628]">{industry.stats.projects}</div>
                      <div className="text-sm text-slate-500">Projects</div>
                    </div>
                    <div className="px-6 py-4 bg-white/95 backdrop-blur-sm rounded-none shadow-lg">
                      <div className="text-2xl font-bold text-[#0A1628]">{industry.stats.countries}</div>
                      <div className="text-sm text-slate-500">Countries</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <h2 className="text-3xl md:text-4xl font-bold text-[#0A1628] mb-4">
                  {industry.name}
                </h2>
                <p className="text-slate-600 leading-relaxed mb-8">
                  {industry.description}
                </p>

                <h4 className="font-semibold text-[#0A1628] mb-4">Key Applications</h4>
                <ul className="space-y-3 mb-8">
                  {industry.applications.map((app) => (
                    <li key={app} className="flex items-center gap-3 text-slate-600">
                      <CheckCircle className="w-5 h-5 text-[#C9A962] flex-shrink-0" />
                      {app}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    const element = document.getElementById('contact');
                    if (element) {
                      const offsetTop = element.offsetTop - 80;
                      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                    }
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#0A1628] text-white rounded-full font-semibold hover:bg-[#1E3A5F] transition-colors"
                >
                  Discuss Your Project
                  <ArrowRight size={18} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
