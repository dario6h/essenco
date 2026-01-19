"use client";

import { motion } from "framer-motion";

const milestones = [
  {
    year: "1998",
    title: "Company Founded",
    description:
      "Essenco Limited established with a vision to revolutionize engineering trading.",
  },
  {
    year: "2005",
    title: "International Expansion",
    description: "Expanded operations to serve clients in over 20 countries.",
  },
  {
    year: "2012",
    title: "ISO Certification",
    description: "Achieved ISO 9001 and ISO 14001 certifications.",
  },
  {
    year: "2018",
    title: "Global Network",
    description:
      "Established partnerships with leading manufacturers worldwide.",
  },
  {
    year: "2024",
    title: "Industry Leader",
    description: "Recognized as a trusted partner serving 50+ countries.",
  },
];

export default function TimelineSection() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#1E3A5F]/10 text-[#1E3A5F] text-sm font-medium mb-4">
            Our Journey
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A1628] mb-4">
            Milestones That Define Us
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            From humble beginnings to becoming a global leader in engineering
            trading.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-slate-200 transform lg:-translate-x-px" />

          <div className="space-y-6">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex items-center gap-8 ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-8 lg:left-1/2 w-4 h-4 rounded-full bg-[#1E3A5F] border-4 border-white shadow transform -translate-x-1/2" />

                {/* Content */}
                <div
                  className={`ml-20 lg:ml-0 lg:w-1/2 ${
                    index % 2 === 0 ? "lg:pr-10 lg:text-right" : "lg:pl-10"
                  }`}
                >
                  <span className="inline-block px-3 py-1 rounded-full bg-[#C9A962]/20 text-[#C9A962] text-sm font-semibold mb-2">
                    {milestone.year}
                  </span>
                  <h3 className="text-lg font-bold text-[#0A1628] mb-1">
                    {milestone.title}
                  </h3>
                  <p className="text-slate-600 text-sm">{milestone.description}</p>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden lg:block lg:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
